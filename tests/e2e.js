// Testes de ponta a ponta do editor. Uso: node tests/e2e.js   (precisa do pacote "playwright" e do Chromium)
const { chromium } = require('playwright');
const path = require('path');
const url = 'file://' + path.resolve(__dirname, '..', 'index.html');
let fails = 0;
const ok = (c, m) => { console.log((c ? '  ok  ' : ' FALHA ') + m); if (!c) fails++; };

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1400, height: 800 } });
  const page = await ctx.newPage();
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  const open = async () => { await page.goto(url); await page.waitForTimeout(700); };
  const nSlides = () => page.$$eval('.thumb:not(.add)', t => t.length);
  const canvasPt = async (fx, fy) => { const r = await page.$eval('#stage', c => { const b = c.getBoundingClientRect(); return { x:b.left, y:b.top, w:b.width, h:b.height }; }); return [r.x + r.w*fx, r.y + r.h*fy]; };
  const addText = async (txt, fx, fy) => {
    const [x, y] = await canvasPt(fx, fy); await page.mouse.click(x, y); await page.waitForTimeout(150);
    await page.keyboard.type(txt); await page.keyboard.press('Control+Enter'); await page.waitForTimeout(150);
  };
  const itemCount = () => page.evaluate(() => JSON.parse(localStorage.getItem('texto-na-foto-v2') || '{"projects":[{"slides":[]}]}').projects[0].slides.map(s => s.items.length));

  await open();
  console.log('Stories');
  await page.click('#newSlideBtn'); await page.click('#newSlideBtn');
  ok(await nSlides() === 3, 'cria 3 stories');
  await page.click('.thumb >> nth=1'); await page.keyboard.press('Delete'); await page.waitForTimeout(200);
  ok(await nSlides() === 2, 'Delete exclui o story selecionado');
  ok(await page.isVisible('#toast .tact'), 'aparece o botão Desfazer');
  await page.click('#toast .tact'); await page.waitForTimeout(300);
  ok(await nSlides() === 3, 'Desfazer devolve o story');

  console.log('Reordenar miniaturas');
  await page.click('.thumb >> nth=0'); await addText('PRIMEIRO', .5, .3);
  await page.dragAndDrop('.thumb >> nth=0', '.thumb >> nth=2');
  await page.waitForTimeout(300);
  await page.waitForTimeout(700);
  ok((await itemCount())[2] === 1, 'arrastar a miniatura muda a ordem');

  console.log('Textos');
  await page.click('.thumb >> nth=2');
  const base = (await itemCount())[2];
  await addText('Texto A', .5, .5); await addText('Texto B', .5, .75);
  let [x, y] = await canvasPt(.5, .5); await page.mouse.click(x, y); await page.waitForTimeout(200);
  ok(!await page.evaluate(() => document.querySelector('#editor').classList.contains('open')), 'primeiro clique só seleciona');
  ok(await page.isVisible('#selbar'), 'aparece a barra flutuante');
  await page.keyboard.press('ArrowRight'); await page.keyboard.press('Shift+ArrowDown');
  await page.keyboard.press('Delete'); await page.waitForTimeout(800);
  ok((await itemCount())[2] === base + 1, 'Delete apaga o texto selecionado');
  await page.click('#toast .tact'); await page.waitForTimeout(800);
  ok((await itemCount())[2] === base + 2, 'Desfazer devolve o texto');
  [x, y] = await canvasPt(.5, .5); await page.mouse.click(x, y);
  const [x2, y2] = await canvasPt(.5, .75); await page.keyboard.down('Shift'); await page.mouse.click(x2, y2); await page.keyboard.up('Shift');
  await page.waitForTimeout(200);
  ok((await page.textContent('#selbar')).includes('2 textos'), 'Shift+clique seleciona vários textos');
  await page.click('#sbDup'); await page.waitForTimeout(800);
  ok((await itemCount())[2] === base + 4, 'Duplicar copia os selecionados');
  await page.click('#sbDel'); await page.waitForTimeout(800);
  ok((await itemCount())[2] === base + 2, 'Apagar remove os selecionados');

  console.log('Exportação');
  await page.click('#saveAllBtn'); await page.waitForSelector('#exportModal.open');
  await page.waitForTimeout(400);
  ok(await page.$$eval('#exGrid figure', f => f.length) === 3, 'pré-visualização mostra 3 imagens');
  await page.click('#exGrid figure >> nth=0');
  ok((await page.textContent('#exGo')).includes('(2)'), 'desmarcar uma imagem atualiza o botão');
  await page.fill('#exName', 'meu-roteiro');
  const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#exGo')]);
  ok(dl.suggestedFilename() === 'meu-roteiro.zip', 'ZIP com o nome escolhido');

  console.log('Seleção múltipla de stories');
  await page.click('#pickBtn'); await page.waitForTimeout(200);
  const [b1, b2] = await page.evaluate(() => { const a = document.querySelector('#pickCount').getBoundingClientRect(), z = document.querySelector('#pickStyle').getBoundingClientRect(); return [a.right, z.left]; });
  ok(b2 - b1 < 400, 'ações ficam perto do contador');
  await page.click('#pickCancel');

  console.log('Salvamento automático com foto');
  const png = await page.evaluate(() => { const c = document.createElement('canvas'); c.width = 40; c.height = 70; const g = c.getContext('2d'); g.fillStyle = '#e33'; g.fillRect(0, 0, 40, 70); return c.toDataURL('image/png').split(',')[1]; });
  await page.setInputFiles('#fileOne', { name:'a.png', mimeType:'image/png', buffer:Buffer.from(png, 'base64') });
  await page.waitForTimeout(1500);
  await page.reload(); await page.waitForTimeout(1500);
  const hasImg = await page.evaluate(() => JSON.parse(localStorage.getItem('texto-na-foto-v2')).projects[0].slides.some(s => s.img));
  ok(hasImg, 'a foto continua referenciada depois de recarregar');
  ok((await nSlides()) === 3, 'os 3 stories voltam');
  await page.waitForTimeout(500);
  ok(await page.evaluate(() => { const b = document.querySelector('#removePhotoBtn'); return !!b && b.offsetParent !== null; }), 'a foto reaparece no story (vinda do IndexedDB)');

  console.log('Modelo Capa tech');
  await page.click('#scriptBtn'); await page.fill('#scriptTa', '[modelo: capa tech]\n\n# Card 1\n[imagem: teste]\nTítulo com *destaque*\n\nSubtítulo\n\n# Card 2\nSim.\n\nOutra *frase*.');
  await page.click('#scriptGo'); await page.waitForTimeout(900);
  const cv = await page.evaluate(() => JSON.parse(localStorage.getItem('texto-na-foto-v2')).projects[0].slides.map(s => [s.look, !!s.fade, s.items.length]));
  ok(JSON.stringify(cv) === JSON.stringify([['capa', true, 2], [undefined, false, 2]]) || (cv.length === 2 && cv[0][0] === 'capa' && cv[1][0] == null), 'card 1 vira capa e o card 2 vira página de texto');
  console.log('Painel de carrosséis');
  await page.click('#boardBtn'); await page.waitForSelector('#board', { state:'visible' });
  ok(await page.$$eval('.bd-row', r => r.length) === 1, 'painel mostra 1 carrossel');
  await page.click('#bdNew'); await page.click('#bdNew'); await page.waitForTimeout(300);
  ok(await page.$$eval('.bd-row', r => r.length) === 3, 'cria mais 2 carrosséis');
  await page.fill('.bd-row >> nth=1 >> .bd-name', 'Meu segundo');
  await page.click('.bd-row >> nth=1 >> [data-a=prompt]'); await page.waitForSelector('#scriptModal.open');
  await page.fill('#scriptTa', '# Story 1\nOlá segundo\n\n# Story 2\nFim'); await page.click('#scriptGo'); await page.waitForTimeout(600);
  ok((await page.textContent('.bd-row >> nth=1 >> .bd-count')).startsWith('2'), 'colar prompt cria os cards só no carrossel escolhido');
  ok((await page.textContent('.bd-row >> nth=2 >> .bd-count')).startsWith('1'), 'os outros carrosséis não mudam');
  await page.click('.bd-row >> nth=1 >> [data-a=clrtxt]'); await page.waitForTimeout(400);
  ok(await page.isVisible('#toast .tact'), 'apagar textos em lote tem Desfazer');
  await page.click('#toast .tact'); await page.waitForTimeout(500);
  await page.reload(); await page.waitForTimeout(1200);
  await page.click('#boardBtn'); await page.waitForTimeout(300);
  ok(await page.$$eval('.bd-row', r => r.length) === 3, 'os 3 carrosséis voltam depois de recarregar');
  ok(await page.inputValue('.bd-row >> nth=1 >> .bd-name') === 'Meu segundo', 'o nome do carrossel é guardado');
  await page.click('#bdExportAll'); await page.waitForSelector('#exportModal.open'); await page.waitForTimeout(600);
  const caps = await page.$$eval('#exGrid figcaption', f => f.map(x => x.textContent));
  ok(caps.some(c => c.startsWith('meu-segundo/')) && caps.length >= 5, 'exportar todos cria uma pasta por carrossel');
  await page.keyboard.press('Escape'); await page.click('.bd-row >> nth=1 >> .bd-card >> nth=0'); await page.waitForTimeout(400);
  ok(!await page.isVisible('#board'), 'clicar num card volta ao editor');
  ok(await page.evaluate(() => document.querySelector('#boardBtn small')?.textContent === '2/3'), 'o botão mostra qual carrossel está aberto');

  ok(errs.length === 0, 'sem erros de JavaScript' + (errs.length ? ': ' + errs[0] : ''));
  await browser.close();
  console.log(fails ? `\n${fails} falha(s)` : '\nTudo certo');
  process.exit(fails ? 1 : 0);
})();
