/* Draws every dot in one GPU call. Dots fade out around the rectangles in
   `clear`, so nothing sits behind text. */
const MAX = 12
const VS = `attribute vec4 a;attribute float l;uniform vec2 res;uniform float d;uniform vec4 R[${MAX}];varying vec3 v;varying float z;
void main(){float f=1.;for(int i=0;i<${MAX};i++){vec4 r=R[i];if(r.z>r.x){vec2 o=max(max(r.xy-a.xy,a.xy-r.zw),0.);f*=smoothstep(6.,46.,length(o));}}
gl_Position=vec4(a.x/res.x*2.-1.,1.-a.y/res.y*2.,0,1);z=max(a.z,a.w)*2.*d+2.;gl_PointSize=z;v=vec3(a.zw*d,l*f);}`
const FS = `precision mediump float;varying vec3 v;varying float z;
void main(){vec2 p=abs(gl_PointCoord-.5)*z;float c;if(v.x==v.y)c=clamp(v.x-length(p)+.5,0.,1.);else c=clamp(v.x-p.x+.5,0.,1.)*clamp(v.y-p.y+.5,0.,1.);float k=c*v.z;gl_FragColor=vec4(vec3(.925)*k,k);}`

export function dotPainter(canvas, cap = 26000) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'high-performance' })
  if (!gl) return null
  const P = gl.createProgram()
  for (const [t, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) {
    const sh = gl.createShader(t)
    gl.shaderSource(sh, s); gl.compileShader(sh); gl.attachShader(P, sh)
  }
  gl.linkProgram(P)
  if (!gl.getProgramParameter(P, gl.LINK_STATUS)) return null
  gl.useProgram(P)
  const data = new Float32Array(cap * 5)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW)
  const A = gl.getAttribLocation(P, 'a'), L = gl.getAttribLocation(P, 'l')
  gl.enableVertexAttribArray(A); gl.vertexAttribPointer(A, 4, gl.FLOAT, false, 20, 0)
  gl.enableVertexAttribArray(L); gl.vertexAttribPointer(L, 1, gl.FLOAT, false, 20, 16)
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
  const U = (n) => gl.getUniformLocation(P, n)
  const uRes = U('res'), uD = U('d'), uR = U('R')
  const rects = new Float32Array(MAX * 4)
  return {
    data,
    paint(n, W, H, d, clear) {
      rects.fill(0)
      for (let i = 0; i < Math.min(MAX, clear.length); i++) rects.set(clear[i], i * 4)
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniform2f(uRes, W, H); gl.uniform1f(uD, d); gl.uniform4fv(uR, rects)
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, data.subarray(0, n * 5))
      gl.drawArrays(gl.POINTS, 0, n)
    },
  }
}
