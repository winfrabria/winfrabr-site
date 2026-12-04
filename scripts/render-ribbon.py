"""Build the original cobalt turntable. Authoring only: ModernGL, NumPy, Pillow and ffmpeg."""
from pathlib import Path
import subprocess

import moderngl
import numpy as np
from PIL import Image


def ribbon(u, v):
    """A closed, half-twisted strip with a rounded rectangular cross-section."""
    edge = lambda t: np.sign(t) * np.abs(t) ** .42
    width, height = .245 * edge(np.cos(v)), .079 * edge(np.sin(v))
    twist = u * .5 + .48
    radius = .79 + width * np.cos(twist) - height * np.sin(twist)
    z = width * np.sin(twist) + height * np.cos(twist) + .075 * np.sin(2 * u)
    return np.stack((radius * np.cos(u), radius * np.sin(u), z), axis=-1)


def mesh():
    u, v = np.meshgrid(np.linspace(0, 2*np.pi, 257), np.linspace(0, 2*np.pi, 81), indexing='ij')
    p = ribbon(u, v)
    normal = np.cross(ribbon(u, v+.001) - ribbon(u, v-.001), ribbon(u+.001, v) - ribbon(u-.001, v))
    normal /= np.linalg.norm(normal, axis=-1, keepdims=True)
    # Coordinates across the face drive the fine milled grooves in its surface.
    surface = np.stack((np.sign(np.cos(v)) * np.abs(np.cos(v))**.42, np.abs(np.sin(v))), axis=-1)
    grid = np.concatenate((p, normal, surface), axis=-1).astype('f4')
    a = (np.arange(256)[:, None] * 81 + np.arange(80)).ravel()
    indices = np.stack((a, a+1, a+81, a+1, a+82, a+81), axis=-1).astype('i4')
    return grid, indices


VERTEX = '''#version 330
in vec3 position, normal;
in vec2 surface;
out vec3 N, P;
out vec2 UV;
uniform float pose;
mat3 rx(float a){float c=cos(a),s=sin(a);return mat3(1,0,0,0,c,s,0,-s,c);}
mat3 ry(float a){float c=cos(a),s=sin(a);return mat3(c,0,-s,0,1,0,s,0,c);}
mat3 rz(float a){float c=cos(a),s=sin(a);return mat3(c,s,0,-s,c,0,0,0,1);}
void main(){
  mat3 camera=rz(-.40+pose*.42)*ry(-1.02+1.52*pose)*rx(.25+.38*pose)*rz(.10+pose*1.25);
  P=camera*position; N=camera*normal; UV=surface;
  float lens=3.65/(3.65-P.z);
  gl_Position=vec4(P.xy*lens*.90,-P.z*.45,1.);
}'''

FRAGMENT = '''#version 330
in vec3 N,P;
in vec2 UV;
out vec4 color;
void main(){
  vec3 n=normalize(N), eye=normalize(vec3(0,0,3.65)-P), r=reflect(-eye,n);
  float sky=.5+.5*n.y;
  float panel=smoothstep(.20,.82,dot(r,normalize(vec3(-.66,.7,.40))));
  float stripe=smoothstep(.0,.075,r.x+.03)*(1.-smoothstep(.09,.17,r.x))*smoothstep(-.40,.62,r.y);
  float rim=pow(1.-abs(dot(n,eye)),3.);
  float flute=.5+.5*cos(UV.x*3.14159*25.);
  float lathe=smoothstep(.25,.78,UV.y)*flute;
  vec3 blue=mix(vec3(.036,.091,.42),vec3(.17,.32,.94),sky*.70+.22*max(n.z,0.));
  blue+=panel*vec3(.13,.19,.30)+stripe*vec3(.32,.32,.28)+rim*vec3(.17,.22,.27);
  blue*=1.-lathe*.19;
  color=vec4(blue,1.);
}'''


def render():
    assets = Path(__file__).resolve().parents[1] / 'public' / 'assets'
    ctx = moderngl.create_standalone_context()
    program = ctx.program(vertex_shader=VERTEX, fragment_shader=FRAGMENT)
    vertices, indices = mesh()
    model = ctx.vertex_array(program, [(ctx.buffer(vertices), '3f 3f 2f', 'position', 'normal', 'surface')], ctx.buffer(indices))
    fbo = ctx.simple_framebuffer((1024, 1024), components=3)
    fbo.use()
    ctx.enable(moderngl.DEPTH_TEST)
    frames, size = 72, 640
    options = ['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pixel_format', 'rgb24',
               '-video_size', f'{size}x{size}', '-framerate', '30', '-i', '-', '-an', '-c:v', 'libvpx-vp9',
               '-b:v', '0', '-crf', '34', '-row-mt', '1', '-cpu-used', '3', '-g', '6', '-pix_fmt', 'yuv420p',
               str(assets / 'ribbon-turn.webm')]
    with subprocess.Popen(options, stdin=subprocess.PIPE) as movie:
        for i in range(frames):
            fbo.clear(1., 1., 1.)
            program['pose'] = i / (frames-1)
            model.render()
            image = Image.frombytes('RGB', fbo.size, fbo.read(components=3)).transpose(Image.Transpose.FLIP_TOP_BOTTOM)
            image = image.resize((size, size), Image.Resampling.LANCZOS)
            if i == 30:
                image.save(assets / 'ribbon.webp', quality=87, method=6)
            movie.stdin.write(image.tobytes())
        movie.stdin.close()
        if movie.wait():
            raise RuntimeError('ffmpeg could not encode the turntable')


if __name__ == '__main__':
    render()
