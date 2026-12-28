// Terrace light. Four photos of one place (night, dawn, sunrise, morning) are blended by time of day.
// L: 0 night, 1 dawn, 2 sunrise, 3 morning. All motion is a function of time t, so any frame can be reproduced.
const LIGHT = (() => {
  const VERT = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
  const FRAG = `precision highp float;varying vec2 v;
uniform sampler2D A,B,C,D,M;uniform vec2 R,F,P;uniform float L,T,dim,Z;uniform vec2 K;
vec2 k(vec2 u){return vec2((u.x-K.x)/K.y,u.y);}
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return n(p)*.55+n(p*2.1+7.)*.28+n(p*4.3+3.)*.17;}
vec3 pic(vec2 u,vec4 w){vec3 c=vec3(0.);
  if(w.x>.001)c+=pow(texture2D(A,k(u)).rgb,vec3(2.2))*w.x;if(w.y>.001)c+=pow(texture2D(B,k(u)).rgb,vec3(2.2))*w.y;
  if(w.z>.001)c+=pow(texture2D(C,k(u)).rgb,vec3(2.2))*w.z;if(w.w>.001)c+=pow(texture2D(D,k(u)).rgb,vec3(2.2))*w.w;return c;}
void main(){
  // framing like background-size:cover with a focal point F
  float ia=16./9.,ra=R.x/R.y;vec2 s=ra>ia?vec2(1.,ia/ra):vec2(ra/ia,1.);s/=Z;
  vec2 u=vec2(v.x,1.-v.y);vec2 o=clamp(F-s*.5,vec2(0.),1.-s);u=o+u*s;
  vec3 m0=texture2D(M,k(u)).rgb;                       // r sky, g clouds, b parapet
  u+=P*(m0.b*.012+(1.-m0.b)*(1.-m0.r)*.004);u=clamp(u,.001,.999);
  vec3 m=texture2D(M,k(u)).rgb;
  // light spreads from the sunrise point: far edges brighten later
  vec2 S=vec2(.4965,.405);float q=length((u-S)*vec2(1.6,1.));
  float l=clamp(L+(.42-q)*.34*sin(3.14159*fract(min(L,2.999))),0.,3.);
  float a=clamp(l,0.,1.),b=clamp(l-1.,0.,1.),c=clamp(l-2.,0.,1.);
  a=a*a*(3.-2.*a);b=b*b*(3.-2.*b);c=c*c*(3.-2.*c);
  vec4 w=vec4(1.-a,a*(1.-b),b*(1.-c),c);
  // clouds drift: two flow phases so there is no jump
  vec2 fl=vec2(-.034,.0025+.004*(n(u*9.)-.5))*(.55+u.y);float f1=fract(T*.045),f2=fract(T*.045+.5);
  vec2 wb=vec2(fb(u*vec2(16.,30.)+vec2(T*.10,0.))-.5,fb(u*vec2(14.,34.)+vec2(5.,T*.08))-.5)*.0045*m.g;
  vec3 col;if(m.g>.004){vec3 x=pic(u+wb-fl*(f1-.5)*m.g,w),y=pic(u+wb-fl*(f2-.5)*m.g,w);col=mix(x,y,abs(2.*f1-1.));}else col=pic(u,w);
  // stars twinkle, lanterns breathe
  float ng=w.x;if(ng*m.r>.02){vec3 av=(pow(texture2D(A,k(u+vec2(.0024,.0015))).rgb,vec3(2.2))+pow(texture2D(A,k(u-vec2(.0024,.0015))).rgb,vec3(2.2)))*.5;float st=smoothstep(.012,.05,pow(texture2D(A,k(u)).g,2.2)-av.g)*m.r*ng;col*=1.+st*1.7*(n(floor(u*vec2(210.,118.))*1.7+T*1.6)-.45);}
  float wm=smoothstep(.10,.45,col.r-col.b)*(1.-m.r)*(ng+w.y*.5);float ph=floor(u.x*9.);col*=1.+wm*.20*(fb(vec2(T*2.6+ph*13.,ph))*2.-1.);
  // steam over the cup
  vec2 kk=(u-vec2(.505,.665))/vec2(.030,.105);if(abs(kk.x)<1.&&kk.y<0.&&kk.y>-1.){float y=-kk.y;float cx=.32*sin(y*5.-T*1.3)*y+.12*sin(y*11.-T*2.1);float st=exp(-pow((kk.x-cx)/(.13+.34*y),2.))*smoothstep(0.,.12,y)*pow(1.-y,1.4)*(.5+.5*fb(vec2(kk.x*3.,y*5.-T*.9)));col+=st*mix(vec3(.10,.10,.13),vec3(.55,.42,.30),clamp(L*.5,0.,1.))*.55;}
  // the sun: halo and rays, masked by the ridge
  float up=smoothstep(1.5,2.,L);vec2 sp=vec2(.4965,mix(.470,.405,up)-.085*clamp(L-2.,0.,1.));float d=length((u-sp)*vec2(1.7778,1.));
  float glow=exp(-d*7.)*.46+exp(-d*2.4)*.10;col+=vec3(1.,.62,.30)*glow*up*(1.-.45*clamp(L-2.,0.,1.));
  float ry=0.;if(up>.01){vec2 st=(sp-u)/18.;vec2 z=u;float dc=1.;for(int i=0;i<18;i++){z+=st;ry+=texture2D(M,k(z)).r*dc*exp(-length((z-sp)*vec2(1.7778,1.))*9.);dc*=.955;}ry/=18.;}
  col+=vec3(1.,.68,.38)*ry*up*(.42*(1.-m.r)+.10);
  // a calm backdrop under the text
  float g=dot(col,vec3(.25,.6,.15));col=mix(col,mix(vec3(g),col,.82)*vec3(.20,.21,.30),dim);
  col=pow(clamp(col,0.,1.),vec3(1./2.2));
  float vg=1.-.20*pow(length((v-.5)*vec2(1.1,1.)),2.)*1.6;col=col*vg+(h(gl_FragCoord.xy+fract(T)*61.)-.5)*.012;gl_FragColor=vec4(col,1.);}`;
  let gl, U = {}, ok = false, cv, SM = false, rest;
  const img = s => new Promise((r, j) => { const i = new Image(); i.onload = () => r(i); i.onerror = j; i.src = s; });
  async function start(canvas, small) {
    cv = canvas; SM = small; gl = cv.getContext('webgl', { antialias: false, alpha: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
    if (!gl) return false;
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(o)); return o; };
    const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(p); gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(p, 'p'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    for (const k of ['A', 'B', 'C', 'D', 'M', 'R', 'F', 'P', 'L', 'T', 'dim', 'Z', 'K']) U[k] = gl.getUniformLocation(p, k);
    const q = small ? '-s' : '', S = ['noch' + q + '.jpg', 'zarya' + q + '.jpg', 'voshod' + q + '.jpg', 'utro' + q + '.jpg', 'maska' + q + '.png'];
    const put = (im, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v); gl.uniform1i(U['ABCDM'[i]], i); };
    // show the first frame at once, load the other times of day after it
    const I = await Promise.all([img('img/' + S[0]), img('img/' + S[4])]); [0, 1, 2, 3].forEach(i => put(I[0], i)); put(I[1], 4); gl.uniform2f(U.K, SM ? .27 : 0, SM ? .45 : 1);
    rest = Promise.all([1, 2, 3].map(i => img('img/' + S[i]).then(im => put(im, i))));
    return ok = true;
  }
  function draw(o) {
    if (!ok) return; const d = o.dpr || base(), w = Math.round(cv.clientWidth * d), h = Math.round(cv.clientHeight * d);
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } gl.viewport(0, 0, w, h);
    gl.uniform2f(U.R, w, h); gl.uniform2f(U.F, o.fx ?? .5, o.fy ?? .5); gl.uniform2f(U.P, o.px || 0, o.py || 0); gl.uniform1f(U.L, o.L); gl.uniform1f(U.T, o.t); gl.uniform1f(U.dim, o.dim || 0); gl.uniform1f(U.Z, o.z || 1.03); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  // resolution the sky is drawn at: the screen's density up to 2x, held within about 2.4 megapixels
  const base = () => { const p = devicePixelRatio || 1, a = (cv && cv.clientWidth * cv.clientHeight) || 1; return Math.max(Math.min(p, 1), Math.min(p, 2, Math.sqrt(2.4e6 / a))); };
  // where a photo point (u,v) lands on screen: same framing as in the shader
  const spot = (w, h, u, v, z = 1.03, fx = .5, fy = .5) => { const ia = 16 / 9, ra = w / h, sx = (ra > ia ? 1 : ra / ia) / z, sy = (ra > ia ? ia / ra : 1) / z, c = (x, a, b) => Math.min(b, Math.max(a, x)); return [(u - c(fx - sx / 2, 0, 1 - sx)) / sx * w, (v - c(fy - sy / 2, 0, 1 - sy)) / sy * h]; };
  return { start, draw, spot, base, all: () => rest };
})();
