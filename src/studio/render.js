import { buildModel } from './models';

let atlas;
const vertexSource = `
attribute vec3 position, normal, tint, travel;
attribute vec2 uv;
attribute float tile;
uniform vec4 camera;
uniform vec3 lens, pivot;
uniform vec2 shift;
uniform float apart, lift;
varying vec3 color, direction;
varying vec2 printUV;
varying float printTile;
vec3 orbit(vec3 p) {
  vec3 a = vec3(camera.x*p.x+camera.y*p.z,p.y,camera.x*p.z-camera.y*p.x);
  return vec3(a.x,camera.z*a.y-camera.w*a.z,camera.w*a.y+camera.z*a.z);
}
void main(){
  vec3 p=orbit(position+travel*apart-pivot);
  p.y+=lift;
  float depth=lens.z-p.z;
  gl_Position=vec4(p.xy*lens.xy+shift*depth,1.025*depth-.61,depth);
  direction=orbit(normal); color=tint; printUV=uv; printTile=tile;
}`;
const fragmentSource = `
precision mediump float;
uniform sampler2D artwork;
varying vec3 color, direction;
varying vec2 printUV;
varying float printTile;
void main(){
  vec3 n=normalize(direction);
  float key=max(dot(n, normalize(vec3(-.52,.75,.75))),0.);
  float fill=max(dot(n,normalize(vec3(.9,.3,.18))),0.);
  float spec=pow(max(dot(n,normalize(vec3(-.43,.55,.89))),0.),15.);
  float edge=pow(1.-abs(n.z),3.);
  vec3 lit=color*(.48+.53*key+.16*fill)+vec3(.11,.12,.15)*spec+vec3(.022,.035,.085)*edge;
  if(printTile>=0.){
    vec2 cell=vec2(mod(printTile,4.),floor(printTile/4.));
    vec3 ink=texture2D(artwork,(cell+clamp(printUV,.002,.998))/vec2(4.,2.)).rgb;
    if(printTile>6.5){
      vec3 legend=color.b>color.r+.2 ? vec3(.89,.92,.99) : vec3(.28,.3,.34);
      lit=mix(legend,lit,ink.r);
    } else lit=ink*(.86+.14*key)+vec3(.05,.075,.14)*spec;
  }
  gl_FragColor=vec4(lit,1.);
}`;

function webGL(canvas) {
  const gl = canvas.getContext('webgl', {
    alpha: true,
    antialias: true,
    depth: true,
    powerPreference: 'low-power',
  });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertexSource],
    [gl.FRAGMENT_SHADER, fragmentSource],
  ]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('Programa 3D indisponível');
  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  let offset = 0;
  for (const [name, size] of [
    ['position', 3],
    ['normal', 3],
    ['tint', 3],
    ['uv', 2],
    ['tile', 1],
    ['travel', 3],
  ]) {
    const location = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, size, gl.FLOAT, false, 60, offset * 4);
    offset += size;
  }
  const uniform = (name) => gl.getUniformLocation(program, name);
  const camera = uniform('camera'),
    lens = uniform('lens'),
    pivot = uniform('pivot'),
    apart = uniform('apart'),
    lift = uniform('lift'),
    shift = uniform('shift');
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    gl.RGB,
    1,
    1,
    0,
    gl.RGB,
    gl.UNSIGNED_BYTE,
    new Uint8Array([36, 68, 166]),
  );
  function upload() {
    if (!atlas.naturalWidth) return;
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, atlas);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  }
  if (atlas.complete) upload();
  else atlas.addEventListener('load', upload, { once: true });
  gl.enable(gl.DEPTH_TEST);
  gl.depthFunc(gl.LEQUAL);
  let count = 0;
  return {
    set(model) {
      count = model.vertices.length / 15;
      gl.bufferData(gl.ARRAY_BUFFER, model.vertices, gl.STATIC_DRAW);
    },
    draw(s) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform4f(camera, s.cy, s.sy, s.cp, s.sp);
      gl.uniform3f(lens, (13 * s.scale) / canvas.width, (13 * s.scale) / canvas.height, 6.5);
      gl.uniform3fv(pivot, s.pivot);
      gl.uniform1f(apart, s.apart);
      gl.uniform1f(lift, s.lift);
      gl.uniform2f(shift, (s.dx * 2) / canvas.width, (s.dy * 2) / canvas.height);
      gl.drawArrays(gl.TRIANGLES, 0, count);
    },
    dispose() {
      atlas.removeEventListener('load', upload);
      gl.deleteTexture(texture);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
  };
}

function canvasRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  let faces = [];
  return {
    set(model) {
      faces = model.faces;
    },
    draw(s) {
      const w = canvas.width,
        h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      const orbit = (x, y, z) => {
        const a = s.cy * x + s.sy * z,
          b = s.cy * z - s.sy * x;
        return [a, s.cp * y - s.sp * b, s.sp * y + s.cp * b];
      };
      const order = [];
      for (const f of faces) {
        const n = orbit(...f.n);
        if (n[2] < -0.12) continue;
        const offset = f.travel.map((v, i) => v * s.apart - s.pivot[i]);
        let depth = 0;
        function project(v) {
          const [x, y, z] = orbit(v[0] + offset[0], v[1] + offset[1], v[2] + offset[2]);
          const k = (s.scale * 6.5) / (6.5 - z);
          return [w / 2 + s.dx + x * k, h / 2 - s.dy - (y + s.lift) * k, z];
        }
        const points = f.p.map(project);
        for (const p of points) depth += p[2];
        order.push({
          f,
          n,
          points,
          z: depth / points.length,
          quad: f.tile >= 0 ? f.quad.map(project) : null,
        });
      }
      order.sort((a, b) => a.z - b.z);
      for (const { f, n, points, quad } of order) {
        ctx.beginPath();
        ctx.moveTo(points[0][0], points[0][1]);
        for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
        ctx.closePath();
        const key = Math.max(0, -0.43 * n[0] + 0.66 * n[1] + 0.67 * n[2]);
        const fill = 0.5 + 0.52 * key + 0.15 * Math.max(0, 0.91 * n[0] + 0.3 * n[1] + 0.18 * n[2]);
        ctx.fillStyle =
          'rgb(' + f.color.map((c) => Math.min(255, Math.round(c * 255 * fill))).join(',') + ')';
        ctx.fill();
        if (!quad || f.tile === 7 || !atlas.naturalWidth) continue;
        ctx.save();
        ctx.clip();
        const [a, b, , d] = quad;
        ctx.transform(b[0] - a[0], b[1] - a[1], d[0] - a[0], d[1] - a[1], a[0], a[1]);
        ctx.drawImage(atlas, (f.tile % 4) * 512, Math.floor(f.tile / 4) * 512, 512, 512, 0, 0, 1, 1);
        ctx.restore();
      }
    },
    dispose() {},
  };
}

export function mountStudio(host, onPaint) {
  if (!atlas) {
    atlas = new Image();
    atlas.src = '/assets/studio-atlas.webp';
  }
  let canvas,
    renderer,
    id,
    model,
    size = [1, 1],
    last;
  function attach(software = false) {
    canvas = document.createElement('canvas');
    try {
      renderer = software ? null : webGL(canvas);
    } catch {
      renderer = null;
    }
    if (!renderer) {
      canvas = document.createElement('canvas');
      renderer = canvasRenderer(canvas);
      software = true;
    }
    host.replaceChildren(canvas);
    host.dataset.renderer = software ? 'canvas' : 'webgl';
    canvas.addEventListener('webglcontextlost', recover);
    if (model) renderer.set(model);
    resize(...size);
  }
  function recover(event) {
    event.preventDefault();
    canvas.removeEventListener('webglcontextlost', recover);
    renderer.dispose();
    attach(true);
    if (last) draw(last);
  }
  function resize(w, h) {
    size = [w, h];
    const ratio = Math.min(
      window.devicePixelRatio || 1,
      host.dataset.renderer === 'canvas' ? 1.25 : 1.8,
    );
    canvas.width = Math.max(1, Math.round(w * ratio));
    canvas.height = Math.max(1, Math.round(h * ratio));
  }
  function draw(s) {
    if (!model) return;
    last = s;
    const hero = id === 'terminal';
    const w = canvas.width,
      h = canvas.height,
      pivot = hero ? [-0.04, -0.04, 0.28] : [0, 0, 0];
    const cy = Math.cos(s.yaw),
      sy = Math.sin(s.yaw),
      cp = Math.cos(s.pitch),
      sp = Math.sin(s.pitch);
    let left = Infinity,
      right = -Infinity,
      bottom = Infinity,
      top = -Infinity;
    const b = model.bounds;
    for (let i = 0; i < b.length; i += 6) {
      const x = b[i] + b[i + 3] * s.apart - pivot[0],
        y = b[i + 1] + b[i + 4] * s.apart - pivot[1],
        z = b[i + 2] + b[i + 5] * s.apart - pivot[2];
      const side = cy * z - sy * x,
        k = 6.5 / (6.5 - sp * y - cp * side);
      const px = (cy * x + sy * z) * k,
        py = (cp * y - sp * side) * k;
      left = Math.min(left, px);
      right = Math.max(right, px);
      bottom = Math.min(bottom, py);
      top = Math.max(top, py);
    }
    const scale = Math.min(
      (w / (hero ? 4.22 : 3.64)) * s.zoom,
      (h / (hero ? 3.18 : 3.02)) * s.zoom,
      (w * 0.91) / (right - left),
      (h * 0.88) / (top - bottom),
    );
    const dx = (-(left + right) * scale) / 2,
      dy = (-(top + bottom) * scale) / 2;
    renderer.draw({ ...s, scale, pivot, cy, sy, cp, sp, dx, dy });
  }
  function repaint() {
    if (last) draw(last);
    onPaint();
  }
  attach();
  atlas.addEventListener('load', repaint);
  return {
    set(key) {
      if (id === key) return;
      id = key;
      model = buildModel(key);
      renderer.set(model);
    },
    resize,
    draw,
    dispose() {
      atlas.removeEventListener('load', repaint);
      canvas.removeEventListener('webglcontextlost', recover);
      renderer.dispose();
      canvas.remove();
    },
  };
}
