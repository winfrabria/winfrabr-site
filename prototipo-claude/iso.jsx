// Projeção do teclado da capa, para montar cenas 3D com HTML.
// Uma unidade (--u) é uma medida da mesa: x corre para a direita e para o fundo, y vem para a frente, z sobe.
export const u = (n) => `calc(var(--u) * ${+n.toFixed(3)})`;
export const naTela = (x, y, z = 0) => ({ left: u(0.9165 * x + 0.4 * y), top: u(-0.3 * x + 0.687 * y - 0.662 * z) });
export const subir = (z) => `${u(0.3533 * z)} ${u(-0.8094 * z)}`;

// Imagem de um objeto 3D. "por" é quantos pixels da imagem valem uma unidade.
export function Corpo({ src, w, h, por, cy = 0, x = 0, y = 0, className = "" }) {
  const p = naTela(x, y);
  return (
    <img
      className={"sl-corpo " + className}
      src={src}
      alt=""
      loading="lazy"
      draggable="false"
      width={w}
      height={h}
      style={{ width: u(w / por), left: `calc(${p.left} - ${u(w / por / 2)})`, top: `calc(${p.top} + ${u(cy - h / por / 2)})` }}
    />
  );
}

// Pedaço de plano deitado na mesa, na altura z.
export function Plano({ x, y, w, h, z = 0, className = "", style, children }) {
  return (
    <div className={className} style={{ position: "absolute", left: u(x), top: u(y), width: u(w), height: h && u(h), translate: subir(z), ...style }}>
      {children}
    </div>
  );
}

// Placa com espessura de verdade: a sombra repetida desenha a lateral.
const LATERAL = { branca: "#cfd0d3", azul: "#1531b4", verde: "#0c5a3a", laranja: "#a63c0c" };
export function Placa({ cor = "branca", grossura = 7, chao = 16, className = "", style, ...resto }) {
  const lado = Array.from({ length: grossura }, (_, i) => `${u(-0.3533 * (i + 1))} ${u(0.8094 * (i + 1))} 0 ${LATERAL[cor]}`);
  lado.push(`${u(-0.3533 * chao)} ${u(0.8094 * chao)} ${u(12)} ${u(1)} #0b14403d`);
  return <Plano className={`sl-placa sl-${cor} ${className}`} style={{ boxShadow: lado.join(","), ...style }} {...resto} />;
}

// Camada que deita o conteúdo no plano da mesa.
export function Iso({ children }) {
  return <div className="sl-iso">{children}</div>;
}
