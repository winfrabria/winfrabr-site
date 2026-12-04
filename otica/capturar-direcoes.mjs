import { chromium } from 'playwright-core';
import sharp from 'sharp';
import { mkdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const raiz = path.dirname(fileURLToPath(import.meta.url));
const fotos = path.join(raiz, 'qa/produto-conectado'),
  miniaturas = path.join(raiz, 'midia/comparacao');
const origem = process.env.OTICA_URL || 'http://127.0.0.1:4396/otica/';
const ids = ['camadas', 'agenda', 'assinatura', 'fluxo', 'loja', 'busca'];
await mkdir(miniaturas, { recursive: true });
await mkdir(fotos, { recursive: true });
const browser = await chromium.launch({
  executablePath:
    process.env.CHROMIUM_PATH ||
    'C:/Program Files/BraveSoftware/Brave-Browser/Application/brave.exe',
  headless: true,
});
try {
  const page = await browser.newPage({
    viewport: { width: 1240, height: 900 },
    deviceScaleFactor: 1,
    reducedMotion: 'reduce',
  });
  const linhas = [];
  for (const [i, id] of ids.entries()) {
    await page.goto(origem + '?capa=' + id + '&motion=off', {
      waitUntil: 'networkidle',
    });
    await page.evaluate(() => document.fonts.ready);
    const nome = await page.locator('#nome-produto').innerText();
    const fotosSecao = [];
    for (const [nomeSecao, seletor] of [
      ['abertura', '.entrada-conectada'],
      ['clientes', '#clientes'],
      ['solucoes', '#solucoes'],
    ]) {
      const el = page.locator(seletor);
      await el.evaluate((e) =>
        e.scrollIntoView({ block: 'center', behavior: 'instant' }),
      );
      await el
        .locator('img:visible')
        .evaluateAll((els) => Promise.all(els.map((im) => im.decode())));
      if (
        nomeSecao === 'solucoes' &&
        ['agenda', 'assinatura', 'loja', 'busca'].includes(id)
      )
        await el.locator('[data-demo-direcao]').waitFor();
      if (nomeSecao === 'solucoes' && id === 'busca') {
        await el
          .getByRole('button', { name: 'Consultar', exact: true })
          .click();
        await el.getByText('Ver fonte · p. 2').click();
      }
      if (nomeSecao === 'solucoes' && id === 'fluxo') {
        await el.getByRole('button', { name: 'Executar automação' }).click();
        await el.getByText('Financeiro · A fazer').waitFor();
      }
      const buf = await el.screenshot({ animations: 'disabled' });
      const arquivo = path.join(fotos, id + '-' + nomeSecao + '.jpg');
      await sharp(buf).jpeg({ quality: 88, mozjpeg: true }).toFile(arquivo);
      if (nomeSecao !== 'abertura')
        await sharp(buf)
          .resize({ width: 1060, withoutEnlargement: true })
          .webp({ quality: 85 })
          .toFile(path.join(miniaturas, id + '-' + nomeSecao + '.webp'));
      fotosSecao.push(arquivo);
    }
    linhas.push({ nome, fotosSecao, ordem: i + 1 });
  }
  // Usa as três capturas de cada página na mesma escala, com links completos na galeria navegável.
  const compara = await browser.newPage({
    viewport: { width: 2010, height: 900 },
    deviceScaleFactor: 1,
  });
  const img = async (arquivo) =>
    'data:image/jpeg;base64,' + (await readFile(arquivo)).toString('base64');
  const rows = await Promise.all(
    linhas.map(
      async ({ nome, fotosSecao, ordem }) =>
        '<section><h2><i>' +
        String(ordem).padStart(2, '0') +
        '</i>' +
        nome +
        '</h2><div class="linha">' +
        (
          await Promise.all(
            fotosSecao.map(
              async (p) =>
                '<figure><img src="' + (await img(p)) + '"></figure>',
            ),
          )
        ).join('') +
        '</div></section>',
    ),
  );
  await compara.setContent(
    '<!DOCTYPE html><html lang="pt-BR"><meta charset="utf-8"><style>*{box-sizing:border-box}body{margin:0;padding:32px 38px;background:#f5f3ed;color:#151a24;font-family:Arial,sans-serif}header{display:flex;justify-content:space-between;align-items:baseline;border-bottom:1px solid #c6c8c9;padding-bottom:18px}header strong{font-size:34px;letter-spacing:-1.6px}header span,i{color:#294fb9}h2{display:flex;gap:11px;align-items:baseline;font-size:21px;letter-spacing:-.5px;margin:18px 0 8px}i{font:600 15px Arial} .linha,.colunas{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}.colunas{padding-top:13px;font-size:17px;color:#415064}.linha{align-items:center}figure{margin:0}img{width:100%;height:auto;display:block;border:1px solid #cbd0d0;border-radius:4px}section+section{border-top:1px solid #ccc;margin-top:17px}</style><header><strong>Seis propostas para a WinfraBR</strong><span>Comparação das páginas em desktop</span></header><div class="colunas"><b>Abertura 3D</b><b>Clientes</b><b>Serviços</b></div>' +
      rows.join('') +
      '</html>',
  );
  await compara
    .locator('img')
    .evaluateAll((ns) => Promise.all(ns.map((n) => n.decode())));
  await compara.screenshot({
    path: path.join(fotos, 'comparativo.jpg'),
    type: 'jpeg',
    quality: 91,
    fullPage: true,
  });
  console.log('Seis aberturas e doze seções fotografadas.');
} finally {
  await browser.close();
}
