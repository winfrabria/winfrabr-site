export const MOAGENS = ['Em grãos', 'Para filtro', 'Para espresso'];
export const DESTINOS = [
  'Balcão do Centro',
  'Empório da Praça',
  'Café da Estação',
];
export const SITUACOES = {
  preparo: 'Em preparo',
  pronto: 'Pronto para sair',
  caminho: 'Em rota',
  entregue: 'Entregue',
};
const progresso = { preparo: 'pronto', pronto: 'caminho', caminho: 'entregue' };
export const initialOrders = {
  selected: 1024,
  next: 1025,
  created: {},
  orders: [
    {
      id: 1024,
      qty: 3,
      grind: MOAGENS[1],
      dest: DESTINOS[0],
      status: 'preparo',
    },
    {
      id: 1023,
      qty: 2,
      grind: MOAGENS[0],
      dest: DESTINOS[2],
      status: 'pronto',
    },
    {
      id: 1022,
      qty: 5,
      grind: MOAGENS[2],
      dest: DESTINOS[1],
      status: 'entregue',
    },
  ],
};
export function ordersReducer(state, event) {
  if (event.type === 'add') {
    const { qty, grind, dest } = event.order;
    if (
      !Number.isInteger(qty) ||
      qty < 1 ||
      qty > 99 ||
      !MOAGENS.includes(grind) ||
      !DESTINOS.includes(dest)
    )
      return state;
    const order = { id: state.next, qty, grind, dest, status: 'preparo' };
    return {
      ...state,
      next: state.next + 1,
      orders: [order, ...state.orders],
      selected: order.id,
      created: { ...state.created, [event.origin]: order.id },
    };
  }
  const record = state.orders.find((o) => o.id === event.id);
  if (!record) return state;
  if (event.type === 'select') return { ...state, selected: record.id };
  if (event.type === 'advance' && progresso[record.status] === event.to) {
    return {
      ...state,
      selected: record.id,
      orders: state.orders.map((o) =>
        o.id === record.id ? { ...o, status: event.to } : o,
      ),
    };
  }
  return state;
}
export const weight = (n) =>
  n * 250 >= 1000 ? (n * 0.25).toLocaleString('pt-BR') + ' kg' : n * 250 + ' g';
const clean = (s) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
export function extractOrder(text) {
  const normalized = clean(text);
  const number = normalized.match(
    /(?:^|\s)(\d{1,3})\s*(?:pacotes?|pcts?|unidades?|sacos?|embalagens?)\b/,
  );
  const grind = /espresso|expresso/.test(normalized)
    ? MOAGENS[2]
    : /filtro|coado|coador/.test(normalized)
      ? MOAGENS[1]
      : /graos|grao inteiro/.test(normalized)
        ? MOAGENS[0]
        : '';
  const dest = DESTINOS.find((d) => normalized.includes(clean(d))) || '';
  return {
    qty:
      number && Number(number[1]) >= 1 && Number(number[1]) <= 99
        ? number[1]
        : '',
    grind,
    dest,
  };
}
