// One batched mesh per stairwell, with shared shader and no frame uploads.
let cubeMaterial810,cubeTrip810,cubeEpoch810=0
function cubeCeiling810(root,X,Z){
 const positions=[],normals=[],origins=[],colors=[]
 const palette=[0xe45642,0xffb938,0x56b893,0x458ad9,0xa476cc,0xed7e96,0x22b9be,0xf78d35]
 const unit=new vn(1,1,1).toNonIndexed()
 const {position,normal}=unit.attributes
 for(let i=0;i<128;i++){
  // Odd stride permutes every slot once. Landing order is independent of colour.
  const slot=(i*73+21)%128
  const color=palette[((i*31)^(slot>>2)^(slot*7>>3))%8]
  for(let k=0;k<position.count;k++){
   positions.push(position.getX(k),position.getY(k),position.getZ(k))
   normals.push(normal.getX(k),normal.getY(k),normal.getZ(k))
   origins.push((slot%16-7.5)*.976,(slot>>4)-3.5,i*43/128)
   colors.push((color>>16)/255,((color>>8)&255)/255,(color&255)/255)
  }
 }
 unit.dispose()
 const g=new Ot()
 for(const [key,data] of Object.entries({position:positions,normal:normals,origin810:origins,rgb810:colors}))g.setAttribute(key,new ut(data,3))
 if(!cubeMaterial810)cubeMaterial810=new jt({
  uniforms:{phase810:{value:0}},
  vertexShader:`
   attribute vec3 origin810,rgb810;
   uniform float phase810;
   varying vec3 pigment,local;
   void main(){
    float t=phase810-origin810.z;
    float fall=clamp(t/1.56,0.,1.);
    float hit=max(0.,t-1.56);
    float lift=11.6*(1.-fall*fall)+.24*exp(-6.*hit)*abs(sin(hit*16.));
    float size=.934*smoothstep(0.,.38,t)*(1.-smoothstep(45.,47.95,phase810));
    float a=sin(origin810.z*47.)*2.4*(1.-fall);
    mat2 turn=mat2(cos(a),sin(a),-sin(a),cos(a));
    vec3 point=position*size;
    point.xz=turn*point.xz;
    vec3 N=normal;N.xz=turn*N.xz;
    point+=vec3(origin810.x,.48+lift,origin810.y*.966);
    local=position;
    pigment=mix(rgb810*(.68+.29*dot(N,normalize(vec3(.56,-.8,.21)))),vec3(.86,.93,1.),lift*.048);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(point,1.);
   }`,
  fragmentShader:`
   varying vec3 pigment,local;
   void main(){
    vec3 u=abs(local);
    float edge=max(min(u.x,u.y),max(min(u.y,u.z),min(u.z,u.x)));
    vec3 c=pigment*(1.-.33*smoothstep(.442,.499,edge))+.15*smoothstep(.47,.49,edge);
    gl_FragColor=vec4(c,1.);
   }`
 })
 g.computeBoundingSphere();g.boundingSphere.radius=16
 const pile=new ot(g,cubeMaterial810)
 pile.position.set(X-Math.sign(root.userData.side810)*4,29.89,Z)
 pile.name='Glass ceiling cubes'
 pile.onBeforeRender=()=>{
  const now=performance.now()
  if(h.bridge810!==cubeTrip810){cubeTrip810=h.bridge810;cubeEpoch810=now}
  cubeMaterial810.uniforms.phase810.value=((now-cubeEpoch810)/1000)%48
 }
 root.add(pile)
}
