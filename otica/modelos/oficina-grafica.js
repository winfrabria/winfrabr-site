// Shared WebGL renderer used to photograph the original wordmark at different angles.
export function prepararEstudio(
  canvas,
  imagem,
  campos,
  fragmento,
  preservar = false,
) {
  const gl = canvas.getContext('webgl', {
    alpha: true,
    premultipliedAlpha: false,
    antialias: false,
    preserveDrawingBuffer: preservar,
    powerPreference: 'low-power',
  });
  if (!gl) return null;
  const programa = gl.createProgram(),
    shaders = [];
  for (const [tipo, fonte] of [
    [
      gl.VERTEX_SHADER,
      'attribute vec2 ponto; void main(){gl_Position=vec4(ponto,0.,1.);}',
    ],
    [gl.FRAGMENT_SHADER, fragmento],
  ]) {
    const sh = gl.createShader(tipo);
    gl.shaderSource(sh, fonte);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS))
      throw Error(gl.getShaderInfoLog(sh));
    shaders.push(sh);
    gl.attachShader(programa, sh);
  }
  gl.linkProgram(programa);
  if (!gl.getProgramParameter(programa, gl.LINK_STATUS))
    throw Error(gl.getProgramInfoLog(programa));
  gl.useProgram(programa);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  const attr = gl.getAttribLocation(programa, 'ponto');
  gl.enableVertexAttribArray(attr);
  gl.vertexAttribPointer(attr, 2, gl.FLOAT, false, 0, 0);
  const textura = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, textura);
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
  for (const v of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER])
    gl.texParameteri(gl.TEXTURE_2D, v, gl.LINEAR);
  for (const v of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
    gl.texParameteri(gl.TEXTURE_2D, v, gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, imagem);
  const u = Object.fromEntries(
    ['mapa', 'resolucao', 'escalaMapa', 'angulo', 'luz', 'cartoes'].map(
      (nome) => [nome, gl.getUniformLocation(programa, nome)],
    ),
  );
  gl.uniform1i(u.mapa, 0);
  gl.uniform3f(u.escalaMapa, campos.largura, campos.altura, campos.porPixel);
  return {
    desenhar(angulo, luz, cartoes = false) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(u.resolucao, canvas.width, canvas.height);
      gl.uniform1f(u.angulo, angulo);
      gl.uniform1f(u.luz, luz);
      gl.uniform1f(u.cartoes, Number(cartoes));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    fechar() {
      gl.deleteBuffer(buffer);
      gl.deleteTexture(textura);
      gl.deleteProgram(programa);
      shaders.forEach((s) => gl.deleteShader(s));
    },
  };
}
