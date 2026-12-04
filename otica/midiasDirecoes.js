const arquivos = import.meta.glob('./midia/direcoes/*', {
  eager: true,
  query: '?url',
  import: 'default',
});
export function midiasDirecao(id) {
  const raiz = './midia/direcoes/' + id;
  return {
    filme: arquivos[raiz + '.mp4'],
    vistas: [0, 1].map((e) =>
      ['esquerda', 'frente', 'direita'].map(
        (v) => arquivos[raiz + '-' + e + '-' + v + '.webp'],
      ),
    ),
  };
}
