// Lens geometry and sampling coordinates are in CSS pixels from the top left.
export type Lens = {
  x: number
  y: number
  width: number
  height: number
  radius: number
}
export type Frame = {
  width: number
  height: number
  ratio: number
  art: HTMLImageElement
  panX: number
  panY: number
  lenses: Lens[]
  light: boolean
}
type Renderer = { draw: (frame: Frame) => void; dispose: () => void }
const vertex = `attribute vec2 point;void main(){gl_Position=vec4(point,0.,1.);}`
const fragment = `
precision highp float;
uniform vec2 viewport;
uniform vec2 pixels;
uniform vec4 picture;
uniform vec2 bend;
uniform vec4 lens;
uniform float radius;
uniform bool inLens;
uniform sampler2D image;
uniform float pearl;

vec3 sampleArt(vec2 p){
 vec2 local=p/viewport-.5;
 p+=viewport*bend*vec2(local.y*local.y-.1,local.x*(.62+local.x));
 return texture2D(image,(p-picture.xy)/picture.zw).rgb;
}
void main(){
 vec2 p=vec2(gl_FragCoord.x/pixels.x,1.-gl_FragCoord.y/pixels.y)*viewport;
 vec2 offset=vec2(0.),normal=vec2(0.);
 float glint=0.,rim=0.,dispersion=0.;
 if(inLens){
  vec2 local=p-lens.xy;vec2 halfSize=lens.zw;
  float r=radius;
  vec2 q=abs(local)-halfSize+r;
  vec2 outer=max(q,0.);
  float edge=length(outer)+min(max(q.x,q.y),0.)-r;
  if(edge>0.)discard;
  if(length(outer)>.001)normal=sign(local)*normalize(outer);
  else normal=(q.x>q.y)?vec2(sign(local.x),0.):vec2(0.,sign(local.y));
  float bevel=clamp(min(halfSize.x,halfSize.y)*.29,5.,20.);
  float distanceInside=-edge;
  float slope=1.-smoothstep(0.,bevel,distanceInside);
  float interior=smoothstep(0.,bevel,distanceInside);
  // Bend the picture inward at the convex rim; the flat center stays clear.
  float rise=smoothstep(0.,bevel*.20,distanceInside);
  offset=-normal*bevel*.87*slope*rise-local*.023*interior;
  dispersion=slope*.95;
  rim=exp(-distanceInside*1.6);
  glint=pow(max(dot(normal,normalize(vec2(-.64,-.77))),0.),2.)*rim*.40
       +pow(max(dot(normal,normalize(vec2(.55,.83))),0.),4.)*rim*.26;
 }
 vec3 color=sampleArt(p+offset);
 if(dispersion>.035){color.r=sampleArt(p+offset+normal*dispersion).r;color.b=sampleArt(p+offset-normal*dispersion).b;}
 color=mix(color,vec3(.76,.87,1.),glint*(1.-pearl*.45));
 color+=vec3(.09,.11,.16)*rim;
 gl_FragColor=vec4(color,1.);
}`

function artBox(frame: Frame) {
  const { width, height, panX, panY } = frame
  const scale = Math.max(width / 1920, height / 1200) * 1.32
  const w = 1920 * scale,
    h = 1200 * scale
  const mobile = width <= 720
  return {
    x: (width - w) * ((mobile ? 0.87 : 0.48) + panX * (mobile ? 0.12 : 0.43)),
    y: (height - h) * ((mobile ? 0.3 : 0.48) + panY * (mobile ? 0.25 : 0.41)),
    w,
    h,
  }
}

function webGL(canvas: HTMLCanvasElement): Renderer | null {
  const gl = canvas.getContext('webgl', {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: 'low-power',
  })
  if (!gl) return null
  const program = gl.createProgram()!,
    buffer = gl.createBuffer()!,
    texture = gl.createTexture()!
  const shaders: WebGLShader[] = []
  const dispose = () => {
    shaders.forEach((s) => gl.deleteShader(s))
    gl.deleteTexture(texture)
    gl.deleteBuffer(buffer)
    gl.deleteProgram(program)
  }
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type)!
    shaders.push(shader)
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      dispose()
      return null
    }
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    dispose()
    return null
  }
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  )
  const point = gl.getAttribLocation(program, 'point')
  gl.enableVertexAttribArray(point)
  gl.vertexAttribPointer(point, 2, gl.FLOAT, false, 0, 0)
  const uniform = (name: string) => gl.getUniformLocation(program, name)
  const u = {
    viewport: uniform('viewport'),
    pixels: uniform('pixels'),
    picture: uniform('picture'),
    bend: uniform('bend'),
    lens: uniform('lens'),
    radius: uniform('radius'),
    inLens: uniform('inLens'),
    pearl: uniform('pearl'),
  }
  gl.activeTexture(gl.TEXTURE0)
  gl.bindTexture(gl.TEXTURE_2D, texture)
  for (const name of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
    gl.texParameteri(gl.TEXTURE_2D, name, gl.CLAMP_TO_EDGE)
  for (const name of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER])
    gl.texParameteri(gl.TEXTURE_2D, name, gl.LINEAR)
  gl.uniform1i(uniform('image'), 0)
  let lastArt: HTMLImageElement | undefined
  return {
    dispose,
    draw(frame) {
      const { width, height, ratio, art, lenses } = frame
      const w = Math.max(1, Math.round(width * ratio)),
        h = Math.max(1, Math.round(height * ratio))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
        gl.viewport(0, 0, w, h)
      }
      if (lastArt !== art) {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, art)
        lastArt = art
      }
      const box = artBox(frame)
      gl.uniform4f(u.picture, box.x, box.y, box.w, box.h)
      gl.uniform2f(u.bend, frame.panY * 0.13, frame.panX * 0.095)
      gl.uniform2f(u.viewport, width, height)
      gl.uniform2f(u.pixels, w, h)
      gl.uniform1f(u.pearl, Number(frame.light))
      // Paint the field once, then shade only the screen pixels under each visible widget.
      gl.disable(gl.SCISSOR_TEST)
      gl.uniform1i(u.inLens, 0)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      gl.enable(gl.SCISSOR_TEST)
      gl.uniform1i(u.inLens, 1)
      for (const l of lenses) {
        const x = Math.max(0, Math.floor((l.x * w) / width))
        const right = Math.min(w, Math.ceil(((l.x + l.width) * w) / width))
        const top = Math.max(0, Math.floor((l.y * h) / height))
        const bottom = Math.min(h, Math.ceil(((l.y + l.height) * h) / height))
        if (right <= x || bottom <= top) continue
        gl.scissor(x, h - bottom, right - x, bottom - top)
        gl.uniform4f(
          u.lens,
          l.x + l.width / 2,
          l.y + l.height / 2,
          l.width / 2,
          l.height / 2,
        )
        gl.uniform1f(u.radius, l.radius)
        gl.drawArrays(gl.TRIANGLES, 0, 3)
      }
      gl.disable(gl.SCISSOR_TEST)
    },
  }
}

// The 2D path works with hardware acceleration disabled. Nested samples of
// the same artwork approximate the changing magnification across each bevel.
function canvas2D(canvas: HTMLCanvasElement): Renderer | null {
  const ctx = canvas.getContext('2d', { alpha: false })
  if (!ctx) return null
  return {
    dispose() {},
    draw(frame) {
      const { width, height, ratio, art, lenses } = frame
      const w = Math.max(1, Math.round(width * ratio)),
        h = Math.max(1, Math.round(height * ratio))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
      ctx.setTransform(w / width, 0, 0, h / height, 0, 0)
      const box = artBox(frame)
      ctx.drawImage(art, box.x, box.y, box.w, box.h)
      for (const l of lenses) {
        const cx = l.x + l.width / 2,
          cy = l.y + l.height / 2,
          bevel = Math.min(17, l.height * 0.14, l.width * 0.14)
        for (let step = 0; step <= 6; step++) {
          const t = step / 6,
            inset = bevel * t
          const zoom =
            1 +
            0.023 * t +
            ((bevel * 1.5) / Math.min(l.width, l.height)) *
              Math.min(1, t * 5) *
              (1 - t) *
              (1 - t)
          const x = l.x + inset,
            y = l.y + inset,
            lw = l.width - 2 * inset,
            lh = l.height - 2 * inset
          ctx.save()
          ctx.beginPath()
          const radius = Math.max(0, l.radius - inset)
          if (typeof ctx.roundRect === 'function')
            ctx.roundRect(x, y, lw, lh, radius)
          else {
            ctx.moveTo(x + radius, y)
            ctx.arcTo(x + lw, y, x + lw, y + lh, radius)
            ctx.arcTo(x + lw, y + lh, x, y + lh, radius)
            ctx.arcTo(x, y + lh, x, y, radius)
            ctx.arcTo(x, y, x + lw, y, radius)
            ctx.closePath()
          }
          ctx.clip()
          // Crop the source to this tile, keeping the sampling tied to the backdrop.
          const sx = (((x - cx) / zoom + cx - box.x) / box.w) * art.naturalWidth
          const sy =
            (((y - cy) / zoom + cy - box.y) / box.h) * art.naturalHeight
          ctx.drawImage(
            art,
            sx,
            sy,
            (lw / zoom / box.w) * art.naturalWidth,
            (lh / zoom / box.h) * art.naturalHeight,
            x,
            y,
            lw,
            lh,
          )
          ctx.restore()
        }
      }
    },
  }
}
export function createLiquidRenderer(host: HTMLElement, force2D = false) {
  let canvas = document.createElement('canvas')
  let renderer = force2D ? null : webGL(canvas)
  const mode = renderer ? 'webgl' : '2d'
  if (!renderer) {
    canvas = document.createElement('canvas')
    renderer = canvas2D(canvas)
  }
  if (!renderer) return null
  canvas.setAttribute('aria-hidden', 'true')
  host.replaceChildren(canvas)
  host.dataset.renderer = mode
  return {
    canvas,
    draw: renderer.draw,
    dispose() {
      renderer.dispose()
      canvas.remove()
      delete host.dataset.renderer
    },
  }
}
