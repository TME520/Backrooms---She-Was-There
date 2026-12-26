// Aged ceramic mosaic and running-bond brickwork, in world metres.
if(m>93.5&&m<95.5){
 bool brick=m>94.5;
 vec2 xy=abs(n.x)>.5?p.zy:p.xy;
 vec2 size=brick?vec2(.24,.08333):vec2(.08);
 vec2 grid=xy/size;
 if(brick)grid.x+=.5*mod(floor(grid.y),2.);
 vec2 cellID=floor(grid);
 float seed=h(cellID);
 vec2 edge=(.5-abs(fract(grid)-.5))*size;
 float grit=noise(xy*183.);
 float wear=noise(xy*17.)*.55+noise(xy*43.)*.45;
 float chips=smoothstep(.53,.91,wear*.7+grit*.3);
 float gap=min(edge.x,edge.y)-chips*(brick?.009:.005);
 float joint=brick?.0045:.00165;
 float aa=clamp(fwidth(xy.x)+fwidth(xy.y),.0007,.025)*.5;
 float maskJoint=smoothstep(joint-aa,joint+aa,gap);
 vec3 mortar=brick?vec3(.39,.345,.282):vec3(.19,.20,.18);
 vec3 clay=mix(vec3(.315,.162,.115),vec3(.635,.367,.241),seed);
 vec3 glaze=mix(vec3(.51,.57,.53),vec3(.75,.748,.663),seed);
 vec3 body=brick?clay:glaze;
 body*=.76+.28*wear+.18*(grit-.5)+.13*grain;
 body=mix(body,vec3(.67,.58,.45),chips*.43);
 float streak=noise(xy*vec2(5.,.62))*.55+noise(xy*vec2(26.,1.9))*.45;
 float base=brick?20.46:23.;
 float grime=.29*exp(-max(0.,xy.y-base)*4.)+.33*smoothstep(.53,.86,streak);
 float bevel=exp(-abs(gap-joint-.002)*430.)*(1.-smoothstep(.001,.01,aa));
 vec3 paint=mix(mortar*(.8+.3*grit),body,maskJoint)+.10*bevel;
 float beam=torch*(1.-smoothstep(.12,.39,length((mat3(viewMatrix)*eye).xy)))/(1.+.09*d*d);
 paint*=vec3(1.,.954,.875)*(.78+.69*beam)*(1.-grime);
 gl_FragColor=vec4(mix(paint,vec3(.18,.156,.13),smoothstep(9.,42.,d)),1.);return;
}
