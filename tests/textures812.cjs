'use strict'
const assert=require('node:assert/strict')
const html=require('node:fs').readFileSync(require.resolve('../index.html'),'utf8')
const start=html.indexOf('function hkTexture812(')
assert(start>0)
assert.equal(html.match(/Texture:hkTexture812\}/g)?.length,2)
class ImageElement {}
class Texture {
 constructor(image){this.image=image;this.version=0}
 set needsUpdate(value){if(value)this.version++}
}
class CanvasTexture extends Texture {
 constructor(canvas){super(canvas);this.needsUpdate=true}
}
const make=Function('HTMLImageElement','ln','ui',html.slice(start,html.indexOf('function F1(n,e)',start))+';return hkTexture812')(ImageElement,Texture,CanvasTexture)
const img=new ImageElement()
const map=new make(img)
assert.equal(map.image,img)
assert.equal(map.version,0)
map.needsUpdate=true
assert.equal(map.version,1)
const canvas=new make({})
assert(canvas instanceof CanvasTexture)
assert.equal(canvas.version,1)
