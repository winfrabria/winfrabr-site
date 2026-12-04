import assert from 'node:assert/strict';
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import path from 'node:path';
import { gzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { build } from 'vite';

const here = path.dirname(fileURLToPath(import.meta.url)),
  folder = path.join(here, 'qa', 'produto-conectado');
const address = process.env.OTICA_URL || 'http://127.0.0.1:4396/otica/';
const executablePath =
  process.env.CHROMIUM_PATH ||
  'C:/Program Files/BraveSoftware/Brave-Browser/Application/brave.exe';
const passed = [],
  problems = [],
  requests = [];
const record = (msg) => {
  console.log(msg);
  passed.push(msg);
};
await mkdir(folder, { recursive: true });
const browser = await chromium.launch({
  executablePath,
  headless: true,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
});
function watch(page) {
  page.setDefaultTimeout(10000);
  page.setDefaultNavigationTimeout(30000);
  page.on('console', (entry) => {
    if (entry.type() === 'error') problems.push(entry.text());
  });
  page.on('pageerror', (e) => problems.push(e.message));
  page.on('request', (r) => {
    if (r.url().startsWith('http')) requests.push([r.method(), r.url()]);
  });
  page.on('response', (r) => {
    if (r.status() >= 400) problems.push(r.status() + ' ' + r.url());
  });
}
async function shot(page, file) {
  await page.evaluate(() =>
    Promise.all(
      document
        .getAnimations()
        .filter(
          (a) =>
            a.playState === 'running' &&
            Number.isFinite(a.effect?.getComputedTiming().endTime),
        )
        .map((a) => a.finished.catch(() => {})),
    ),
  );
  await page.screenshot({
    path: path.join(folder, file + '.jpg'),
    type: 'jpeg',
    quality: 88,
    animations: 'allow',
  });
}
async function anchor(page, id) {
  await page
    .locator(id)
    .evaluate((el) =>
      el.scrollIntoView({ block: 'start', behavior: 'instant' }),
    );
  await page.waitForTimeout(300);
}
async function overflow(page, label) {
  const size = await page.evaluate(() => [
    document.documentElement.scrollWidth,
    document.documentElement.clientWidth,
  ]);
  assert.ok(size[0] <= size[1] + 1, label + ' — ' + size.join(' > '));
}

const widths = [
  320, 390, 550, 551, 575, 576, 630, 660, 661, 750, 751, 760, 768, 900, 901,
  1000, 1001, 1024, 1280, 1440, 1707, 1920, 2560,
];
const button = (root, name) =>
  root.getByRole('button', { name, exact: typeof name === 'string' });
async function imageReady(img) {
  await img.evaluate(async (node) => {
    await node.decode();
    if (!node.naturalWidth) throw Error('Imagem sem pixels: ' + node.src);
  });
}

const especialidades = [
  ['Sites', 'Planejar um site', 'Site'],
  ['Sistemas sob medida', 'Planejar um sistema', 'Sistema sob medida'],
  ['Aplicativos móveis', 'Planejar um aplicativo', 'Aplicativo'],
  ['IA e automações', 'Planejar uma automação', 'IA, integração ou automação'],
];
const painel = (page) => page.locator('.produto-em-uso:not([hidden])');
async function abrirAmostra(page, nome) {
  await page
    .locator('#solucoes')
    .getByRole('tab', { name: nome, exact: true })
    .click();
  assert.equal(await painel(page).getAttribute('aria-label'), nome);
  return painel(page);
}
const consumo = {};
async function medirEntrada(page, nome) {
  const recursos = await page.evaluate(() =>
    performance.getEntriesByType('resource').map((r) => r.name),
  );
  let js = 0,
    css = 0;
  for (const url of new Set(recursos)) {
    const arquivo = path.basename(new URL(url).pathname);
    if (!/\.(css|js)$/.test(arquivo)) continue;
    const tamanho = gzipSync(
      await readFile(path.join(here, 'dist', 'assets', arquivo)),
    ).length;
    if (arquivo.endsWith('.css')) css += tamanho;
    else js += tamanho;
  }
  assert.ok(
    js > 0 && css > 0 && js <= 90 * 1024 && css <= 12 * 1024,
    nome + ' gzip JS ' + js + ' CSS ' + css,
  );
  consumo[nome] = { js, css };
}

const direcoes = [
  [
    'camadas',
    'Do traço ao site',
    'Montar a página',
    'Ver as camadas',
    'formam a página',
    'Quem escolheu a WinfraBR',
    'O que criamos',
    'Sites',
  ],
  [
    'agenda',
    'Um horário no bolso',
    'Reservar 14h30',
    'Liberar horário',
    'gerou o comprovante',
    'Empresas que atendemos',
    'Experimente os produtos',
    'Aplicativos móveis',
  ],
  [
    'assinatura',
    'Uma aprovação por escrito',
    'Aprovar documento',
    'Reabrir revisão',
    'registrada na versão 2',
    'O nosso portfólio de clientes',
    'Soluções por necessidade',
    'Sistemas sob medida',
  ],
  [
    'fluxo',
    'Uma mensagem vira tarefa',
    'Executar o fluxo',
    'Reiniciar o fluxo',
    'para o Financeiro',
    'Quem trabalha com a gente',
    'Software em ação',
    'IA e automações',
  ],
  [
    'loja',
    'Uma loja para experimentar',
    'Aço natural',
    'Azul cobalto',
    'em aço natural',
    'Marcas da casa',
    'Qual é o seu projeto?',
    'Sites',
  ],
  [
    'busca',
    'A resposta com a fonte',
    'Consultar os formatos',
    'Voltar à pergunta',
    'PDF e PNG',
    'Diretório de clientes',
    'Por onde começar?',
    'IA e automações',
  ],
];
function quadrinhos(r, s) {
  return (
    r.x + r.width <= s.x + 1 ||
    s.x + s.width <= r.x + 1 ||
    r.y + r.height <= s.y + 1 ||
    s.y + s.height <= r.y + 1
  );
}
async function modeloPosicionado(page) {
  const figura = page.locator('.orbita-produto'),
    img = figura.locator('img');
  await imageReady(img);
  const texto = await page.locator('#capa-titulo').boundingBox(),
    cena = await figura.boundingBox();
  assert.ok(
    quadrinhos(texto, cena),
    'Título e modelo se sobrepõem a ' + page.url(),
  );
  const largura = await page.evaluate(() => innerWidth);
  assert.ok(
    cena.x >= -1 && cena.x + cena.width <= largura + 1 && cena.height >= 145,
    'Modelo fora da tela a ' + largura,
  );
}
async function conferirLogos(sec) {
  for (const img of await sec.locator('.marca-cliente img').all()) {
    await imageReady(img);
    assert.ok(
      await img.evaluate((n) => {
        const r = n.getBoundingClientRect(),
          q = n.closest('.quadro-cliente').getBoundingClientRect();
        return (
          r.width > 16 &&
          r.height > 16 &&
          Math.abs(r.x + r.width / 2 - q.x - q.width / 2) < 2 &&
          Math.abs(r.y + r.height / 2 - q.y - q.height / 2) < 2
        );
      }),
      'A marca deve aparecer centralizada em sua moldura: ' +
        (await img.getAttribute('alt')),
    );
  }
}
function semMotorInicial(page) {
  return page.evaluate(
    () =>
      !performance
        .getEntriesByType('resource')
        .some((r) =>
          /RoomEnvironment-|\/direcoes-3d-|\/dispositivos-[A-Za-z0-9_-]+\.js/.test(
            r.name,
          ),
        ),
  );
}
async function checkCover(page) {
  await modeloPosicionado(page);
  assert.ok(await semMotorInicial(page));
  const janela = page.locator('#demo-capa'),
    orbita = janela.locator('.orbita-produto'),
    video = orbita.locator('video'),
    img = orbita.locator('img');
  await page.waitForFunction(() => {
    const v = document.querySelector('.orbita-produto video');
    return v?.currentTime > 0.08 && !v.paused;
  });
  await button(page, 'Pausar animações').click();
  assert.ok(await video.evaluate((v) => v.paused));
  const site = await img.getAttribute('src');
  await shot(page, 'capa-principal');
  await button(janela, 'Simular inscrição').press('Enter');
  assert.match(await janela.getByRole('status').innerText(), /de 2 para 3/);
  assert.notEqual(await img.getAttribute('src'), site);
  await button(janela, 'Desfazer inscrição').click();
  await orbita.press('ArrowLeft');
  await page
    .locator('.orbita-produto[data-motor=webgl]')
    .waitFor({ timeout: 20000 });
  await page.evaluate(
    () =>
      new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve)),
      ),
  );
  const esquerda = await orbita.screenshot();
  await orbita.press('ArrowRight');
  await orbita.press('ArrowRight');
  await page.evaluate(
    () =>
      new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve)),
      ),
  );
  assert.ok(
    !esquerda.equals(await orbita.screenshot()),
    'A rotação deve alterar a projeção do modelo real.',
  );
  await orbita.press('Home');
  assert.equal(await img.getAttribute('src'), site);
  await button(page, 'Ativar animações').click();
  record(
    'A capa principal confirmou a inscrição nos dois dispositivos, girou um modelo WebGL real pelo teclado e retornou à vista frontal. O motor 3D ficou fora do carregamento inicial.',
  );
}
async function checkGaleria(ctx) {
  const gal = await ctx.newPage();
  watch(gal);
  await gal.goto(address + '?capas=todas&motion=full', {
    waitUntil: 'networkidle',
  });
  const galTab = (n) => gal.getByRole('tab', { name: n, exact: true });
  await medirEntrada(gal, 'galeria');
  await gal.getByRole('article').first().waitFor();
  assert.equal(await gal.locator('.opcao-capa').count(), 6);
  assert.deepEqual(
    await gal.locator('.opcao-capa h2').allTextContents(),
    direcoes.map((d) => d[1]),
  );
  assert.equal(await gal.locator('.atalhos-estudo a').count(), 12);
  await gal.waitForFunction(() =>
    [...document.querySelectorAll('.mini-cena video')].some(
      (v) => v.currentTime > 0.08 && !v.paused,
    ),
  );
  await button(gal, 'Pausar prévias').click();
  await gal.waitForFunction(() =>
    [...document.querySelectorAll('.mini-cena video')].every((v) => v.paused),
  );
  await shot(gal, 'seis-propostas');
  for (const [nome, col, hash] of [
    ['Clientes', 5, '#clientes'],
    ['Serviços', 6, '#solucoes'],
  ]) {
    await galTab(nome).click();
    assert.deepEqual(
      await gal.locator('.opcao-capa h2').allTextContents(),
      direcoes.map((d) => d[col]),
    );
    for (const [i, link] of (
      await gal.locator('.opcao-capa').all()
    ).entries()) {
      const url = new URL(await link.getAttribute('href'), address);
      assert.equal(url.hash, hash);
      assert.equal(url.searchParams.get('capa'), direcoes[i][0]);
      await imageReady(link.locator('img'));
    }
    await overflow(gal, 'Galeria ' + nome);
    await shot(
      gal,
      nome === 'Clientes' ? 'comparar-clientes' : 'comparar-servicos',
    );
  }
  await galTab('Serviços').press('Home');
  assert.equal(await galTab('Capas 3D').getAttribute('aria-selected'), 'true');
  await gal.setViewportSize({ width: 320, height: 720 });
  await overflow(gal, 'Galeria a 320');
  await galTab('Clientes').click();
  await overflow(gal, 'Galeria de clientes a 320');
  await gal.close();
  for (const [
    id,
    nome,
    acao,
    voltar,
    resultado,
    tituloMarcas,
    tituloServicos,
    primeira,
  ] of direcoes) {
    const p = await ctx.newPage();
    watch(p);
    try {
      await p.goto(address + '?capa=' + id + '&motion=off', {
        waitUntil: 'networkidle',
      });
      const demo = p.locator('#demo-capa'),
        serv = p.locator('#solucoes'),
        marcas = p.locator('#clientes');
      assert.ok(await semMotorInicial(p));
      await medirEntrada(p, id);
      assert.equal(await p.locator('#nome-produto').innerText(), nome);
      assert.equal(
        await marcas.getByRole('heading', { level: 2 }).innerText(),
        tituloMarcas,
      );
      assert.equal(
        await serv.getByRole('heading', { level: 2 }).innerText(),
        tituloServicos,
      );
      assert.equal(await painel(p).getAttribute('aria-label'), primeira);
      assert.equal(await painel(p).count(), 1);
      const img = demo.locator('.orbita-produto img'),
        orig = await img.getAttribute('src');
      await button(demo, acao).click();
      assert.ok(
        (await demo.getByRole('status').innerText()).includes(resultado),
      );
      assert.notEqual(await img.getAttribute('src'), orig);
      await button(demo, voltar).click();
      assert.equal(await img.getAttribute('src'), orig);
      for (const w of [320, 390, 768, 1240]) {
        await p.setViewportSize({ width: w, height: 844 });
        await modeloPosicionado(p);
        await overflow(p, id + ' ' + w);
        await conferirLogos(marcas);
        await serv.scrollIntoViewIfNeeded();
        if (['agenda', 'assinatura', 'loja', 'busca'].includes(id))
          await serv.locator('[data-demo-direcao]').waitFor();
        assert.ok(
          await painel(p).evaluate(
            (el) => el.scrollWidth <= el.clientWidth + 1,
          ),
          'Demonstração do produto ultrapassa a coluna de ' + id + ' a ' + w,
        );
        const h = (await serv.boundingBox()).height;
        assert.ok(
          h < (w < 761 ? 820 : 630),
          'Seção de serviços comprida em ' + id + ' a ' + w + ' (' + h + 'px)',
        );
      }
      if (['agenda', 'assinatura', 'loja', 'busca'].includes(id)) {
        await serv.scrollIntoViewIfNeeded();
        await serv.locator('[data-demo-direcao]').waitFor();
      }
      if (id === 'agenda') {
        await button(serv, 'Qui 19').click();
        await button(serv, '16h00').click();
        await button(serv, 'Confirmar horário').click();
        assert.match(
          await painel(p).getByRole('status').innerText(),
          /Qui 19 às 16h00/,
        );
      }
      if (id === 'assinatura') {
        await button(serv, 'Aprovar versão 2').click();
        assert.equal(
          await painel(p).getByRole('status').innerText(),
          'Versão 2 aprovada',
        );
      }
      if (id === 'loja') {
        await button(serv, 'Aço natural').click();
        await button(serv, 'Adicionar à sacola').click();
        assert.match(
          await painel(p).getByRole('status').innerText(),
          /garrafa em Aço natural/,
        );
      }
      if (id === 'busca') {
        const input = serv.getByLabel('Pergunta sobre o guia');
        await input.fill('Qual o tamanho máximo?');
        await button(serv, 'Consultar').click();
        await serv.getByText('Ver fonte · p. 3').click();
        assert.match(await serv.locator('blockquote').innerText(), /20 MB/);
        await input.fill('Quantos anos tem a cidade?');
        await button(serv, 'Consultar').click();
        assert.match(
          await painel(p).getByRole('status').innerText(),
          /não contém essa informação/,
        );
        await button(serv, 'Automação').click();
        await button(serv, 'Executar automação').click();
        await serv.getByText('Financeiro · A fazer', { exact: true }).waitFor();
        const f = marcas.getByRole('searchbox');
        await f.fill('pecuaria');
        assert.deepEqual(
          await marcas.locator('img').evaluateAll((ns) => ns.map((n) => n.alt)),
          ['MRA Nelore'],
        );
        await f.fill('inexistente');
        assert.match(await marcas.getByRole('status').innerText(), /Nenhuma/);
        await f.fill('');
        await serv.getByRole('tab', { name: 'Consultar documentos' }).click();
        assert.equal(
          await painel(p).getAttribute('aria-label'),
          'Sistemas sob medida',
        );
      }
      if (id === 'loja') {
        await serv.getByRole('combobox').selectOption('apps');
        await button(painel(p), 'Ver tradução').click();
        assert.match(await painel(p).innerText(), /window/);
      }
      if (id === 'fluxo') {
        const next = button(marcas, 'Próximas empresas');
        await next.click();
        assert.match(await marcas.getByRole('status').innerText(), /2 \/ 2/);
        assert.ok(await next.isDisabled());
        assert.equal(
          await marcas
            .locator('.marca-cliente img')
            .first()
            .getAttribute('alt'),
          'MRA Nelore',
        );
        await button(marcas, 'Empresas anteriores').click();
      }
      if (id === 'assinatura') {
        await button(marcas, /Lies Intimates/).click();
        assert.equal(
          await marcas.locator('img').getAttribute('alt'),
          'Lies Intimates',
        );
        const escolha = button(serv, 'Aprovar um documento');
        await escolha.press('Enter');
        assert.equal(await escolha.getAttribute('aria-expanded'), 'false');
        assert.equal(await painel(p).count(), 0);
        await button(serv, 'Criar uma experiência móvel').click();
        assert.equal(
          await painel(p).getAttribute('aria-label'),
          'Aplicativos móveis',
        );
      }
      if (id === 'agenda' || id === 'camadas') {
        const t = serv.getByRole('tab', { selected: true });
        await t.press('End');
        assert.equal(
          await painel(p).getAttribute('aria-label'),
          'IA e automações',
        );
      }
      // Confere uma interação com a cena viva, além das duas fotografias de fallback.
      await button(demo, 'Girar para a direita').click();
      await p
        .locator('.orbita-produto[data-motor=webgl]')
        .waitFor({ timeout: 20000 });
      await button(demo, acao).click();
      await p.evaluate(
        () =>
          new Promise((r) =>
            requestAnimationFrame(() => requestAnimationFrame(r)),
          ),
      );
      assert.ok(
        await demo
          .locator('canvas')
          .evaluate(
            (c) =>
              c.width > 250 &&
              c.height > 170 &&
              getComputedStyle(c).visibility === 'visible',
          ),
      );
      await overflow(p, 'WebGL em ' + id);
    } finally {
      await p.close();
    }
  }
  record(
    'Seis páginas completas, com suas três seções, modelos 3D e ações testados no Brave. Comparador, seis formas de ver as empresas e seis formas de experimentar os serviços verificadas por interação.',
  );
}
async function checkFallback(ctx) {
  const p = await ctx.newPage();
  watch(p);
  await p.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (tipo, ...op) {
      return tipo.includes('webgl') ? null : original.call(this, tipo, ...op);
    };
  });
  await p.goto(address + '?capa=loja&motion=off', { waitUntil: 'networkidle' });
  const palco = p.locator('.orbita-produto'),
    im = palco.locator('img'),
    orig = await im.getAttribute('src');
  await palco.press('ArrowRight');
  await p.locator('[data-motor=vistas]').waitFor();
  assert.notEqual(await im.getAttribute('src'), orig);
  await button(p.locator('#demo-capa'), 'Aço natural').click();
  await imageReady(im);
  assert.ok((await im.getAttribute('src')).includes('loja-1-direita'));
  await palco.press('Home');
  assert.ok((await im.getAttribute('src')).includes('loja-1-frente'));
  await p.close();
  record(
    'Com WebGL indisponível, o mesmo produto continua navegável em três vistas e nos dois acabamentos.',
  );
}
async function checkDirectory(ctx, productionPage) {
  const styleUrls = await productionPage
    .locator('link[rel="stylesheet"]')
    .evaluateAll((els) => els.map((el) => el.href));
  const moduleId = 'virtual:clientes-qa';
  const output = await build({
    configFile: false,
    root: here,
    publicDir: false,
    logLevel: 'error',
    esbuild: { jsx: 'automatic' },
    resolve: { alias: { 'lista-de-clientes': path.join(here, 'Arquivo.jsx') } },
    plugins: [
      {
        name: 'clientes-fixture',
        resolveId(id) {
          if (id === moduleId) return '\0' + id;
        },
        load(id) {
          if (id !== '\0' + moduleId) return;
          return `import { createElement } from 'react';
          import { createRoot } from 'react-dom/client';
          import { Clientes } from 'lista-de-clientes';
          const count = Number(new URLSearchParams(location.search).get('n'));
          const clientes = Array.from({length:count},(_,i) => ({id:'teste-'+i,name:'Marca de teste '+(i+1),logo:'/assets/clientes/onze-news.webp',width:720,height:84}));
          createRoot(document.getElementById('fixture')).render(createElement(Clientes,{clientes}));`;
        },
      },
    ],
    build: {
      write: false,
      rollupOptions: {
        input: moduleId,
        output: { inlineDynamicImports: true, format: 'iife' },
      },
    },
  });
  const js = output.output.find((asset) => asset.type === 'chunk').code;
  const page = await ctx.newPage();
  watch(page);
  try {
    await page.route('**/__qa-marcas?*', (route) =>
      route.fulfill({
        contentType: 'text/html; charset=utf-8',
        body:
          '<!doctype html><html lang="pt-BR"><meta name="viewport" content="width=device-width, initial-scale=1">' +
          styleUrls
            .map((url) => '<link rel="stylesheet" href="' + url + '">')
            .join('') +
          '<main id="fixture"></main><script>' +
          js.replace(/<\/script/gi, '<\\/script') +
          '</script></html>',
      }),
    );
    for (const width of [320, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      for (const count of [0, 1, 8, 9, 17]) {
        await page.goto(new URL('/__qa-marcas?n=' + count, address).href, {
          waitUntil: 'networkidle',
        });
        const lista = page.locator('.parede-clientes li');
        assert.equal(await lista.count(), Math.min(count, 8));
        assert.equal(
          await page.locator('#clientes').count(),
          Number(count > 0),
        );
        const expandir = button(page, /Ver mais empresas/);
        assert.equal(await expandir.count(), Number(count > 8));
        if (count > 8) {
          await expandir.focus();
          await expandir.press('Enter');
          assert.equal(await lista.count(), count);
          assert.equal(
            await lista.last().locator('img').getAttribute('alt'),
            'Marca de teste ' + count,
          );
          await overflow(page, 'Diretório aberto ' + width);
          await button(page, 'Recolher lista').press('Enter');
          assert.equal(await lista.count(), 8);
        }
        await overflow(page, 'Galeria ' + count + ' a ' + width);
      }
    }
  } finally {
    await page.close();
  }
  record(
    'Galeria testada com 0, 1, 8, 9 e 17 empresas, inclusive expansão e recolhimento pelo teclado no desktop e celular.',
  );
}

async function checkServices(page) {
  await anchor(page, '#solucoes');
  const sec = page.locator('#solucoes');
  assert.deepEqual(
    await sec.getByRole('tab').allTextContents(),
    especialidades.map((s) => s[0]),
  );
  await shot(page, 'especialidades');
  let demo = await abrirAmostra(page, 'Sites');
  await button(demo, 'Ver projeto').click();
  assert.equal(
    await demo.locator('.t-arq-foto strong').innerText(),
    'Casa Pátio',
  );
  demo = await abrirAmostra(page, 'Sistemas sob medida');
  await button(demo, /Planta de iluminação/).click();
  await button(demo, 'Marcar como lido').click();
  assert.match(await demo.getByRole('status').innerText(), /Lido · 1 de 2/);
  await button(demo, /Memorial descritivo/).click();
  assert.match(await demo.getByRole('status').innerText(), /A ler · 1 de 2/);
  demo = await abrirAmostra(page, 'Aplicativos móveis');
  await button(demo, 'Ver tradução').click();
  assert.equal(await demo.locator('.t-palavra>strong').innerText(), 'window');
  await button(demo, 'Próxima palavra').click();
  assert.equal(await demo.locator('.t-palavra>strong').innerText(), 'ponte');
  demo = await abrirAmostra(page, 'IA e automações');
  for (const [i, equipe] of ['Financeiro', 'Suporte', 'Comercial'].entries()) {
    await demo.getByLabel('Mensagem de exemplo').selectOption(String(i));
    await button(demo, /Executar/).click();
    await demo.getByText(equipe + ' · A fazer', { exact: true }).waitFor();
    assert.equal(await demo.locator('[data-feito=true]').count(), 3);
  }
  await demo.getByLabel('Texto da mensagem').fill('Bom dia, tudo bem?');
  await button(demo, 'Executar automação').click();
  await demo.getByText('Triagem humana · A fazer', { exact: true }).waitFor();
  await demo.getByLabel('Texto da mensagem').fill('');
  assert.ok(await button(demo, 'Executar automação').isDisabled());
  await demo.getByLabel('Texto da mensagem').fill('Preciso de um orçamento.');
  await button(demo, 'Executar automação').click();
  await demo.getByText('Comercial · A fazer', { exact: true }).waitFor();
  await demo.getByLabel('Mensagem de exemplo').selectOption('0');
  demo = await abrirAmostra(page, 'Sites');
  assert.equal(
    await demo.locator('.t-arq-foto strong').innerText(),
    'Casa Pátio',
  );
  await button(demo, 'Voltar ao início').click();
  await sec.getByRole('tab', { name: 'Sites', exact: true }).press('End');
  assert.equal(
    await painel(page).getAttribute('aria-label'),
    'IA e automações',
  );
  record(
    'Os quatro produtos permitem visitar um projeto, ler documentos, praticar vocabulário e transformar uma mensagem editável em tarefa. As três equipes e a triagem humana receberam suas tarefas conforme o texto.',
  );
}
async function checkMethod(page) {
  await anchor(page, '#metodo');
  const sec = page.locator('#metodo');
  const abas = sec.getByRole('tab');
  assert.equal(await abas.count(), 3);
  await abas.first().focus();
  await page.keyboard.press('ArrowRight');
  assert.match(await sec.getByRole('tabpanel').innerText(), /Duas telas/);
  await page.keyboard.press('End');
  assert.match(await sec.getByRole('tabpanel').innerText(), /Confirmado/);
  await page.keyboard.press('Home');
  await shot(page, 'metodo');
  await sec.getByRole('link', { name: 'Testar a inscrição' }).click();
  assert.equal(new URL(page.url()).hash, '#demo-capa');
  await anchor(page, '#estudio');
  await imageReady(page.locator('.perfil-impressao img'));
  await shot(page, 'estudio');
  record(
    'As etapas do exemplo Festival Pulso trocam de conteúdo por teclado. O link devolve o visitante à inscrição funcional.',
  );
}
async function checkFaqContact(page) {
  await anchor(page, '#duvidas');
  const grupos = page.locator('.grupo-faq'),
    qs = page.locator('.pergunta h4 button');
  assert.equal(await grupos.count(), 2);
  assert.equal(await qs.count(), 6);
  for (const g of await grupos.all())
    assert.equal(await g.locator('[aria-expanded=true]').count(), 1);
  await qs.first().focus();
  await page.keyboard.press('ArrowRight');
  assert.ok(await qs.nth(3).evaluate((n) => n === document.activeElement));
  await page.keyboard.press('End');
  assert.ok(await qs.last().evaluate((n) => n === document.activeElement));
  await page.keyboard.press('Home');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  assert.equal(await qs.nth(1).getAttribute('aria-expanded'), 'true');
  assert.equal(await qs.nth(3).getAttribute('aria-expanded'), 'true');
  await button(page, /Quanto custa desenvolver/).click();
  assert.match(
    await grupos.first().locator('.resposta[aria-hidden=false]').innerText(),
    /integrações/,
  );
  await qs.first().click();
  await qs.nth(3).click();
  assert.equal(await grupos.nth(1).locator('[aria-expanded=true]').count(), 0);
  await qs.nth(3).click();
  await page
    .locator('.grupos-perguntas')
    .evaluate((el) =>
      Promise.all(
        el
          .getAnimations({ subtree: true })
          .map((a) => a.finished.catch(() => {})),
      ),
    );
  assert.ok(
    await page
      .locator('#resp-primeiros-passos')
      .evaluate((el) => el.clientHeight > 20),
  );
  for (const resposta of await page
    .locator('.resposta[aria-hidden=true]')
    .all()) {
    assert.equal(await resposta.evaluate((el) => el.clientHeight), 0);
  }
  await shot(page, 'duvidas');
  await anchor(page, '#contato');
  const idea = page.locator('.ideia-palco'),
    img = idea.locator('img'),
    letras = idea.locator('.glifo-ideia');
  await imageReady(img);
  await page
    .locator('.ideia-palco[data-running=true][data-camadas=true]')
    .waitFor();
  assert.equal(await letras.count(), 5);
  assert.equal(await idea.getByRole('img').count(), 1);
  const limites = await img.boundingBox();
  const fases = async () =>
    letras.evaluateAll((ns) => ns.map((n) => getComputedStyle(n).transform));
  const a = await fases();
  await page.waitForFunction(
    (inicial) =>
      [...document.querySelectorAll('.glifo-ideia')].some(
        (n, i) => getComputedStyle(n).transform !== inicial[i],
      ),
    a,
    { timeout: 4500 },
  );
  assert.deepEqual(
    await img.boundingBox(),
    limites,
    'A arte de IDEIA deve ficar ancorada',
  );
  assert.equal(
    new Set(
      await letras.evaluateAll((ns) =>
        ns.map((n) => getComputedStyle(n).clipPath),
      ),
    ).size,
    5,
  );
  assert.equal(
    await img.evaluate((n) => getComputedStyle(n.parentElement).transform),
    'none',
  );
  await shot(page, 'contato');
  await button(page, 'Pausar animações').click();
  assert.equal(await letras.count(), 0);
  assert.equal(await img.evaluate((n) => getComputedStyle(n).opacity), '1');
  await button(page, 'Ativar animações').click();
  await anchor(page, '#solucoes');
  await page.waitForFunction(
    () =>
      getComputedStyle(document.querySelector('.glifo-ideia'))
        .animationPlayState === 'paused',
  );
  for (const hash of await page
    .locator('footer a[href^="#"]')
    .evaluateAll((links) => links.map((a) => a.hash)))
    assert.equal(await page.locator(hash).count(), 1);
  assert.equal(
    await page.locator('footer a[href^="tel:"]').getAttribute('href'),
    'tel:+5534999367010',
  );
  record(
    'Duas colunas de perguntas com teclado e uma resposta independente por grupo. As cinco letras têm recortes e movimentos diferentes; a imagem permanece no mesmo ponto, com pausa e retomada. Links do rodapé conferidos.',
  );
}

async function checkBrief(page) {
  const opener = page
    .locator('#contato')
    .getByRole('button', { name: 'Conte seu projeto' });
  await opener.click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('button', { name: 'Continuar' }).click();
  assert.match(await dialog.getByRole('alert').innerText(), /Escolha/);
  await dialog.getByRole('radio', { name: 'Sistema sob medida' }).check();
  assert.match(
    await page.locator('.brief-capa>.folha-brief').innerText(),
    /Sistema sob medida/,
  );
  await dialog.getByRole('button', { name: 'Continuar' }).click();
  await dialog.getByRole('button', { name: 'Continuar' }).click();
  assert.match(await dialog.getByRole('alert').innerText(), /Conte/);
  const context =
    'Evitar que duas visitas técnicas sejam confirmadas para a mesma data e horário.';
  assert.match(
    await dialog.getByLabel('Contexto do projeto').getAttribute('placeholder'),
    /agendas/,
  );
  await dialog.getByLabel('Contexto do projeto').fill(context);
  await shot(page, 'briefing');
  await dialog.getByRole('button', { name: 'Continuar' }).click();
  await dialog.getByLabel('Seu nome').fill('Equipe Demo');
  await dialog.getByLabel('Seu e-mail').fill('invalido');
  await dialog.getByRole('button', { name: 'Ver minha prévia' }).click();
  assert.ok(await dialog.getByRole('alert').isVisible());
  await dialog.getByLabel('Seu e-mail').fill('demo@example.com');
  await dialog.getByRole('button', { name: 'Ver minha prévia' }).click();
  await dialog.getByRole('button', { name: 'Editar contexto' }).click();
  assert.equal(
    await dialog.getByLabel('Contexto do projeto').inputValue(),
    context,
  );
  const revisado =
    context + ' A recepção e os técnicos precisam da mesma agenda.';
  await dialog.getByLabel('Contexto do projeto').fill(revisado);
  await dialog.getByRole('button', { name: 'Atualizar prévia' }).click();
  assert.ok(
    (await dialog.locator('.revisao dd').nth(1).innerText()).includes(revisado),
  );
  await dialog.getByRole('button', { name: 'Copiar resumo' }).click();
  assert.match(
    await page.evaluate(() => navigator.clipboard.readText()),
    /demo@example.com/,
  );
  await page.keyboard.press('Escape');
  assert.equal(await dialog.count(), 0);
  assert.ok(await opener.evaluate((b) => b === document.activeElement));
  await opener.click();
  assert.ok(
    await dialog
      .getByRole('heading', { name: 'Seu projeto, em resumo.' })
      .isVisible(),
  );
  await dialog.getByRole('button', { name: 'Fechar briefing' }).click();
  record(
    'Briefing em três etapas, campos inválidos, rascunho ao vivo, edição, cópia, retorno de foco e reabertura verificados.',
  );

  for (const [nome, cta, need] of especialidades) {
    await abrirAmostra(page, nome);
    const origem = button(page.locator('.explicacao-produto'), cta);
    await origem.click();
    assert.equal(await dialog.count(), 1);
    assert.ok(
      await dialog.getByRole('radio', { name: need, exact: true }).isChecked(),
    );
    await button(dialog, 'Continuar').click();
    assert.equal(
      await dialog.getByLabel('Contexto do projeto').inputValue(),
      revisado,
    );
    await button(dialog, 'Continuar').click();
    assert.equal(
      await dialog.getByLabel('Seu e-mail').inputValue(),
      'demo@example.com',
    );
    await button(dialog, 'Ver minha prévia').click();
    await button(dialog, 'Fechar briefing').click();
    assert.ok(
      await origem.evaluate((el) => el === document.activeElement),
      'Retorno à capa ' + nome + ' depois do briefing',
    );
  }
  record(
    'As quatro demonstrações abrem diretamente o briefing na categoria certa, preservando rascunho e foco.',
  );
}

async function checkSizes(page) {
  const modal = page.getByRole('dialog');
  for (const width of widths) {
    await page.setViewportSize({ width, height: width < 761 ? 844 : 900 });
    await anchor(page, '#inicio');
    await overflow(page, 'Capa ' + width);
    const texto = await page.locator('.entrada-texto').boundingBox(),
      cena = await page.locator('#demo-capa').boundingBox();
    assert.ok(
      texto.x + texto.width <= cena.x + 1 ||
        texto.y + texto.height <= cena.y + 1,
      'Colisão na abertura ' + width,
    );
    assert.ok(
      cena.width > 190 && cena.x >= -1 && cena.x + cena.width <= width + 1,
    );
    const arte = await page.locator('.orbita-produto').boundingBox();
    assert.ok(
      arte.x >= -1 && arte.x + arte.width <= width + 1 && arte.height >= 150,
      'Limites do mockup ' + width,
    );
    await conferirLogos(page.locator('#clientes'));
    assert.ok(
      (await page.locator('#metodo').boundingBox()).height <
        (width < 760 ? 565 : 460),
      'Método compacto a ' + width,
    );
    if (width === 390) {
      await anchor(page, '#inicio');
      await page.getByRole('heading', { level: 1 }).click();
      await shot(page, 'celular');
      const menu = button(page, 'Abrir menu');
      await menu.click();
      await page.keyboard.press('Escape');
      assert.ok(await menu.evaluate((el) => el === document.activeElement));
      await menu.click();
      await page
        .getByRole('navigation', { name: 'Menu de seções' })
        .getByRole('link', { name: 'Contato' })
        .click();
      assert.equal(await menu.getAttribute('aria-expanded'), 'false');
      await button(page.locator('#contato'), 'Conte seu projeto').click();
      await button(modal, 'Editar necessidade').click();
      await modal.locator('.rascunho-mobile summary').click();
      assert.match(
        await modal.locator('.rascunho-mobile .folha-brief').innerText(),
        /IA, integração ou automação/,
      );
      await shot(page, 'celular-briefing');
      await button(modal, 'Atualizar prévia').click();
      await button(modal, 'Fechar briefing').click();
      for (const [sec, shotname] of [
        ['#clientes', 'clientes-celular'],
        ['#solucoes', 'especialidades-celular'],
        ['#metodo', 'metodo-celular'],
        ['#estudio', 'estudio-celular'],
        ['#duvidas', 'duvidas-celular'],
        ['#contato', 'contato-celular'],
      ]) {
        await anchor(page, sec);
        await shot(page, shotname);
      }
    }

    await anchor(page, '#solucoes');
    for (const [nome] of especialidades) {
      await abrirAmostra(page, nome);
      await overflow(page, width + ' / ' + nome);
      assert.ok(
        await painel(page).evaluate((n) => n.scrollWidth <= n.clientWidth + 1),
      );
    }
    const [a, b] = await page.locator('.grupo-faq').evaluateAll((ns) =>
      ns.map((n) => {
        const r = n.getBoundingClientRect();
        return { x: r.x, y: r.y, direita: r.right, base: r.bottom };
      }),
    );
    if (width > 760)
      assert.ok(
        b.x >= a.direita - 1 && Math.abs(b.y - a.y) < 1,
        'Duas colunas do FAQ a ' + width,
      );
    else
      assert.ok(
        Math.abs(b.x - a.x) < 1 && b.y >= a.base - 1,
        'Categorias empilhadas a ' + width,
      );
  }
  record(
    '23 larguras entre 320 e 2560 px, modelos e marcas dentro de suas áreas. FAQ em duas colunas ou uma e quatro demonstrações acessíveis em cada largura.',
  );
}
async function checkDirectLinks(context) {
  for (const [id, width] of [
    ['clientes', 1440],
    ['solucoes', 390],
    ['metodo', 1440],
    ['contato', 630],
  ]) {
    const page = await context.newPage();
    try {
      watch(page);
      await page.setViewportSize({ width, height: 820 });
      await page.goto(address + '?motion=full#' + id, {
        waitUntil: 'networkidle',
      });
      const heading = page.locator('#' + id + ' h2').first();
      const position = await heading.evaluate((el) => ({
        top: el.getBoundingClientRect().top,
        header: document
          .querySelector('header.cabecalho')
          .getBoundingClientRect().bottom,
        height: innerHeight,
      }));
      assert.ok(
        position.top >= position.header - 2 && position.top < position.height,
        'Link direto para ' +
          id +
          ' deve mostrar o título após a montagem ' +
          JSON.stringify(position),
      );
    } finally {
      await page.close();
    }
  }
  record(
    'Os links diretos para clientes, especialidades, método e contato abrem no título correspondente, inclusive no celular.',
  );
}

async function deslizar(cdp, x, y, dx, dy) {
  await cdp.send('Input.dispatchTouchEvent', {
    type: 'touchStart',
    touchPoints: [{ x, y }],
  });
  for (let passo = 1; passo <= 8; passo++) {
    await cdp.send('Input.dispatchTouchEvent', {
      type: 'touchMove',
      touchPoints: [{ x: x + (dx * passo) / 8, y: y + (dy * passo) / 8 }],
    });
  }
  await cdp.send('Input.dispatchTouchEvent', {
    type: 'touchEnd',
    touchPoints: [],
  });
}

async function checkTouch(browser) {
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 3,
    reducedMotion: 'reduce',
  });
  try {
    const page = await ctx.newPage();
    watch(page);
    await page.goto(address, { waitUntil: 'networkidle' });
    const hero = page.locator('#demo-capa');
    await button(hero, 'Simular inscrição').tap();
    assert.match(await hero.getByRole('status').innerText(), /de 2 para 3/);
    const r = await hero.locator('.orbita-produto').boundingBox(),
      x = r.x + r.width * 0.5,
      y = r.y + r.height * 0.5;
    const cdp = await ctx.newCDPSession(page);
    await deslizar(cdp, x, y, -42, 0);
    await page.locator('[data-motor=webgl]').waitFor({ timeout: 20000 });
    await button(page, 'Abrir menu').tap();
    await page
      .getByRole('navigation', { name: 'Menu de seções' })
      .getByRole('link', { name: 'Especialidades' })
      .tap();
    const demo = await abrirAmostra(page, 'Aplicativos móveis');
    await button(demo, 'Ver tradução').tap();
    await button(
      page.locator('.explicacao-produto'),
      'Planejar um aplicativo',
    ).tap();
    assert.ok(
      await page
        .getByRole('radio', { name: 'Aplicativo', exact: true })
        .isChecked(),
    );
    await button(page, 'Fechar briefing').tap();
    await anchor(page, '#inicio');
    await deslizar(cdp, x, y, 0, -140);
    await page.waitForFunction(() => window.scrollY > 40);
    await overflow(page, 'Toque a 390 px');
    record(
      'Celular emulado a 390 px, toque e DPR 3. O toque confirma a inscrição e o gesto vertical rola a página. Menu, demonstração e briefing funcionam por toque.',
    );
  } finally {
    await ctx.close();
  }
}
try {
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
    permissions: ['clipboard-read', 'clipboard-write'],
  });
  const page = await ctx.newPage();
  watch(page);
  await page.goto(address + '?motion=full', { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await medirEntrada(page, 'site');
  await checkGaleria(ctx);
  await checkCover(page);
  await checkFallback(ctx);
  await checkDirectory(ctx, page);
  await checkServices(page);
  await checkMethod(page);
  await checkFaqContact(page);
  await checkBrief(page);
  await checkSizes(page);
  await checkTouch(browser);
  await checkDirectLinks(ctx);
  for (const view of [
    { width: 1707, height: 759, dpr: 1.5 },
    { width: 1280, height: 600, dpr: 1 },
  ]) {
    const other = await browser.newContext({
      viewport: { width: view.width, height: view.height },
      deviceScaleFactor: view.dpr,
    });
    const small = await other.newPage();
    watch(small);
    await small.goto(address, { waitUntil: 'networkidle' });
    await overflow(small, view.width + ' × ' + view.height);
    assert.equal(await small.evaluate(() => devicePixelRatio), view.dpr);
    await small.locator('.nav-cta').click();
    const dialog = small.getByRole('dialog');
    await dialog.getByRole('radio', { name: 'Site', exact: true }).check();
    await button(dialog, 'Continuar').click();
    assert.ok(await dialog.getByLabel('Contexto do projeto').isVisible());
    await button(dialog, 'Fechar briefing').click();
    await other.close();
  }
  record(
    'Janelas de 1707 × 759 CSS com DPR 1,5 e 1280 × 600 com DPR 1 permitem abrir, preencher e fechar o briefing.',
  );
  const reduced = await ctx.newPage();
  watch(reduced);
  await reduced.emulateMedia({ reducedMotion: 'reduce' });
  await reduced.goto(address, { waitUntil: 'networkidle' });
  await button(reduced, 'Ativar animações').waitFor();
  await button(reduced.locator('#demo-capa'), 'Simular inscrição').press(
    'Enter',
  );
  assert.match(
    await reduced.locator('#demo-capa').getByRole('status').innerText(),
    /de 2 para 3/,
  );
  assert.equal(
    await reduced
      .locator('.orbita-produto')
      .evaluate((el) => el.getAnimations({ subtree: true }).length),
    0,
  );
  await anchor(reduced, '#contato');
  await imageReady(reduced.locator('.palavra-ideia img'));
  assert.equal(await reduced.locator('.glifo-ideia').count(), 0);
  await button(reduced, 'Ativar animações').click();
  await reduced.locator('.glifo-ideia').nth(4).waitFor();
  await page.reload({ waitUntil: 'networkidle' });
  await page.locator('.nav-cta').click();
  assert.equal(await page.getByRole('radio', { checked: true }).count(), 0);
  assert.deepEqual(
    await page.evaluate(() => [sessionStorage.length, localStorage.length]),
    [0, 0],
  );
  assert.deepEqual(
    requests.filter(
      ([method, url]) =>
        !['GET', 'HEAD'].includes(method) ||
        new URL(url).origin !== new URL(address).origin,
    ),
    [],
  );
  assert.deepEqual(problems, []);
  record(
    'Movimento reduzido automático, escolha manual e rascunho efêmero. Todas as requisições observadas foram leituras locais; zero erros de página ou de console.',
  );
  record(
    'Orçamentos de 90 KiB de JavaScript e 12 KiB de CSS gzip conferidos em cada entrada, com as extensões visuais carregadas em sua própria rota.',
  );
  await writeFile(
    path.join(folder, 'resultado.json'),
    JSON.stringify(
      {
        browser: browser.version(),
        gzipPorEntrada: consumo,
        widths,
        passed,
        problems,
        requests: requests.length,
      },
      null,
      2,
    ) + '\n',
  );
} finally {
  await browser.close();
}
