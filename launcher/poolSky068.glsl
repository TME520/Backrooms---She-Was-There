// Two slow, overlapping currents. Sample by sight line to keep the sky at infinity.
uniform sampler2D clouds;
uniform float clock;
varying vec3 ray319;
void main(){
 vec3 d=normalize(ray319);
 vec2 p=d.xz*3.7;
 vec2 uv=.5+.41*p/sqrt(1.+p*p);
 vec2 flow=vec2(sin(5.*uv.y+.047*clock),cos(4.*uv.x-.039*clock));
 vec2 drift=vec2(sin(.028*clock),cos(.034*clock));
 vec3 a=texture2D(clouds,uv+.038*flow+.045*drift,1.5).rgb;
 vec3 b=texture2D(clouds,.84-.68*uv.yx+.07*drift.yx-.024*flow,2.3).rgb;
 vec3 mist=mix(a,b,.34);
 float l=dot(mist,vec3(.2126,.7152,.0722));
 vec3 sky=vec3(.018,.023,.032)+mix(mist,vec3(l),.58)*.72/(1.+1.45*l);
 gl_FragColor=vec4(mix(vec3(.009,.013,.019),sky,smoothstep(-.05,.38,d.y)),1.);
 #include <colorspace_fragment>
}
