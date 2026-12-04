// Co-ordinates are normalized against the uncropped portrait, including the eyelids.
const cx = 0.506,
  cy = 0.529;
const vertex = `
attribute vec2 a;
varying vec2 uv;
void main(){
  uv=vec2(a.x*.5+.5,.5-a.y*.5);
  gl_Position=vec4(a,0.,1.);
}`;
const fragment = `
precision highp float;
varying vec2 uv;
uniform sampler2D photo;
uniform vec2 gaze;
void main(){
  vec2 radius=vec2(.355,.398);
  vec2 local=(uv-vec2(.506,.529))/radius;
  float t=clamp((uv.x-.134)/.728,0.,1.);
  float curve=pow(max(0.,sin(3.14159265*t)),.85);
  float upper=mix(.642,.592,t)-.225*curve;
  float lower=mix(.653,.600,t)+.090*curve;
  float edge=smoothstep(upper+.004,upper+.028,uv.y)*(1.-smoothstep(lower-.028,lower-.004,uv.y));
  edge*=smoothstep(0.,.12,t)*(1.-smoothstep(.88,1.,t));
  float z=sqrt(max(.0,1.-dot(local,local)));
  vec2 angle=gaze*vec2(.255,.118);
  vec2 turned=local*cos(angle)-z*sin(angle);
  gl_FragColor=texture2D(photo,uv+(turned-local)*radius*edge);
}`;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
function smooth(a, b, x) {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
}
function nativeRenderer(canvas, img) {
  const gl = canvas.getContext('webgl', {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: 'low-power',
  });
  if (!gl) return null;
  function shader(type, source) {
    const item = gl.createShader(type);
    gl.shaderSource(item, source);
    gl.compileShader(item);
    if (!gl.getShaderParameter(item, gl.COMPILE_STATUS)) {
      gl.deleteShader(item);
      throw Error('Shader indisponível');
    }
    return item;
  }
  const vs = shader(gl.VERTEX_SHADER, vertex),
    fs = shader(gl.FRAGMENT_SHADER, fragment);
  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS))
    throw Error('Programa indisponível');
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  const pos = gl.getAttribLocation(prog, 'a');
  gl.enableVertexAttribArray(pos);
  gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
  gl.uniform1i(gl.getUniformLocation(prog, 'photo'), 0);
  const loc = gl.getUniformLocation(prog, 'gaze');
  gl.viewport(0, 0, canvas.width, canvas.height);
  return {
    mode: 'webgl',
    draw(x, y) {
      gl.uniform2f(loc, x, y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    close() {
      gl.deleteTexture(tex);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}
function softwareRenderer(canvas, img) {
  const w = canvas.width,
    h = canvas.height,
    context = canvas.getContext('2d', {
      willReadFrequently: true,
      alpha: false,
    });
  if (!context) return null;
  context.drawImage(img, 0, 0, w, h);
  const source = context.getImageData(0, 0, w, h);
  const left = Math.floor(w * 0.13),
    top = Math.floor(h * 0.38),
    rw = Math.ceil(w * 0.74),
    rh = Math.ceil(h * 0.36);
  const patch = context.getImageData(left, top, rw, rh),
    weights = new Float32Array(rw * rh * 3);
  for (let j = 0; j < rh; j++)
    for (let i = 0; i < rw; i++) {
      const u = (left + i) / w,
        v = (top + j) / h,
        t = clamp((u - 0.134) / 0.728, 0, 1),
        curve = Math.max(0, Math.sin(Math.PI * t)) ** 0.85;
      const upper = 0.642 - 0.05 * t - 0.225 * curve,
        lower = 0.653 - 0.053 * t + 0.09 * curve;
      const edge =
        smooth(upper + 0.004, upper + 0.028, v) *
        (1 - smooth(lower - 0.028, lower - 0.004, v)) *
        smooth(0, 0.12, t) *
        (1 - smooth(0.88, 1, t));
      const x = (u - cx) / 0.355,
        y = (v - cy) / 0.398,
        k = (j * rw + i) * 3;
      weights[k] = x * edge;
      weights[k + 1] = y * edge;
      weights[k + 2] = Math.sqrt(Math.max(0, 1 - x * x - y * y)) * edge;
    }
  return {
    mode: 'canvas',
    draw(x, y) {
      const a = x * 0.255,
        b = y * 0.118,
        dx = Math.cos(a) - 1,
        dy = Math.cos(b) - 1,
        sx = Math.sin(a),
        sy = Math.sin(b);
      for (let j = 0; j < rh; j++)
        for (let i = 0; i < rw; i++) {
          const k = j * rw + i,
            o = k * 3;
          const ix = clamp(
            Math.round(
              left + i + (weights[o] * dx - weights[o + 2] * sx) * 0.355 * w,
            ),
            0,
            w - 1,
          );
          const iy = clamp(
            Math.round(
              top + j + (weights[o + 1] * dy - weights[o + 2] * sy) * 0.398 * h,
            ),
            0,
            h - 1,
          );
          const p = (iy * w + ix) * 4,
            q = k * 4;
          patch.data[q] = source.data[p];
          patch.data[q + 1] = source.data[p + 1];
          patch.data[q + 2] = source.data[p + 2];
        }
      context.putImageData(patch, left, top);
    },
    close() {},
  };
}
export function makeEyeRenderer(host, img) {
  let canvas = document.createElement('canvas');
  const width = Math.min(
    img.naturalWidth,
    Math.max(
      640,
      Math.round(host.clientWidth * Math.min(devicePixelRatio, 1.5)),
    ),
  );
  canvas.width = width;
  canvas.height = Math.round((width * 2) / 3);
  let engine;
  try {
    engine = nativeRenderer(canvas, img);
  } catch {
    engine = null;
  }
  if (!engine) {
    canvas = document.createElement('canvas');
    canvas.width = Math.min(680, width);
    canvas.height = Math.round((canvas.width * 2) / 3);
    engine = softwareRenderer(canvas, img);
  }
  if (!engine) return null;
  canvas.setAttribute('aria-hidden', 'true');
  host.replaceChildren(canvas);
  engine.draw(0, 0);
  return {
    ...engine,
    canvas,
    close() {
      engine.close();
      canvas.remove();
    },
  };
}
