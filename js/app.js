(() => {
  // ================= configuração =================
  const FONTS = {
    classico: { label:'Clássico', family:'Inter, "Segoe UI", Arial, sans-serif', weight:800, upper:false, spacing:0,    lh:1.22 },
    leve:     { label:'Leve',     family:'Inter, "Segoe UI", Arial, sans-serif', weight:500, upper:false, spacing:0,    lh:1.3 },
    grotesca: { label:'Grotesca', family:'"Plus Jakarta Sans", Inter, "Segoe UI", Arial, sans-serif', weight:800, upper:false, spacing:-0.02, lh:1.14 },
    simples:  { label:'Simples',  family:'Inter, "Segoe UI", Arial, sans-serif', weight:400, upper:false, spacing:0,    lh:1.32 },
    serifa:   { label:'Serifa',   family:'"Source Serif 4", Georgia, "Times New Roman", serif', weight:400, upper:false, spacing:0, lh:1.3 },
    moderno:  { label:'Moderno',  family:'"Bebas Neue", Impact, sans-serif',     weight:400, upper:true,  spacing:0.04, lh:1.08 },
    neon:     { label:'Neon',     family:'Pacifico, "Brush Script MT", cursive', weight:400, upper:false, spacing:0,    lh:1.4, glow:true },
    maquina:  { label:'Máquina',  family:'"Special Elite", "Courier New", monospace', weight:400, upper:false, spacing:0, lh:1.28 },
    forte:    { label:'Forte',    family:'Anton, Impact, sans-serif',            weight:400, upper:true,  spacing:0.01, lh:1.12 },
    // sq = aperta as letras na horizontal (serifa condensada de capa de revista)
    titulo:   { label:'Título',   family:'"Playfair Display", Georgia, serif', weight:700, upper:false, spacing:-0.005, lh:1.02, sq:.8 },
    serifab:  { label:'Serifa negrito', family:'"Source Serif 4", Georgia, "Times New Roman", serif', weight:700, upper:false, spacing:0, lh:1.2 },
    italico:  { label:'Itálico',  family:'"Source Serif 4", Georgia, "Times New Roman", serif', weight:400, style:'italic', upper:false, spacing:0, lh:1.25 },
    assinatura:{ label:'Assinatura', family:'Courgette, "Brush Script MT", cursive', weight:400, upper:false, spacing:0, lh:1.3 },
    legenda:  { label:'Legenda',  family:'Arial, Helvetica, "Segoe UI", sans-serif', weight:400, upper:false, spacing:0, lh:1.24, outline:true },
    tech:     { label:'Tech',     family:'"Plus Jakarta Sans", Inter, "Segoe UI", Arial, sans-serif', weight:700, upper:false, spacing:-0.006, lh:1.16 },
    techleve: { label:'Tech leve', family:'"Plus Jakarta Sans", Inter, "Segoe UI", Arial, sans-serif', weight:500, upper:false, spacing:-0.004, lh:1.1 },
    leitura:  { label:'Leitura',  family:'Inter, "Segoe UI", Arial, sans-serif', weight:400, upper:false, spacing:0, lh:1.5 },
    negrito:  { label:'Negrito',  family:'Inter, "Segoe UI", Arial, sans-serif', weight:700, upper:false, spacing:-0.005, lh:1.3 },
    mono:     { label:'Máquina lisa', family:'"Courier Prime", "Courier New", monospace', weight:400, upper:false, spacing:0, lh:1.24 },
    jakarta:  { label:'Jakarta',  family:'"Plus Jakarta Sans", Inter, "Segoe UI", Arial, sans-serif', weight:500, upper:false, spacing:-0.005, lh:1.36 },
  };
  const fontStr = (f, fs, w) => `${f.style || 'normal'} ${w || f.weight} ${fs}px ${f.family}`;
  const boldW = f => Math.min(900, Math.max(700, f.weight + 300));   // peso do trecho em negrito
  const COLORS = ['#ffffff','#000000','#ff3b30','#ff9500','#ffcc00','#34c759','#00c7be','#0a84ff','#5856d6','#af52de','#ff2d55','#a2845e'];
  const GRADS = [['#f9a33a','#ee2a7b'],['#ee2a7b','#8a3ab9'],['#ffcc00','#ff3b30'],['#00c7be','#0a84ff'],['#34c759','#00c7be'],['#ff2d55','#5856d6'],['#ffffff','#a0a0ff'],['#d4af37','#fff4e0']];
  const BG_COLORS = ['#000000','#ffffff','#1c1c1e','#0b2a4a','#3a0ca3','#ff2d55','#ff9500','#1f6f43','#f2e8dc'];
  const NAMED = { branco:'#ffffff', branca:'#ffffff', white:'#ffffff', preto:'#000000', preta:'#000000', black:'#000000',
    vermelho:'#ff3b30', vermelha:'#ff3b30', red:'#ff3b30', laranja:'#ff9500', orange:'#ff9500', amarelo:'#ffcc00', amarela:'#ffcc00', yellow:'#ffcc00',
    verde:'#34c759', green:'#34c759', 'verde escuro':'#1f6f43', ciano:'#00c7be', turquesa:'#00c7be', 'verde agua':'#00c7be', cyan:'#00c7be',
    azul:'#0a84ff', blue:'#0a84ff', 'azul claro':'#5ac8fa', 'azul escuro':'#0b2a4a', 'azul marinho':'#0b2a4a', marinho:'#0b2a4a',
    roxo:'#af52de', roxa:'#af52de', purple:'#af52de', lilas:'#c39bf0', violeta:'#5856d6', rosa:'#ff2d55', pink:'#ff2d55', 'rosa claro':'#ff9ec4',
    magenta:'#e6007e', marrom:'#a2845e', brown:'#a2845e', cinza:'#8e8e93', gray:'#8e8e93', grey:'#8e8e93', 'cinza escuro':'#1c1c1e',
    dourado:'#d4af37', ouro:'#d4af37', gold:'#d4af37', prata:'#c0c0c0', bege:'#e8d5b7', creme:'#fff4e0', vinho:'#7b1e3a', grafite:'#2c2c2e' };
  const FORMATS = { story:[1080,1920], feed:[1080,1350], retrato:[1080,1440], square:[1080,1080] };
  const MAXW = 0.86, MAX_EXPORT = 4096, STORE = 'texto-na-foto-v2', STORE_TPL = 'texto-na-foto-tpl';

  // Estilos automáticos: "title" = primeiro texto curto do story, "body" = demais
  const TEMPLATES = {
    classico:   { name:'Clássico', hint:'texto centralizado, título forte e texto de apoio', place:'center', gap:.03,
                  title:{ font:'classico', color:'#ffffff', size:'title' }, body:{ font:'leve', color:'#ffffff', size:'body' } },
    editorial:  { name:'Editorial (caixas)', hint:'parágrafos de 2 a 4 frases em caixas pretas alinhadas à esquerda, tom reflexivo', place:'center', gap:.016, long:true,
                  title:{ font:'serifa', color:'#000000', bg:1, shape:'faixa', align:'left', size:.042 }, body:{ font:'serifa', color:'#000000', bg:1, shape:'faixa', align:'left', size:.042 } },
    editorial2: { name:'Editorial 2 (caixas brancas)', hint:'parágrafos de 2 a 4 frases em caixas brancas com letra preta, alinhadas à esquerda, tom reflexivo', place:'center', gap:.016, long:true,
                  alias:['editorialbranco','editorialclaro','caixasbrancas','editorialbranca'],
                  title:{ font:'serifa', color:'#ffffff', bg:1, shape:'faixa', align:'left', size:.042 }, body:{ font:'serifa', color:'#ffffff', bg:1, shape:'faixa', align:'left', size:.042 } },
    minimalista:{ name:'Minimalista', hint:'frases curtas e diretas, texto limpo alinhado à esquerda, sem caixas', place:'top', gap:.045,
                  title:{ font:'serifa', color:'#ffffff', align:'left', size:.056 }, body:{ font:'serifa', color:'#ffffff', align:'left', size:.052 } },
    impacto:    { name:'Impacto', hint:'título curto e chamativo em letras grandes + frase de apoio', place:'center', gap:.03,
                  title:{ font:'forte', color:'#ffcc00', size:'big' }, body:{ font:'classico', color:'#ffffff', bg:2, size:'body' } },
    caixinhas:  { name:'Caixinhas', hint:'frases curtas no estilo Stories, com caixa branca atrás de cada linha', place:'center', gap:.03,
                  title:{ font:'classico', color:'#ffffff', bg:1, size:'title' }, body:{ font:'classico', color:'#ffffff', bg:1, size:'body' } },
    maquina:    { name:'Máquina de escrever', hint:'tom de diário/bastidores, frases curtas', place:'center', gap:.03,
                  title:{ font:'maquina', color:'#ffffff', bg:1, align:'left', size:'title' }, body:{ font:'maquina', color:'#ffffff', bg:1, align:'left', size:'body' } },
    neon:       { name:'Neon', hint:'frase curta de efeito + texto de apoio', place:'center', gap:.035,
                  title:{ font:'neon', color:'#ff2d55', color2:'#af52de', size:'title' }, body:{ font:'leve', color:'#ffffff', size:'body' } },
    degrade:    { name:'Degradê', hint:'título em degradê + texto de apoio em caixa translúcida', place:'center', gap:.03,
                  title:{ font:'moderno', color:'#f9a33a', color2:'#ee2a7b', size:'big' }, body:{ font:'leve', color:'#ffffff', bg:2, size:'body' } },
    destaque:   { name:'Destaque (frase + @)', sign:true, accent:'#e8141b', place:'center', gap:.03,
                  hint:'uma frase forte e curta por card (até ~110 caracteres), com o trecho mais importante entre *asteriscos* para ficar colorido',
                  alias:['frase','realce','frasecom'],
                  title:{ font:'grotesca', color:'#0f0f0f', align:'left', size:'frase' }, body:{ font:'grotesca', color:'#0f0f0f', align:'left', size:'frase' } },
    post:       { name:'Post (cartão com perfil)', card:true, place:'center', gap:.02,
                  hint:'post no estilo tweet para o feed: o card 1 é uma pergunta ou frase forte com uma imagem chamativa; os outros cards trazem o texto em parágrafos curtos (1 a 3 frases cada), tom de conversa',
                  alias:['tweet','twitter','cartao','perfil'],
                  title:{ font:'simples', color:'#0f1419', align:'left', size:.042 }, body:{ font:'simples', color:'#0f1419', align:'left', size:.042 } },
    revista:    { name:'Revista (capa creme)', card:true, look:'revista', accent:'#b8892f', place:'center', gap:.02,
                  hint:'carrossel em estilo de revista: capa com título grande, "Por fulano." e uma foto; os outros cards trazem tópicos com subtítulo em negrito e uma explicação curta, fechando com a assinatura',
                  alias:['revista','capacreme','creme','sintese','ensaio'],
                  title:{ font:'titulo', color:'#1c1712', size:.09 }, body:{ font:'serifa', color:'#1c1712', align:'left', size:.0285 } },
    trio:       { name:'Três fotos (3:4)', trio:true, np:3, fade:true, place:'bottom', gap:.02, boldMarks:true,
                  hint:'post 3:4 com três fotos empilhadas e uma frase curta embaixo de cada foto, com o trecho mais forte entre *asteriscos* (fica em negrito)',
                  alias:['tresfotos','3fotos','trio','triptico','tresimagens'],
                  title:{ font:'jakarta', color:'#ffffff', size:.033 }, body:{ font:'jakarta', color:'#ffffff', size:.033 } },
    duo:        { name:'Duas fotos com legenda (3:4)', trio:true, np:2, fade:false, place:'bottom', gap:.02, boldMarks:true,
                  hint:'post 3:4 com duas fotos empilhadas e uma legenda embaixo de cada uma, como a fala de um vídeo dividida em duas partes',
                  alias:['duasfotos','2fotos','duo','legenda','podcast','corte'],
                  title:{ font:'legenda', color:'#ffffff', size:.04 }, body:{ font:'legenda', color:'#ffffff', size:.04 } },
    capa:       { name:'Capa tech (destaque roxo)', cover:true, accent:'#9b6bff', place:'center', gap:.022, long:true,
                  hint:'carrossel em fundo preto: o card 1 é a capa (foto escurecida embaixo, título grande e subtítulo à esquerda, com degradê de branco para roxo) e os outros trazem parágrafos curtos, também com degradê de branco para roxo',
                  alias:['capatech','roxo','destaqueroxo','capaetexto','tech','capaeparagrafos'],
                  title:{ font:'tech', color:'#ffffff', align:'left', size:.064 }, body:{ font:'techleve', color:'#ffffff', align:'left', size:.036 } },
    pergunta:   { name:'Caixa de perguntas', q:true, accent:'#ff3040',
                  hint:'resposta a uma pergunta da caixinha: o 1º texto de cada story é a pergunta do seguidor (vai no adesivo "Faça qualquer pergunta"); os outros textos são a resposta, em blocos curtos dentro de caixas',
                  alias:['caixadepergunta','caixinha','perguntas','pergunta','perguntaeresposta','qa','duvidas'],
                  title:{ font:'leve', color:'#34373d', size:.036 }, body:{ font:'mono', color:'#000000', bg:1, shape:'bloco', size:.046 } },
    caixinha2:  { name:'Caixinha + texto corrido', q:true, accent:'#ffc83d', accent2:'#ff3b5c', qh:'Consultoria grátis.', qTop:.1, pgap:1,
                  hint:'resposta longa a uma pergunta da caixinha: o 1º texto de cada story é a pergunta do seguidor (vai no adesivo); depois vêm parágrafos de texto corrido, alinhados à esquerda, com trechos importantes entre *asteriscos* (ficam amarelos) e ==sinais de igual== (ficam vermelhos), e tópicos numerados quando fizer sentido',
                  alias:['icaro','icarodecarvalho','textocorrido','consultoria','caixinhatexto','respostalonga','caixinhacomtexto'],
                  title:{ font:'leve', color:'#ee1b6c', size:.031 }, body:{ font:'negrito', color:'#ffffff', align:'left', size:.031 } },
    // adesivo largo, texto comum e só os destaques em negrito colorido
    caixinhaclassica: { name:'Caixinha + texto corrido 2', q:true, accent:'#ffc83d', accent2:'#ff3b5c', qh:'Consultoria grátis.', qTop:.1, pgap:.75, markBold:true, qw:.9,
                  hint:'resposta a uma pergunta da caixinha, em parágrafos curtos: o 1º texto de cada story é a pergunta do seguidor (vai no adesivo, cujo título é o tema, ex.: [pergunta: Dúvidas sobre alimentação.]); depois vêm parágrafos de 1 a 2 frases em letra comum, alternando com frases inteiras de destaque em negrito: ==entre sinais de igual== fica vermelho (a frase de impacto) e *entre asteriscos* fica amarelo (a conclusão)',
                  alias:['textocorrido2','corrido2','icaro2','caixinhatexto2','textoclassico','corridoclassico'],
                  title:{ font:'negrito', color:'#ee1b6c', size:.031 }, body:{ font:'leitura', color:'#ffffff', align:'left', size:.03 } },
    manchete:   { name:'Manchete', hint:'estilo notícia: manchete curta + explicação', place:'bottom', gap:.02,
                  title:{ font:'forte', color:'#ffffff', bg:1, shape:'faixa', align:'left', size:.062 }, body:{ font:'serifa', color:'#ffffff', align:'left', size:.046 } },
  };

  const isFeedTpl = k => !!(TEMPLATES[k]?.card || TEMPLATES[k]?.sign || TEMPLATES[k]?.trio || TEMPLATES[k]?.cover);   // modelos pensados para o feed
  const tplFormat = k => TEMPLATES[k]?.trio ? 'retrato' : isFeedTpl(k) ? 'feed' : 'story';

  // ================= estado =================
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const canvas = $('#stage'), ctx = canvas.getContext('2d');
  const pv = $('#pv'), pctx = pv.getContext('2d');
  const ta = $('#ta'), editorEl = $('#editor'), trash = $('#trash'), strip = $('#strip');
  const coarse = matchMedia('(pointer:coarse)').matches;
  // ajustes da foto: zoom, posição, giro (graus), espelho, enquadramento, brilho/contraste/saturação, escurecer
  const defPh = () => ({ s:1, x:0, y:0, rot:0, fx:1, fy:1, fit:null, b:1, c:1, sat:1, dark:0 });
  const newSlide = (bg = '#000000') => ({ img:null, bg, items:[], note:'', ph:defPh(), blurBg:true, blur:null, blurKey:'' });
  const baseItem = () => ({ text:'', x:.5, y:.5, size:.075, rot:0, font:'classico', color:'#ffffff', color2:null, gdir:'h', bg:0, shape:'linhas', align:'center' });
  let slides = [newSlide()], cur = 0, format = 'story';
  let logo = null, logoDrag = false;   // logo do carrossel ativo: { img, x, y, size (fração da largura), opacity }
  let selected = null, editing = null, guide = null, editSlot = 0;
  let lastStyle = { font:'classico', color:'#ffffff', color2:null, gdir:'h', bg:0, shape:'linhas', align:'center' };
  let W = 1080, H = 1920, cssScale = 1;
  let pickMode = false, lastPickIdx = null; const picked = new Set();
  const S = () => slides[cur];
  // modelo "Post": perfil (vale para todos os cards), texto sem sombra, item sendo arrastado
  const profile = { name:'', handle:'', verified:false, avatar:null, avatarUrl:'' };
  let flatText = false, cardDrag = null, cardThemeDark = false;

  // ================= utilidades =================
  const clamp = (v,a,b) => Math.max(a, Math.min(b, v));
  const norm = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const hexToRgb = h => { const n = parseInt(h.slice(1),16); return [(n>>16)&255,(n>>8)&255,n&255]; };
  const lum = ([r,g,b]) => (0.299*r + 0.587*g + 0.114*b) / 255;
  const mix = (a,b,t) => `rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*t)).join(',')})`;
  const pad = n => String(n).padStart(2, '0');
  const iw = im => im.naturalWidth || im.videoWidth || im.width, ih = im => im.naturalHeight || im.videoHeight || im.height;
  let toastT;
  function toast(msg, ms = 2600){ const t = $('#toast'); t.textContent = msg; t.classList.remove('act'); t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), ms); }
  // aviso com botão (ex.: "Desfazer") — o botão fica clicável por alguns segundos
  function toastAct(msg, label, fn, ms = 7000){
    const t = $('#toast'); t.textContent = msg + ' '; t.classList.add('show', 'act');
    const b = document.createElement('button'); b.className = 'tact'; b.textContent = label;
    b.onclick = () => { t.classList.remove('show', 'act'); clearTimeout(toastT); fn(); };
    t.appendChild(b); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show', 'act'), ms);
  }
  function rr(c,x,y,w,h,r){ r = Math.min(r,w/2,h/2); c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r); c.arcTo(x+w,y+h,x,y+h,r); c.arcTo(x,y+h,x,y,r); c.arcTo(x,y,x+w,y,r); c.closePath(); }

  // ----- cores por trecho: it.spans = [{ s, e, c }] (posições no texto, fim exclusivo) -----
  function segments(line, start, spans){
    const out = []; let i = 0;
    while (i < line.length){
      const p = start + i, sp = spans.find(z => z.s <= p && p < z.e);
      let j = i + 1;
      while (j < line.length && spans.find(z => z.s <= start + j && start + j < z.e) === sp) j++;
      out.push({ t: line.slice(i, j), c: sp ? sp.c || null : null, b: !!sp?.b }); i = j;
    }
    return out;
  }
  // muda o estilo das letras [s, e): fn recebe { c, b } (cor e negrito) e devolve o novo
  function editSpans(it, s, e, fn){
    const n = it.text.length, arr = Array.from({ length:n }, () => ({ c:null, b:false }));
    for (const z of it.spans || []) for (let i = Math.max(0, z.s); i < Math.min(n, z.e); i++) arr[i] = { c:z.c || null, b:!!z.b };
    for (let i = Math.max(0, s); i < Math.min(n, e); i++) arr[i] = fn(arr[i]);
    const out = [];
    arr.forEach((a, i) => {
      if (!a.c && !a.b) return;
      const l = out[out.length - 1];
      if (l && l.e === i && l.c === a.c && l.b === a.b) l.e++; else out.push({ s:i, e:i + 1, c:a.c, b:a.b });
    });
    it.spans = out.map(z => z.b ? z : { s:z.s, e:z.e, c:z.c });
  }
  // pinta [s, e) com a cor c (c = null tira a cor do trecho; o negrito fica)
  const paintSpan = (it, s, e, c) => editSpans(it, s, e, a => ({ c, b:a.b }));
  const boldSpan = (it, s, e, on) => editSpans(it, s, e, a => ({ c:a.c, b:on }));
  // o texto mudou de "a" para "b": empurra os trechos coloridos junto (texto digitado dentro de um trecho ganha a cor dele)
  function shiftSpans(it, a, b){
    if (!it.spans?.length || a === b) return;
    let p = 0; const max = Math.min(a.length, b.length);
    while (p < max && a[p] === b[p]) p++;
    let q = 0; while (q < max - p && a[a.length - 1 - q] === b[b.length - 1 - q]) q++;
    const oldEnd = a.length - q, newEnd = b.length - q, d = b.length - a.length;
    const mapS = x => x < p ? x : x >= oldEnd ? x + d : p;
    const mapE = x => x <= p ? x : x >= oldEnd ? x + d : newEnd;
    it.spans = it.spans.map(z => ({ ...z, s: mapS(z.s), e: mapE(z.e) })).filter(z => z.e > z.s);
  }

  function dimsOf(sl){
    if (format !== 'original') return FORMATS[format];
    if (!sl.img) return [1080, 1920];
    let w = iw(sl.img), h = ih(sl.img); const m = Math.max(w, h);
    if (m > MAX_EXPORT){ const k = MAX_EXPORT/m; w = Math.round(w*k); h = Math.round(h*k); }
    return [w, h];
  }
  function withDims(sl, fn){ const sw = W, sh = H; [W, H] = dimsOf(sl); try { return fn(); } finally { W = sw; H = sh; } }

  // ================= desenho dos textos =================
  function palette(it){
    const cols = it.color2 ? [it.color, it.color2] : [it.color];
    const l = cols.map(c => lum(hexToRgb(c))).reduce((a,b) => a+b) / cols.length;
    if (it.bg === 1) return { fill:[l > 0.6 ? '#000000' : '#ffffff'], bgc:cols };
    if (it.bg === 2) return { fill:cols, bgc:[l < 0.35 ? 'rgba(255,255,255,.75)' : 'rgba(0,0,0,.5)'] };
    if (FONTS[it.font].glow) return { fill:cols.map(c => mix(hexToRgb(c),[255,255,255],.55)), bgc:null };
    return { fill:cols, bgc:null };
  }
  function paint(c, it, L, cols){
    if (cols.length < 2) return cols[0];
    const g = it.gdir === 'v'
      ? c.createLinearGradient(0, -L.boxH/2 - L.padY, 0, L.boxH/2 + L.padY)
      : c.createLinearGradient(-L.colW/2 - L.padX, 0, L.colW/2 + L.padX, 0);
    g.addColorStop(0, cols[0]); g.addColorStop(1, cols[1]);
    return g;
  }
  function layout(c, it){
    const f = FONTS[it.font] || FONTS.classico, fs = it.size * W;
    c.font = fontStr(f, fs);
    if ('letterSpacing' in c) c.letterSpacing = (f.spacing * fs) + 'px';
    // largura de um pedaço do texto (que começa na posição "start"): trechos em negrito são medidos com a letra mais grossa
    const sq = f.sq || 1, bsp = it.spans?.some(z => z.b) ? it.spans : null, bw = boldW(f);
    const mw = (t, start) => {
      if (!bsp) return c.measureText(t).width * sq;
      let w = 0;
      for (const seg of segments(t, start, bsp)){ c.font = fontStr(f, fs, seg.b ? bw : 0); w += c.measureText(seg.t).width; }
      c.font = fontStr(f, fs); return w * sq;
    };
    // adesivo de pergunta: cartão branco com faixa de título; tudo proporcional ao tamanho da letra (a pinça aumenta o adesivo inteiro)
    const qW = it.q ? (it.qw ? W * it.qw : Math.min(fs * 22.8, W * .96)) : 0, qPad = fs * 1.15;
    const maxW = it.q ? qW - 2*qPad : W * (it.mw || MAXW), lines = [], starts = [];   // starts = posição de cada linha no texto (para as cores por trecho)
    const text = f.upper ? it.text.toUpperCase() : it.text;
    let pos = 0; const ends = [];                     // ends = linha é a última do parágrafo (no justificado ela não estica)
    for (const para of text.split('\n')){
      let cur = null, ls = pos, wpos = pos;
      for (const w of para.split(' ')){
        const test = cur === null ? w : cur + ' ' + w;
        if (cur !== null && cur !== '' && mw(test, ls) > maxW){ lines.push(cur); starts.push(ls); ends.push(false); cur = w; ls = wpos; }
        else cur = test;
        wpos += w.length + 1;
      }
      lines.push(cur ?? ''); starts.push(ls); ends.push(true);
      pos += para.length + 1;
    }
    const widths = lines.map((l, i) => mw(l, starts[i]));
    const m = c.measureText('Hg');
    const asc = m.fontBoundingBoxAscent ?? fs*0.8, desc = m.fontBoundingBoxDescent ?? fs*0.2;
    const lh = fs * f.lh, boxW = Math.max(0, ...widths);
    const block = it.bg && it.shape && it.shape !== 'linhas';
    // texto à esquerda/direita/justificado (ou faixa) usa a coluna inteira: margens alinhadas entre os blocos, como no Instagram
    const just = it.align === 'justify';
    const wide = it.shape === 'faixa' || it.align === 'left' || it.align === 'right' || just;
    const colW = wide ? Math.max(boxW, maxW) : boxW;
    // justificado: as linhas (menos a última de cada parágrafo) ocupam a coluna toda
    const jus = lines.map((l, i) => just && !ends[i] && l.trim().includes(' '));
    jus.forEach((j, i) => { if (j) widths[i] = colW; });
    const base = (lh - (asc+desc))/2 + asc;
    if (it.q){
      // título da faixa: quebra em até 3 linhas centralizadas (ex.: "Curiosidades. Dúvidas. Questões. Perguntas.")
      const hfs = fs * .72, hlh = hfs * 1.3, hl = [];
      const ls0 = c.letterSpacing; if ('letterSpacing' in c) c.letterSpacing = '0px';
      c.font = `600 ${hfs}px ${POST_FONT}`;
      let hc = '';
      for (const w of (it.qh || Q_HEAD).split(/\s+/).filter(Boolean)){
        const t = hc ? hc + ' ' + w : w;
        if (hc && c.measureText(t).width > qW - 2*qPad) { hl.push(hc); hc = w; } else hc = t;
      }
      hl.push(hc); if (hl.length > 3) hl.splice(2, hl.length - 2, hl.slice(2).join(' '));
      c.font = fontStr(f, fs); if ('letterSpacing' in c) c.letterSpacing = ls0;
      const Q = { w:qW, hdr:fs * 1.6 + hl.length * hlh, padT:fs * .95, padB:fs * 1.15, r:fs * .8, hfs, hlh, hl };
      Q.h = Q.hdr + Q.padT + lines.length * lh + Q.padB;
      return { lines, starts, ends, jus, widths, fs, lh, boxW, colW:maxW, boxH:Q.h, mw, sq, bw, padX:qPad, padY:0, base, q:Q };
    }
    return { lines, starts, ends, jus, widths, fs, lh, boxW, colW, boxH: lines.length * lh, mw, sq, bw,
             padX: fs * (block ? .55 : .35), padY: fs * (block ? .42 : .12), base };
  }
  // s = pixels reais por unidade lógica (sombras não seguem a transformação do canvas)
  function drawItem(c, it, px, py, rot, s){
    const f = FONTS[it.font] || FONTS.classico, L = layout(c, it), P = palette(it);
    const Q = L.q;
    const xFor = w => Q ? -w/2 : it.align === 'left' || it.align === 'justify' ? -L.colW/2 : it.align === 'right' ? L.colW/2 - w : -w/2;
    const top = Q ? -Q.h/2 + Q.hdr + Q.padT : -L.boxH/2;
    c.save(); c.translate(px, py); c.rotate(rot);
    if (Q) drawQCard(c, it, L, f, s);
    else if (P.bgc && L.lines.some(l => l.trim())){
      c.beginPath();
      if (!it.shape || it.shape === 'linhas'){
        L.lines.forEach((ln,i) => { if (!ln.trim()) return; const w = L.widths[i];
          rr(c, xFor(w) - L.padX, top + i*L.lh - L.padY, w + 2*L.padX, L.lh + 2*L.padY, L.fs*0.28); });
      } else c.rect(-L.colW/2 - L.padX, top - L.padY, L.colW + 2*L.padX, L.boxH + 2*L.padY);
      c.fillStyle = paint(c, it, L, P.bgc); c.fill();
    }
    c.fillStyle = Q ? qTextColor(it) : paint(c, it, L, P.fill); c.textAlign = 'left'; c.textBaseline = 'alphabetic';
    const shade = !Q && !P.bgc && !flatText;   // no cartão "Post" o texto é chapado, sem sombra
    const passes = Q ? [['transparent',0]] : f.glow ? [[it.color,.55],[it.color2 || it.color,.18]]
      : f.outline && !P.bgc ? [['rgba(0,0,0,.85)',.3],['rgba(0,0,0,.65)',.07]]   // legenda de vídeo: contorno escuro
      : (shade ? [['rgba(0,0,0,.38)',.12]] : [['transparent',0]]);
    const base = c.fillStyle, spans = it.spans?.length ? it.spans : null;
    // escreve um pedaço de texto; com cores por trecho, em partes, cada uma com a sua cor
    const sq = L.sq, put = (t, x, y) => { if (sq === 1) c.fillText(t, x, y); else { c.save(); c.scale(sq, 1); c.fillText(t, x / sq, y); c.restore(); } };
    const run = (t, start, x, y) => {
      if (!spans){ put(t, x, y); return; }
      for (const seg of segments(t, start, spans)){
        if (seg.b) c.font = fontStr(f, L.fs, L.bw);
        c.fillStyle = seg.c || base; put(seg.t, x, y);
        x += c.measureText(seg.t).width * sq;
        if (seg.b) c.font = fontStr(f, L.fs);
      }
      c.fillStyle = base;
    };
    for (const [sc, b] of passes){
      c.shadowColor = sc; c.shadowBlur = b * L.fs * s;
      c.shadowOffsetY = (!f.glow && shade) ? L.fs * 0.03 * s : 0;
      L.lines.forEach((ln,i) => {
        const x0 = xFor(L.widths[i]), y0 = top + i*L.lh + L.base;
        if (!L.jus[i]){ run(ln, L.starts[i], x0, y0); return; }
        // justificado: distribui a sobra da linha entre os espaços
        const words = ln.split(' '); let q = L.starts[i]; const ws = words.map(w => { const v = L.mw(w, q); q += w.length + 1; return v; });
        const gap = (L.colW - ws.reduce((a, b) => a + b, 0)) / Math.max(1, words.length - 1);
        let x = x0, p = L.starts[i];
        words.forEach((w, k) => { if (w) run(w, p, x, y0); x += ws[k] + gap; p += w.length + 1; });
      });
    }
    c.restore();
  }
  // adesivo "Faça qualquer pergunta": cartão branco, faixa colorida em cima (cor do texto = cor da faixa) e o título nela
  const Q_TEXT = '#262626', Q_HEAD = 'Faça qualquer pergunta', Q_BG = '#3a3a3c';
  const Q_BGS = [Q_BG, '#161616'], Q_HEADS = [Q_HEAD, 'Consultoria grátis.'];
  // faixa colorida (rosa, vermelha...): a pergunta sai na mesma cor; faixa cinza/preta/clara: texto escuro
  const qTextColor = it => { const [r, g, b] = hexToRgb(it.color); return Math.max(r, g, b) - Math.min(r, g, b) > 70 && lum([r, g, b]) < .75 ? it.color : Q_TEXT; };
  function drawQCard(c, it, L, f, s){
    const Q = L.q, x0 = -Q.w/2, y0 = -Q.h/2;
    c.save();
    c.shadowColor = 'rgba(0,0,0,.22)'; c.shadowBlur = L.fs * .7 * s; c.shadowOffsetY = L.fs * .12 * s;
    c.fillStyle = '#ffffff'; c.beginPath(); rr(c, x0, y0, Q.w, Q.h, Q.r); c.fill();
    c.shadowColor = 'transparent';
    c.beginPath(); rr(c, x0, y0, Q.w, Q.h, Q.r); c.clip();
    c.fillStyle = it.color; c.fillRect(x0, y0, Q.w, Q.hdr);
    c.restore();
    c.save();
    if ('letterSpacing' in c) c.letterSpacing = '0px';
    c.font = `600 ${Q.hfs}px ${POST_FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = lum(hexToRgb(it.color)) > .6 ? Q_TEXT : '#ffffff';
    const hy = y0 + Q.hdr/2 - (Q.hl.length - 1) * Q.hlh / 2;
    Q.hl.forEach((t, i) => c.fillText(t, 0, hy + i * Q.hlh, Q.w - 2*L.padX));
    c.restore();
    c.font = fontStr(f, L.fs);
    if ('letterSpacing' in c) c.letterSpacing = (f.spacing * L.fs) + 'px';
  }
  function drawSelection(c, it, s){
    const L = layout(c, it), w = L.colW + 2*L.padX, h = L.boxH + 2*L.padY;
    c.save(); c.translate(it.x*W, it.y*H); c.rotate(it.rot);
    c.lineWidth = 3/s; c.strokeStyle = 'rgba(0,0,0,.35)'; c.strokeRect(-w/2, -h/2, w, h);
    c.setLineDash([7/s, 5/s]); c.lineWidth = 1.5/s; c.strokeStyle = '#fff'; c.strokeRect(-w/2, -h/2, w, h);
    c.restore();
  }

  // ================= fundo / foto =================
  function drawCover(c, im, x, y, w, h){
    const k = Math.max(w/iw(im), h/ih(im)), dw = iw(im)*k, dh = ih(im)*k;
    c.drawImage(im, x + (w-dw)/2, y + (h-dh)/2, dw, dh);
  }
  const fitOf = sl => sl.ph.fit || (format === 'story' || format === 'original' ? 'contain' : 'cover');
  function photoRect(sl){
    const ph = { ...defPh(), ...sl.ph }, w0 = iw(sl.img), h0 = ih(sl.img), a = ph.rot * Math.PI/180;
    const cs = Math.abs(Math.cos(a)), sn = Math.abs(Math.sin(a));
    const bw = w0*cs + h0*sn, bh = w0*sn + h0*cs;          // caixa da foto já girada
    // "Inteira": a foto girada cabe toda na tela. "Preencher": a tela fica toda coberta pela foto, mesmo girada (sem cantos vazios).
    const k = (fitOf(sl) === 'contain' ? Math.min(W/bw, H/bh)
                                       : Math.max((W*cs + H*sn)/w0, (W*sn + H*cs)/h0)) * ph.s;
    return { cx: W/2 + ph.x*W, cy: H/2 + ph.y*H, dw: w0*k, dh: h0*k, bbw: bw*k, bbh: bh*k, ph };
  }
  function drawPhoto(c, sl){
    const R = photoRect(sl), ph = R.ph;
    c.save();
    c.translate(R.cx, R.cy); c.rotate(ph.rot * Math.PI/180); c.scale(ph.fx, ph.fy);
    if ((ph.b !== 1 || ph.c !== 1 || ph.sat !== 1) && 'filter' in c) c.filter = `brightness(${ph.b}) contrast(${ph.c}) saturate(${ph.sat})`;
    c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    c.drawImage(sl.img, -R.dw/2, -R.dh/2, R.dw, R.dh);
    c.restore();
    if (ph.dark > 0){ c.fillStyle = `rgba(0,0,0,${ph.dark})`; c.fillRect(0, 0, W, H); }
  }
  function drawBase(c, sl){
    c.fillStyle = sl.bg; c.fillRect(0, 0, W, H);
    if (!sl.img) return;
    if (format !== 'original' && sl.blurBg && fitOf(sl) === 'contain'){
      const key = W + 'x' + H;
      if (!sl.blur || sl.blurKey !== key){
        const bw = 108, bh = Math.round(108*H/W);
        sl.blur = document.createElement('canvas'); sl.blur.width = bw; sl.blur.height = bh; sl.blurKey = key;
        const b = sl.blur.getContext('2d');
        if ('filter' in b){ b.filter = 'blur(7px)'; drawCover(b, sl.img, -16, -16, bw+32, bh+32); }
        else { const t = document.createElement('canvas'); t.width = 14; t.height = Math.round(14*H/W); drawCover(t.getContext('2d'), sl.img, 0, 0, t.width, t.height); b.drawImage(t, 0, 0, bw, bh); }
      }
      c.imageSmoothingEnabled = true; c.drawImage(sl.blur, 0, 0, W, H);
      c.fillStyle = 'rgba(0,0,0,.22)'; c.fillRect(0, 0, W, H);
    }
    drawPhoto(c, sl);
    if (sl.fade && !sl.card && sl.look !== 'trio'){   // capa: escurece a parte de baixo da foto para o título aparecer
      const g = c.createLinearGradient(0, H*.38, 0, H);
      g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.6, 'rgba(0,0,0,.72)'); g.addColorStop(1, 'rgba(0,0,0,.94)');
      c.fillStyle = g; c.fillRect(0, H*.38, W, H*.62);
    }
  }
  // ================= modelo "Post" (cartão com foto de perfil, nome e @) =================
  const POST_THEMES = { light:{ bg:'#ffffff', text:'#0f1419', sub:'#536471', line:'#cfd9de', ph:'#eff3f4' },
                        dark:{ bg:'#000000', text:'#e7e9ea', sub:'#71767b', line:'#2f3336', ph:'#16181c' } };
  const POST_TEXT = [POST_THEMES.light.text, POST_THEMES.dark.text];
  const postTheme = sl => POST_THEMES[lum(hexToRgb(sl.bg)) < .5 ? 'dark' : 'light'];
  const inRect = (p, r) => r && p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h;
  const POST_FONT = 'Inter, "Segoe UI", Arial, sans-serif';
  // calcula onde fica cada coisa no cartão (e já posiciona os textos, um parágrafo embaixo do outro)
  function cardLayout(c, sl, display){
    if (sl.look === 'revista') return revLayout(c, sl, display);
    const m = W * (1 - MAXW) / 2, cw = W - 2*m, A = W * .105, hdrGap = W * .05;
    const hs = sl.items.map(it => { const L = layout(c, it); return { h: L.boxH + 2*L.padY, gap: L.lh * .8 }; });
    const textH = hs.reduce((a, h, i) => a + h.h + (i < hs.length - 1 ? h.gap : 0), 0);
    const showImg = !!sl.img || (display && sl.cardImg);
    const imgGap = sl.items.length ? W * .045 : 0, maxTot = H - 2 * Math.max(W * .07, H * .05);
    let imgH = 0;
    if (showImg){
      imgH = Math.min(sl.img ? cw * ih(sl.img) / iw(sl.img) : cw * .62, cw * 1.25);
      imgH = Math.max(Math.min(imgH, maxTot - (A + hdrGap + textH + imgGap)), cw * .3);
    }
    const tot = A + hdrGap + textH + (showImg ? imgGap + imgH : 0);
    let y = Math.max(H * .05, (H - tot) / 2);
    const R = { m, avatar:{ x:m, y, w:A, h:A } };
    y += A + hdrGap;
    sl.items.forEach((it, i) => {
      if (it !== cardDrag){ it.x = .5; it.y = (y + hs[i].h/2) / H; it.rot = 0; }
      y += hs[i].h + (i < hs.length - 1 ? hs[i].gap : 0);
    });
    if (showImg) R.img = { x:m, y: y + imgGap, w:cw, h:imgH };
    sl._card = R;
    return R;
  }
  function drawAvatar(c, x, y, d, P){
    c.save(); c.beginPath(); c.arc(x + d/2, y + d/2, d/2, 0, Math.PI*2); c.closePath();
    if (profile.avatar){ c.clip(); c.imageSmoothingQuality = 'high'; drawCover(c, profile.avatar, x, y, d, d); }
    else {
      c.fillStyle = P.line; c.fill();
      c.fillStyle = P.sub; c.font = `700 ${d*.42}px ${POST_FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText((profile.name.trim()[0] || 'S').toUpperCase(), x + d/2, y + d/2 + d*.03);
    }
    c.restore();
  }
  function drawBadge(c, x, y, d){   // selo azul com ✓
    c.save(); c.fillStyle = '#1d9bf0'; c.beginPath(); c.arc(x + d/2, y + d/2, d/2, 0, Math.PI*2); c.fill();
    c.strokeStyle = '#fff'; c.lineWidth = d * .13; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath();
    c.moveTo(x + d*.29, y + d*.52); c.lineTo(x + d*.44, y + d*.66); c.lineTo(x + d*.72, y + d*.37); c.stroke(); c.restore();
  }
  function drawCardPhoto(c, sl, b){
    const ph = sl.ph, im = sl.img;
    ph.s = Math.max(1, ph.s);                                   // no quadro a imagem sempre cobre tudo
    const k = Math.max(b.w / iw(im), b.h / ih(im)) * ph.s, dw = iw(im) * k, dh = ih(im) * k;
    const mx = (dw - b.w) / 2, my = (dh - b.h) / 2;
    ph.x = clamp(ph.x * W, -mx, mx) / W; ph.y = clamp(ph.y * H, -my, my) / H;
    c.translate(b.x + b.w/2 + ph.x*W, b.y + b.h/2 + ph.y*H); c.scale(ph.fx || 1, ph.fy || 1);
    if ((ph.b !== 1 || ph.c !== 1 || ph.sat !== 1) && 'filter' in c) c.filter = `brightness(${ph.b}) contrast(${ph.c}) saturate(${ph.sat})`;
    c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    c.drawImage(im, -dw/2, -dh/2, dw, dh);
  }
  function drawCardBase(c, sl, display, s){
    if (sl.look === 'revista') return drawRevBase(c, sl, display, s);
    const R = cardLayout(c, sl, display), P = postTheme(sl);
    c.fillStyle = sl.bg; c.fillRect(0, 0, W, H);
    const { x, y, w:d } = R.avatar;
    drawAvatar(c, x, y, d, P);
    // nome (negrito) + selo + @perfil
    const tx = x + d + W * .028, nfs = W * .034, sfs = W * .031, ny = y + d/2 - nfs * .12;
    c.save(); c.textAlign = 'left'; c.textBaseline = 'alphabetic'; if ('letterSpacing' in c) c.letterSpacing = '0px';
    c.font = `700 ${nfs}px ${POST_FONT}`; c.fillStyle = P.text;
    const maxW = W - R.m - tx - (profile.verified ? nfs * 1.3 : 0);
    let name = profile.name.trim() || 'Seu nome';
    if (c.measureText(name).width > maxW){ while (name.length > 1 && c.measureText(name + '…').width > maxW) name = name.slice(0, -1); name += '…'; }
    c.fillText(name, tx, ny);
    if (profile.verified) drawBadge(c, tx + c.measureText(name).width + nfs * .22, ny - nfs * .8, nfs * .98);
    c.font = `400 ${sfs}px ${POST_FONT}`; c.fillStyle = P.sub;
    c.fillText('@' + (profile.handle.replace(/^@+/, '').trim() || 'seuperfil'), tx, ny + sfs * 1.38);
    c.restore();
    // imagem chamativa (ou o espaço para ela, só na tela de edição)
    if (R.img){
      const b = R.img, rad = W * .03;
      c.save(); c.beginPath(); rr(c, b.x, b.y, b.w, b.h, rad); c.clip();
      if (sl.img) drawCardPhoto(c, sl, b);
      else drawImgSlot(c, b, P.ph, P.sub, sl.note);
      c.restore();
      c.save(); c.beginPath(); rr(c, b.x, b.y, b.w, b.h, rad);
      c.strokeStyle = P.line; c.lineWidth = sl.img ? Math.max(1/s, W*.0015) : W*.003;
      if (!sl.img) c.setLineDash([W*.018, W*.012]);
      c.stroke(); c.restore();
    }
  }

  // espaço vazio para a imagem (só na tela de edição): ícone + "clique para escolher"
  function drawImgSlot(c, b, phc, muted, note, label){
    c.fillStyle = phc; c.fillRect(b.x, b.y, b.w, b.h);
    const iw2 = W*.075, ih2 = W*.058, ix = b.x + b.w/2 - iw2/2, iy = b.y + b.h/2 - W*.06 - ih2/2;
    c.strokeStyle = muted; c.fillStyle = muted; c.lineWidth = W*.004; c.lineJoin = 'round';
    c.beginPath(); rr(c, ix, iy, iw2, ih2, W*.008); c.stroke();
    c.beginPath(); c.moveTo(ix + iw2*.12, iy + ih2*.82); c.lineTo(ix + iw2*.4, iy + ih2*.45); c.lineTo(ix + iw2*.6, iy + ih2*.68);
    c.lineTo(ix + iw2*.72, iy + ih2*.56); c.lineTo(ix + iw2*.88, iy + ih2*.82); c.closePath(); c.fill();
    c.beginPath(); c.arc(ix + iw2*.72, iy + ih2*.3, ih2*.11, 0, Math.PI*2); c.fill();
    c.textAlign = 'center'; c.textBaseline = 'middle'; if ('letterSpacing' in c) c.letterSpacing = '0px';
    c.font = `700 ${W*.03}px ${POST_FONT}`; c.fillText(`${coarse ? 'Toque' : 'Clique'} para escolher ${label || 'a imagem'}`, b.x + b.w/2, b.y + b.h/2 + W*.025);
    c.font = `400 ${W*.025}px ${POST_FONT}`;
    c.fillText(note ? '💡 ' + (note.length > 52 ? note.slice(0, 51) + '…' : note) : 'ou arraste / cole (Ctrl+V)', b.x + b.w/2, b.y + b.h/2 + W*.07);
  }

  // ================= modelo "Revista" (capa creme com moldura dourada, tópicos nos cards de dentro) =================
  const REV = { light:{ bg:'#f5eedf', text:'#1c1712', sub:'#2b251f', gold:'#c49a3c', ph:'#ebe2cd', muted:'#8a7d68' },
                dark:{ bg:'#15130f', text:'#f3ead8', sub:'#ddd2bd', gold:'#d6b25e', ph:'#221f1a', muted:'#9c907b' } };
  const revTheme = sl => REV[lum(hexToRgb(sl.bg)) < .5 ? 'dark' : 'light'];
  const REV_KNOWN = Object.values(REV).flatMap(t => [t.text, t.sub, t.gold]);
  // papel de cada texto: título da capa, "Por fulano.", título dos cards de dentro, subtítulo, explicação, assinatura e nota final
  const REV_ROLE = {
    title:  { font:'titulo',     size:.092,  align:'center', col:'text' },
    byline: { font:'italico',    size:.042,  align:'center', col:'text' },
    head:   { font:'titulo',     size:.072,  align:'center', col:'text' },
    sub:    { font:'serifab',    size:.0355, align:'left',   col:'text' },
    body:   { font:'serifa',     size:.0285, align:'left',   col:'sub' },
    sig:    { font:'assinatura', size:.047,  align:'left',   col:'gold' },
    note:   { font:'serifa',     size:.029,  align:'left',   col:'text' },
  };
  const revCover = sl => !!(sl.img || sl.cardImg);
  function inferRevRoles(sl){
    const cover = revCover(sl); let sig = false;
    sl.items.forEach((it, i) => {
      if (it.rkeep && REV_ROLE[it.role] && !cover){ if (it.role === 'sig') sig = true; return; }
      const t = it.text.trim(), next = sl.items[i + 1]?.text.trim() || '';
      if (i === 0) it.role = cover ? 'title' : 'head';
      else if (cover) it.role = 'byline';
      else if (/^por\s/i.test(t)){ it.role = 'sig'; sig = true; }
      else if (sig) it.role = 'note';
      else if (t.length <= 80 && !t.includes('\n') && next && !/^por\s/i.test(next) && next.length > t.length) it.role = 'sub';
      else it.role = 'body';
    });
  }
  function styleRevItem(sl, it){
    const r = REV_ROLE[it.role] || REV_ROLE.body, P = revTheme(sl);
    Object.assign(it, { font:r.font, color:P[r.col], color2:null, gdir:'h', bg:0, shape:'linhas', align:r.align, size:r.size, rot:0, x:.5, mw:.8 });
  }
  function revLayout(c, sl, display){
    const cover = revCover(sl), fm = cover ? W * .045 : 0, m = W * .1;
    const showImg = !!sl.img || (display && sl.cardImg);
    const gapOf = (it, prev) => {
      if (!prev) return 0;
      const r = it.role, p = prev.role;
      return r === 'byline' ? W*.028 : r === 'sub' ? (p === 'head' ? W*.085 : W*.042) : r === 'body' ? (p === 'sub' ? W*.006 : W*.03)
           : r === 'sig' ? W*.07 : r === 'note' ? W*.012 : W*.03;
    };
    const R = { m, cover, frame:fm };
    let y = cover ? fm + W*.08 : W*.085;
    sl.items.forEach((it, i) => {
      const L = layout(c, it), h = L.boxH + 2*L.padY;
      y += gapOf(it, sl.items[i - 1]);
      if (it !== cardDrag){ it.x = .5; it.y = (y + h/2) / H; it.rot = 0; }
      y += h;
      if (!cover && i === 0){ R.rule = { x:m, y: y + W*.04, w: W - 2*m, t: W*.0028 }; y += W*.04; }   // linha dourada embaixo do título
    });
    if (cover && sl.items.length){ R.rule = { x: W/2 - W*.115, y: y + W*.035, w: W*.23, t: W*.0042 }; y += W*.035; }
    if (showImg){
      const top = y + (sl.items.length ? W*.045 : W*.03), bottom = H - fm - W*.075;
      R.img = { x: fm + W*.003, y: top, w: W - 2*fm - W*.006, h: Math.max(bottom - top, W*.25) };
    }
    R.end = y;
    sl._card = R;
    return R;
  }
  function drawRevBase(c, sl, display, s){
    const R = revLayout(c, sl, display), P = revTheme(sl);
    c.fillStyle = sl.bg; c.fillRect(0, 0, W, H);
    if (R.img){
      const b = R.img;
      c.save(); c.beginPath(); c.rect(b.x, b.y, b.w, b.h); c.clip();
      if (sl.img){ if (P === REV.light) c.globalCompositeOperation = 'multiply'; drawCardPhoto(c, sl, b); }   // o branco da foto vira creme
      else drawImgSlot(c, b, P.ph, P.muted, sl.note, 'a foto da capa');
      c.restore();
      if (!sl.img){ c.save(); c.strokeStyle = P.muted; c.lineWidth = W*.003; c.setLineDash([W*.018, W*.012]); c.strokeRect(b.x, b.y, b.w, b.h); c.restore(); }
    }
    if (R.frame){ c.save(); c.strokeStyle = P.gold; c.lineWidth = W*.0028; c.strokeRect(R.frame, R.frame, W - 2*R.frame, H - 2*R.frame); c.restore(); }
    if (R.rule){ c.fillStyle = P.gold; c.fillRect(R.rule.x, R.rule.y, R.rule.w, R.rule.t); }
    if (R.cover){   // nome ou @ no rodapé, "cortando" a moldura
      const fs = W * .034, txt = profile.name.trim() || '@' + (profile.handle.replace(/^@+/, '').trim() || 'seuperfil');
      c.save(); if ('letterSpacing' in c) c.letterSpacing = '0px';
      c.font = `800 ${fs}px ${POST_FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle';
      const tw = c.measureText(txt).width, cy = H - R.frame;
      c.fillStyle = sl.bg; c.fillRect(W/2 - tw/2 - fs*.6, cy - fs*.8, tw + fs*1.2, fs*1.6);
      c.fillStyle = P.text; c.fillText(txt, W/2, cy); c.restore();
    }
  }

  // ================= modelos de fotos empilhadas ("Três fotos" e "Duas fotos com legenda") =================
  const emptyPanels = n => Array.from({ length:n }, () => ({ img:null, x:0, y:0, s:1 }));
  const copyPanels = ps => ps ? ps.map(q => ({ ...q })) : undefined;
  const isTrio = sl => sl?.look === 'trio';
  function panelRects(sl){
    const n = sl.np || 3, gp = W * .006, bh = (H - gp * (n - 1)) / n;
    return Array.from({ length:n }, (_, i) => ({ x:0, y: i * (bh + gp), w:W, h:bh }));
  }
  const panelAt = (sl, y) => { const rs = panelRects(sl), i = rs.findIndex(r => y < r.y + r.h + W*.003); return i < 0 ? rs.length - 1 : i; };
  const bandOf = (sl, it, i) => Math.min(it.band ?? i, (sl.np || 3) - 1);
  // cada texto vai para a parte de baixo da sua foto (um embaixo do outro, se houver mais de um)
  function trioLayout(c, sl){
    const rs = panelRects(sl);
    rs.forEach((r, b) => {
      const its = sl.items.filter((it, i) => bandOf(sl, it, i) === b);
      const hs = its.map(it => { const L = layout(c, it); return { h: L.boxH + 2*L.padY, g: L.lh * .3 }; });
      let y = r.y + r.h - r.h * .075 - hs.reduce((a, h, i) => a + h.h + (i ? h.g : 0), 0);
      its.forEach((it, i) => { if (i) y += hs[i].g; if (it !== cardDrag){ it.x = .5; it.y = (y + hs[i].h/2) / H; it.rot = 0; } y += hs[i].h; });
    });
    return rs;
  }
  function drawTrioBase(c, sl, display){
    c.fillStyle = '#000000'; c.fillRect(0, 0, W, H);
    const rs = trioLayout(c, sl), ps = sl.panels || [], notes = (sl.note || '').split(';').map(t => t.trim());
    rs.forEach((b, i) => {
      const q = ps[i];
      c.save(); c.beginPath(); c.rect(b.x, b.y, b.w, b.h); c.clip();
      if (q?.img){
        const im = q.img, k = Math.max(b.w / iw(im), b.h / ih(im)) * Math.max(1, q.s), dw = iw(im) * k, dh = ih(im) * k;
        const mx = (dw - b.w) / 2, my = (dh - b.h) / 2;
        q.x = clamp(q.x * W, -mx, mx) / W; q.y = clamp(q.y * H, -my, my) / H;
        c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
        c.drawImage(im, b.x + b.w/2 + q.x*W - dw/2, b.y + b.h/2 + q.y*H - dh/2, dw, dh);
      } else if (display) drawImgSlot(c, b, '#1c1c1e', '#8e8e93', notes.length >= rs.length ? notes[i] : sl.note, `a foto ${i + 1}`);
      else { c.fillStyle = '#1c1c1e'; c.fillRect(b.x, b.y, b.w, b.h); }
      if (sl.fade && sl.items.some((it, j) => bandOf(sl, it, j) === i)){   // escurece a parte de baixo para o texto aparecer
        const gr = c.createLinearGradient(0, b.y + b.h * .42, 0, b.y + b.h);
        gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.62)');
        c.fillStyle = gr; c.fillRect(b.x, b.y, b.w, b.h);
      }
      c.restore();
    });
  }

  // modelo "Destaque": @perfil em cinza logo abaixo da frase, alinhado com ela
  function drawSign(c, sl){
    const last = sl.items.reduce((a, it) => !a || it.y > a.y ? it : a, null);
    const fs = W * .03, h = '@' + (profile.handle.replace(/^@+/, '').trim() || 'seuperfil');
    let x = W/2, y = H * .6, align = 'center';
    if (last){
      const L = layout(c, last), al = last.align === 'justify' ? 'left' : last.align;
      y = last.y*H + L.boxH/2 + L.padY + fs * 1.5;
      align = al === 'left' || al === 'right' ? al : 'center';
      x = al === 'left' ? last.x*W - L.colW/2 : al === 'right' ? last.x*W + L.colW/2 : last.x*W;
    }
    c.save(); if ('letterSpacing' in c) c.letterSpacing = '0px';
    c.font = `500 ${fs}px ${POST_FONT}`; c.textAlign = align; c.textBaseline = 'alphabetic';
    c.fillStyle = lum(hexToRgb(sl.bg)) < .5 && !sl.img ? '#9a9a9a' : sl.img ? 'rgba(255,255,255,.85)' : '#6b6b6b';
    if (sl.img){ c.shadowColor = 'rgba(0,0,0,.4)'; c.shadowBlur = fs * .3; }
    c.fillText(h, x, y); c.restore();
  }
  function logoRect(){
    if (!logo?.img) return null;
    const w = logo.size * W, h = w * ih(logo.img) / iw(logo.img);
    const x = clamp(logo.x * W, w/2, Math.max(w/2, W - w/2)), y = clamp(logo.y * H, h/2, Math.max(h/2, H - h/2));
    return { x:x - w/2, y:y - h/2, w, h };
  }
  function drawLogo(c, display){
    const R = logoRect(); if (!R) return;
    c.save(); c.globalAlpha = logo.opacity ?? 1; c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    c.drawImage(logo.img, R.x, R.y, R.w, R.h); c.restore();
    if (display && logoDrag){ c.save(); c.setLineDash([8, 6]); c.lineWidth = 2; c.strokeStyle = '#fff'; c.strokeRect(R.x, R.y, R.w, R.h); c.restore(); }
  }
  const drawSceneBase = (c, sl, s, display) => { if (sl.card) drawCardBase(c, sl, display, s); else if (isTrio(sl)) drawTrioBase(c, sl, display); else drawBase(c, sl); };
  // textos, assinatura e logo (a camada de cima); separada para poder ser guardada pronta quando o fundo é um vídeo
  function drawOverlay(c, sl, s, display){
    flatText = !!sl.card || (!sl.img && !isTrio(sl));   // sombra só ajuda a ler em cima de foto; em fundo liso ela só borra as letras
    for (const it of sl.items){ if (display && it === editing) continue; drawItem(c, it, it.x*W, it.y*H, it.rot, s); }
    flatText = false;
    if (sl.sign) drawSign(c, sl);
    drawLogo(c, display);
  }
  function drawScene(c, sl, s, display){
    drawSceneBase(c, sl, s, display); drawOverlay(c, sl, s, display);
    if (display && guide){
      c.save(); c.strokeStyle = 'rgba(255,214,10,.9)'; c.lineWidth = 1.5/s; c.beginPath();
      if (guide.x){ c.moveTo(W/2, 0); c.lineTo(W/2, H); }
      if (guide.y){ c.moveTo(0, H/2); c.lineTo(W, H/2); }
      c.stroke(); c.restore();
    }
    if (display && selected && selected !== editing) selList().forEach(it => drawSelection(c, it, s));
  }

  // ================= tela principal =================
  // redesenha no próximo quadro (com reserva por timer caso o navegador pause a animação, ex.: aba em segundo plano)
  let raf = 0, rafT = 0;
  function render(){ if (!raf){ raf = requestAnimationFrame(runDraw); rafT = setTimeout(runDraw, 80); } }
  function runDraw(){ if (!raf) return; cancelAnimationFrame(raf); clearTimeout(rafT); raf = 0; draw(); }
  function draw(){
    const sx = canvas.width / W, sy = canvas.height / H;
    ctx.setTransform(sx, 0, 0, sy, 0, 0);
    ctx.clearRect(0, 0, W, H);
    // story com vídeo: o palco mostra o quadro atual do vídeo (tocando ou parado), já posicionado com os textos por cima
    const sl0 = S(), lv = liveVidEl(sl0), si0 = sl0.img;
    if (lv) sl0.img = lv;
    try { drawScene(ctx, sl0, sx, true); } finally { if (lv) sl0.img = si0; }
    if (editing) drawPreview();
    updateUI(); updateSelbar(); scheduleThumb(cur); scheduleSave(); scheduleCommit();
  }
  const selbar = $('#selbar');
  function updateSelbar(){
    const list = selList();
    if (!list.length || editing || ptrs.size){ selbar.classList.remove('show'); return; }
    const r = canvas.getBoundingClientRect(), kx = r.width / W, ky = r.height / H;
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const it of list){
      const L = layout(ctx, it), w = L.colW/2 + L.padX, h = L.boxH/2 + L.padY, cs = Math.cos(it.rot), sn = Math.sin(it.rot);
      for (const [a, b] of [[-w,-h],[w,-h],[w,h],[-w,h]]){
        const x = it.x*W + a*cs - b*sn, y = it.y*H + a*sn + b*cs;
        x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
      }
    }
    selbar.classList.add('show');
    $('#sbEdit').hidden = list.length > 1;
    let cnt = selbar.querySelector('.cnt');
    if (list.length > 1){ if (!cnt){ cnt = document.createElement('span'); cnt.className = 'cnt'; selbar.prepend(cnt); } cnt.textContent = list.length + ' textos'; } else cnt?.remove();
    const bw = selbar.offsetWidth, bh = selbar.offsetHeight;
    let left = r.left + (x0 + x1) / 2 * kx - bw / 2, top = r.top + y0 * ky - bh - 8;
    if (top < 6) top = r.top + y1 * ky + 8;
    left = clamp(left, 6, innerWidth - bw - 6); top = clamp(top, 6, innerHeight - bh - 6);
    selbar.style.left = left + 'px'; selbar.style.top = top + 'px';
  }
  $('#sbEdit').onclick = () => selected && openEditor(selected);
  $('#sbDup').onclick = () => { const l = selList(); if (l.length) dupItems(l); };
  $('#sbDel').onclick = () => { const l = selList(); if (l.length){ removeItems(l); undoAvisoItens(l.length); } };
  selbar.addEventListener('pointerdown', e => e.stopPropagation());
  function fit(){
    [W, H] = dimsOf(S());
    const wrap = $('#wrap');
    const k = Math.min((wrap.clientWidth - 24)/W, (wrap.clientHeight - 24)/H);
    const cw = Math.max(1, Math.floor(W*k)), ch = Math.max(1, Math.floor(H*k));
    canvas.style.width = cw + 'px'; canvas.style.height = ch + 'px';
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(cw*dpr); canvas.height = Math.round(ch*dpr);
    cssScale = cw / W;
    if (editing) layoutTA();
    render();
  }
  let lastOutFmt = null;
  function updateUI(){
    const sl = S();
    $('#counter').textContent = $('#counterM').textContent = `${cur+1} de ${slides.length}`;
    try { markChips(); } catch {}
    if ($('#formatM').value !== format){ $('#formatM').value = format; }
    if (lastOutFmt !== format){ lastOutFmt = format; syncOutUI(); }
    $('#slidePhotoBtn').textContent = sl.img ? '🔄 Trocar foto' : '📷 Carregar foto';
    $('#cropPhotoBtn').hidden = !sl.img || !!sl.vid || isTrio(sl);
    $('#removePhotoBtn').hidden = !sl.img; $('#photoAdj').hidden = !sl.img; syncVidUI(sl);
    $('#blurLbl').hidden = !!sl.card || format === 'original' || fitOf(sl) !== 'contain'; $('#blurChk').checked = sl.blurBg;
    $('#postSec').hidden = !(sl.card || sl.sign); $('#photoAdj').classList.toggle('card', !!sl.card);
    $('#postSec').classList.toggle('signmode', !!sl.sign && !sl.card);
    $('#postSec').classList.toggle('revmode', sl.look === 'revista');
    $('#pName').placeholder = sl.look === 'revista' ? 'Nome ou marca (rodapé)' : 'Nome';
    $('#trioSec').hidden = !isTrio(sl); if (isTrio(sl)) syncTrioUI(sl);
    if (sl.card || sl.sign){
      $('#pImgSlot').checked = !!(sl.cardImg || sl.img); $('#pImgSlot').disabled = !!sl.img;
      const dark = lum(hexToRgb(sl.bg)) < .5;
      $('#themeLight').classList.toggle('on', !dark); $('#themeDark').classList.toggle('on', dark);
    }
    if (sl.img) syncPhotoUI(sl);
    $('#note').hidden = !sl.note || !!sl.img || !!editing || !!(sl.card && sl.cardImg) || isTrio(sl);   // no cartão a dica já aparece no espaço da imagem
    $('#note').textContent = '💡 Foto sugerida: ' + sl.note + '  · clique para carregar';
    $$('#bgSwatches .bsw[data-c]').forEach(b => b.classList.toggle('on', b.dataset.c === sl.bg));
    $('#bgSwatches .custom').classList.toggle('on', !BG_COLORS.includes(sl.bg));
    $('#delTextBtn').disabled = !selected || !!editing;
    $('#clearTextsBtn').disabled = !sl.items.length;
    $('#tapHint').hidden = sl.items.length > 0 || !!editing;
    $('#leftBtn').disabled = $('#prevBtn').disabled = cur === 0;
    $('#rightBtn').disabled = $('#nextBtn').disabled = cur === slides.length - 1;
  }

  // ================= miniaturas / sequência =================
  function buildStrip(){
    renderBoardSoon();
    strip.innerHTML = '';
    slides.forEach((sl, i) => {
      const b = document.createElement('button');
      b.className = 'thumb' + (i === cur ? ' on' : '') + (sl.note && !sl.img ? ' needs' : '') + (sl.vid ? ' hasvid' : '');
      b.title = (sl.note ? `Story ${i+1} — 💡 ${sl.note}` : `Story ${i+1}`) + '\nCtrl/Shift + clique: selecionar vários';
      const cv = document.createElement('canvas'); b.appendChild(cv);
      const n = document.createElement('span'); n.textContent = i + 1; b.appendChild(n);
      b.onclick = e => thumbClick(e, i);
      b.draggable = true;
      b.addEventListener('dragstart', e => { if (pickMode){ e.preventDefault(); return; } e.dataTransfer.setData('text/plain', String(i)); e.dataTransfer.effectAllowed = 'move'; b.classList.add('dragging'); });
      b.addEventListener('dragend', () => $$('.thumb').forEach(t => t.classList.remove('dragging', 'dragover')));
      b.addEventListener('dragover', e => { e.preventDefault(); e.dataTransfer.dropEffect = 'move'; b.classList.add('dragover'); });
      b.addEventListener('dragleave', () => b.classList.remove('dragover'));
      b.addEventListener('drop', e => { e.preventDefault(); const from = +e.dataTransfer.getData('text/plain'); if (Number.isInteger(from) && from !== i) moveSlideTo(from, i); });
      strip.appendChild(b); drawThumb(i, cv);
    });
    const add = document.createElement('button'); add.className = 'thumb add'; add.textContent = '+'; add.title = 'Novo story';
    add.onclick = addSlide; strip.appendChild(add);
    strip.children[cur]?.scrollIntoView({ block:'nearest', inline:'nearest' });
    updatePick();
  }
  function drawThumb(i, cv){
    cv = cv || strip.children[i]?.querySelector('canvas'); if (!cv || !slides[i]) return;
    const sl = slides[i], [w, h] = dimsOf(sl), dpr = window.devicePixelRatio || 1, th = 64, tw = Math.round(th*w/h);
    cv.style.width = tw + 'px'; cv.style.height = th + 'px'; cv.width = Math.round(tw*dpr); cv.height = Math.round(th*dpr);
    const c = cv.getContext('2d');
    withDims(sl, () => { c.setTransform(cv.width/W, 0, 0, cv.height/H, 0, 0); drawScene(c, sl, cv.width/W, false); });
    strip.children[i]?.classList.toggle('needs', !!(sl.note && !sl.img));
  }
  let thumbT; function scheduleThumb(i){ clearTimeout(thumbT); thumbT = setTimeout(() => drawThumb(i), 150); }

  function go(i){
    if (editing) closeEditor();
    cur = clamp(i, 0, slides.length - 1); selected = null;
    $$('.thumb').forEach((t, k) => t.classList.toggle('on', k === cur));
    strip.children[cur]?.scrollIntoView({ block:'nearest', inline:'nearest' });
    fit();
  }
  function addSlide(){ slides.splice(cur + 1, 0, newSlide(S().bg)); cur++; buildStrip(); go(cur); }
  $('#dupBtn').onclick = () => {
    const sl = S(), copy = Object.assign(newSlide(sl.bg), { img:sl.img, note:sl.note, blurBg:sl.blurBg, ph:{ ...sl.ph }, card:sl.card, cardImg:sl.cardImg, sign:sl.sign, look:sl.look, np:sl.np, fade:sl.fade, panels:copyPanels(sl.panels), items: JSON.parse(JSON.stringify(sl.items)) });
    slides.splice(cur + 1, 0, copy); cur++; buildStrip(); go(cur); toast('Story duplicado');
  };
  $('#delSlideBtn').onclick = () => {
    checkpoint();
    if (slides.length === 1) slides = [newSlide()]; else slides.splice(cur, 1);
    cur = Math.min(cur, slides.length - 1); buildStrip(); go(cur); toastAct('Story excluído', 'Desfazer', undo);
  };
  function moveSlideTo(from, to){
    if (from < 0 || to < 0 || from >= slides.length || to >= slides.length) return;
    const [sl] = slides.splice(from, 1); slides.splice(to, 0, sl); cur = to; buildStrip(); go(cur);
  }
  function moveSlide(d){
    const j = cur + d; if (j < 0 || j >= slides.length) return;
    [slides[cur], slides[j]] = [slides[j], slides[cur]]; cur = j; buildStrip(); go(cur);
  }
  $('#leftBtn').onclick = () => moveSlide(-1);
  $('#rightBtn').onclick = () => moveSlide(1);
  $('#clearTextsBtn').onclick = () => { checkpoint(); S().items = []; selected = null; render(); toastAct('Textos apagados', 'Desfazer', undo); };

  // ================= seleção de vários stories =================
  function thumbClick(e, i){
    if (pickMode || e.ctrlKey || e.metaKey || e.shiftKey){
      if (!pickMode){ pickMode = true; picked.clear(); if (e.shiftKey) lastPickIdx = cur; }
      if (e.shiftKey && lastPickIdx != null){
        for (let k = Math.min(lastPickIdx, i); k <= Math.max(lastPickIdx, i); k++) picked.add(slides[k]);
        lastPickIdx = i;
      } else { const sl = slides[i]; picked.has(sl) ? picked.delete(sl) : picked.add(sl); lastPickIdx = i; }
      updatePick(); return;
    }
    go(i);
  }
  function exitPick(){ pickMode = false; picked.clear(); lastPickIdx = null; updatePick(); }
  function updatePick(){
    $('#pickbar').hidden = !pickMode; strip.classList.toggle('picking', pickMode);
    $$('.thumb').forEach((t, k) => { if (slides[k]) t.classList.toggle('picked', picked.has(slides[k])); });
    $('#pickCount').textContent = picked.size ? `${picked.size} selecionado${picked.size > 1 ? 's' : ''}` : 'Toque nas miniaturas para selecionar';
    $$('#pickbar .pk').forEach(b => b.disabled = !picked.size);
    $('#pickAll').textContent = picked.size === slides.length ? 'Desmarcar todos' : 'Selecionar todos';
  }
  $('#pickBtn').onclick = () => { pickMode = true; picked.clear(); picked.add(S()); lastPickIdx = cur; updatePick(); };
  $('#pickCancel').onclick = exitPick;
  $('#pickAll').onclick = () => { if (picked.size === slides.length) picked.clear(); else slides.forEach(s => picked.add(s)); updatePick(); };
  $('#pickTexts').onclick = () => { checkpoint(); const n = picked.size; picked.forEach(s => s.items = []); selected = null; buildStrip(); render(); toastAct(`Textos apagados em ${n} stories`, 'Desfazer', undo); };
  $('#pickPhotos').onclick = () => { const n = picked.size; picked.forEach(s => { s.img = null; s.blur = null; s.vid = null; }); buildStrip(); fit(); toast(`Fotos retiradas de ${n} stories · Ctrl+Z desfaz`); };
  $('#pickDel').onclick = () => {
    const n = picked.size, curSl = S();
    if (n > 1 && !confirm(`Excluir ${n} stories? Dá para desfazer logo depois.`)) return;
    checkpoint();
    slides = slides.filter(s => !picked.has(s)); if (!slides.length) slides = [newSlide()];
    cur = Math.max(0, Math.min(slides.indexOf(curSl) >= 0 ? slides.indexOf(curSl) : cur, slides.length - 1));
    exitPick(); selected = null; buildStrip(); fit(); toastAct(`${n} ${n > 1 ? 'stories excluídos' : 'story excluído'}`, 'Desfazer', undo);
  };
  $('#pickStyle').onclick = () => openStyles();

  // cores de fundo
  const bgSw = $('#bgSwatches');
  for (const c of BG_COLORS){
    const b = document.createElement('button'); b.className = 'bsw'; b.style.background = c; b.dataset.c = c; b.title = c;
    b.onclick = () => setBg(S(), c); bgSw.appendChild(b);
  }
  const bgCustom = document.createElement('label'); bgCustom.className = 'bsw custom'; bgCustom.title = 'Outra cor de fundo';
  bgCustom.innerHTML = '<input type="color" value="#333333">';
  bgCustom.querySelector('input').oninput = e => setBg(S(), e.target.value);
  // no cartão "Post", trocar o fundo também acerta a cor do texto padrão (preto no claro, branco no escuro)
  function setBg(sl, c){ setBgQuiet(sl, c); render(); }
  bgSw.appendChild(bgCustom);

  // ================= fotos =================
  function readImage(file){
    return new Promise((res, rej) => {
      const im = new Image();
      im.onload = () => res(im); im.onerror = () => rej(new Error('decode'));
      im.src = URL.createObjectURL(file);
    });
  }
  function setPhoto(sl, im){ sl.img = im; sl.blur = null; sl.ph = defPh(); sl.vid = null; }
  async function putImages(fileList, start){
    const files = [...fileList].filter(f => f.type.startsWith('image/'))
      .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric:true }));
    if (!files.length){ toast('Nenhuma imagem encontrada'); return; }
    if (isTrio(slides[start])){ const t = panelTarget; panelTarget = null; return putPanels(files, start, t); }
    let i = start, ok = 0;
    for (const f of files){
      try {
        const im = await readImage(f);
        while (slides.length <= i) slides.push(newSlide(slides[slides.length-1].bg));
        setPhoto(slides[i], im); i++; ok++;
      } catch { toast(`Não consegui abrir "${f.name}" (se for HEIC, converta para JPG)`); }
    }
    if (!ok) return;
    buildStrip(); fit();
    toast(ok > 1 ? `${ok} fotos colocadas nos stories ${start+1} a ${start+ok}` : 'Foto adicionada');
  }
  // fotos empilhadas: preenche os quadros vazios em ordem (se o post encher, continua no próximo ou cria outro)
  let panelTarget = null;
  function newPanelSlide(prev){ return Object.assign(newSlide('#000000'), { look:'trio', np:prev.np || 3, fade:prev.fade, panels:emptyPanels(prev.np || 3) }); }
  async function putPanels(files, si, pi){
    const free = sl => sl.panels.findIndex(q => !q.img);
    if (!slides[si].panels) slides[si].panels = emptyPanels(slides[si].np || 3);
    if (pi == null) pi = free(slides[si]);
    let ok = 0;
    for (const f of files){
      let im; try { im = await readImage(f); } catch { toast(`Não consegui abrir "${f.name}" (se for HEIC, converta para JPG)`); continue; }
      while (pi < 0 || pi >= slides[si].panels.length){
        si++;
        if (!isTrio(slides[si])) slides.splice(si, 0, newPanelSlide(slides[si - 1]));
        pi = free(slides[si]);
      }
      slides[si].panels[pi] = { img:im, x:0, y:0, s:1 }; ok++;
      const nx = slides[si].panels.findIndex((q, k) => k > pi && !q.img); pi = nx;
    }
    if (!ok) return;
    buildStrip(); fit();
    toast(ok > 1 ? `${ok} fotos colocadas nos quadros` : 'Foto colocada');
  }
  const fileOne = $('#fileOne'), fileMany = $('#fileMany');
  $('#slidePhotoBtn').onclick = $('#note').onclick = () => fileOne.click();
  $('#photosBtn').onclick = () => fileMany.click();
  fileOne.onchange = () => { if (fileOne.files.length) putImages(fileOne.files, cur); fileOne.value = ''; };
  fileMany.onchange = () => { if (fileMany.files.length) putImages(fileMany.files, cur); fileMany.value = ''; };
  $('#removePhotoBtn').onclick = () => { S().img = null; S().blur = null; S().vid = null; fit(); };
  $('#fitPhotoBtn').onclick = () => { S().ph = defPh(); render(); toast('Foto redefinida'); };

  // ----- recorte da foto: a foto recortada vira um canvas novo; o original e o retângulo ficam guardados nele para reabrir o recorte -----
  const crop = { src:null, r:null, ratio:null, k:1, drag:null };
  const cropCv = $('#cropCv'), cropBox = $('#cropBox');
  $('#cropPhotoBtn').onclick = () => {
    const sl = S(); if (!sl.img || sl.vid) return;
    if (editing) closeEditor();
    const src = sl.img._orig || sl.img, w = iw(src), h = ih(src);
    crop.src = src; crop.r = sl.img._crop ? { ...sl.img._crop } : { x:0, y:0, w, h };
    crop.ratio = null; $$('#cropRatios .chip').forEach(b => b.classList.toggle('on', b.dataset.r === 'free'));
    $('#cropScreen').textContent = 'Tela (' + ({ story:'9:16', feed:'4:5', retrato:'3:4', square:'1:1' }[format] || 'formato') + ')';
    openModal('#cropModal');
    // tamanho de exibição: cabe na janela (no celular a janela vira uma folha embaixo)
    const card = $('#cropModal .card'), maxW = Math.max(200, card.clientWidth - 64), maxH = Math.max(220, innerHeight * (innerWidth < 760 ? .52 : .6));
    crop.k = Math.min(maxW / w, maxH / h);
    const dw = Math.round(w * crop.k), dh = Math.round(h * crop.k), dpr = Math.min(2, devicePixelRatio || 1);
    cropCv.style.width = dw + 'px'; cropCv.style.height = dh + 'px'; cropCv.width = dw * dpr; cropCv.height = dh * dpr;
    const c = cropCv.getContext('2d'); c.imageSmoothingQuality = 'high'; c.drawImage(src, 0, 0, cropCv.width, cropCv.height);
    cropDraw();
  };
  function cropDraw(){
    const r = crop.r, k = crop.k;
    const st = { left: r.x*k + 'px', top: r.y*k + 'px', width: r.w*k + 'px', height: r.h*k + 'px' };
    Object.assign(cropBox.style, st); Object.assign($('#cropShade').style, st);
    cropBox.classList.toggle('locked', !!crop.ratio);
    $('#cropInfo').textContent = `${Math.round(r.w)} × ${Math.round(r.h)} px`;
  }
  // maior retângulo com a proporção escolhida, centrado no recorte atual
  function cropSetRatio(q){
    crop.ratio = q; if (!q){ cropDraw(); return; }
    const w0 = iw(crop.src), h0 = ih(crop.src), r = crop.r, cx = r.x + r.w/2, cy = r.y + r.h/2;
    let w = r.w, h = w / q; if (h > r.h){ h = r.h; w = h * q; }
    if (w < r.w * .6 && h < r.h * .6){ w = Math.min(w0, h0 * q); h = w / q; }   // não encolhe demais
    crop.r = { w, h, x: clamp(cx - w/2, 0, w0 - w), y: clamp(cy - h/2, 0, h0 - h) };
    cropDraw();
  }
  $('#cropRatios').onclick = e => {
    const b = e.target.closest('.chip'); if (!b) return;
    $$('#cropRatios .chip').forEach(x => x.classList.toggle('on', x === b));
    const v = b.dataset.r;
    cropSetRatio(v === 'free' ? null : v === 'screen' ? W / H : +v);
  };
  const cropPt = e => { const b = cropCv.getBoundingClientRect(); return { x: (e.clientX - b.left) / crop.k, y: (e.clientY - b.top) / crop.k }; };
  cropBox.addEventListener('pointerdown', e => {
    e.preventDefault(); e.stopPropagation();
    cropBox.setPointerCapture(e.pointerId);
    crop.drag = { h: e.target.dataset?.h || 'move', p0: cropPt(e), r0: { ...crop.r }, id: e.pointerId };
  });
  cropBox.addEventListener('pointermove', e => {
    const d = crop.drag; if (!d || e.pointerId !== d.id) return;
    const W0 = iw(crop.src), H0 = ih(crop.src), p = cropPt(e), r0 = d.r0, minS = Math.max(16, Math.min(W0, H0) * .04);
    const px = clamp(p.x, 0, W0), py = clamp(p.y, 0, H0);
    let { x, y, w, h } = r0;
    if (d.h === 'move'){ x = clamp(r0.x + p.x - d.p0.x, 0, W0 - w); y = clamp(r0.y + p.y - d.p0.y, 0, H0 - h); }
    else if (d.h.length === 2){   // cantos: o canto oposto fica parado
      const L = d.h.includes('w'), T = d.h.includes('n'), ax = L ? r0.x + r0.w : r0.x, ay = T ? r0.y + r0.h : r0.y;
      const aw = L ? ax : W0 - ax, ah = T ? ay : H0 - ay;
      w = Math.abs(px - ax); h = Math.abs(py - ay);
      if (crop.ratio){ const q = crop.ratio; if (w / Math.max(h, 1) > q) h = w / q; else w = h * q;
        w = Math.max(minS, Math.min(w, aw, ah * q)); h = w / q; }
      else { w = clamp(w, minS, aw); h = clamp(h, minS, ah); }
      x = L ? ax - w : ax; y = T ? ay - h : ay;
    } else {   // lados (só no recorte livre)
      let x1 = r0.x + r0.w, y1 = r0.y + r0.h;
      if (d.h === 'w') x = Math.min(px, x1 - minS); if (d.h === 'e') x1 = Math.max(px, x + minS);
      if (d.h === 'n') y = Math.min(py, y1 - minS); if (d.h === 's') y1 = Math.max(py, y + minS);
      w = x1 - x; h = y1 - y;
    }
    crop.r = { x, y, w, h }; cropDraw();
  });
  const cropEnd = e => { if (crop.drag?.id === e.pointerId){ crop.drag = null; crop.endT = performance.now(); } };
  // soltar o dedo fora da janela depois de arrastar não pode fechar a janela
  $('#cropModal').addEventListener('click', e => { if (e.target === e.currentTarget && performance.now() - (crop.endT || 0) < 350) e.stopImmediatePropagation(); }, true);
  cropBox.addEventListener('pointerup', cropEnd); cropBox.addEventListener('pointercancel', cropEnd);
  function cropApply(full){
    const sl = S(), src = crop.src; if (!sl || !src) return;
    const w0 = iw(src), h0 = ih(src), r = crop.r;
    const x = Math.round(r.x), y = Math.round(r.y), w = Math.min(w0 - x, Math.round(r.w)), h = Math.min(h0 - y, Math.round(r.h));
    checkpoint();
    if (full || (x <= 0 && y <= 0 && w >= w0 && h >= h0)) sl.img = src;   // sem recorte: volta a foto original
    else {
      const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
      const c = cv.getContext('2d'); c.imageSmoothingQuality = 'high'; c.drawImage(src, x, y, w, h, 0, 0, w, h);
      cv._orig = src; cv._crop = { x, y, w, h }; sl.img = cv;
    }
    sl.blur = null; Object.assign(sl.ph, { s:1, x:0, y:0 });   // o enquadramento volta ao centro (o tamanho da foto mudou)
    closeModals(); buildStrip(); fit();
    toast(sl.img === src ? 'Foto inteira de novo' : 'Foto recortada · Ctrl+Z desfaz');
  }
  $('#cropGo').onclick = () => cropApply(false);
  $('#cropReset').onclick = () => cropApply(true);
  $('#blurChk').onchange = e => { S().blurBg = e.target.checked; render(); };

  // ----- painel de ajustes da foto -----
  const pct = v => Math.round(v * 100) + '%';
  const PH_SLIDERS = [['zoom','s',pct], ['rot','rot',v => (Math.round(v*10)/10) + '°'], ['bri','b',pct], ['con','c',pct], ['sat','sat',pct], ['dark','dark',pct]];
  for (const [id, key] of PH_SLIDERS){
    const el = $('#' + id + 'R');
    el.addEventListener('input', () => {
      let v = +el.value;
      if (key === 'rot'){ const near = Math.round(v/90)*90; if (Math.abs(v - near) < 2) v = near; }   // "gruda" em 0°/90°
      if (key === 's' && Math.abs(v - 1) < .03) v = 1;
      S().ph[key] = v; render();
    });
    el.addEventListener('dblclick', () => { S().ph[key] = defPh()[key]; render(); });
  }
  // ----- vídeo carregado num story (fundo do story, ou clipe com a duração do trecho) -----
  const fmtSec = v => (Math.round(v * 10) / 10).toString().replace('.', ',');
  // faixa do vídeo no editor do story: quadros ao longo do vídeo + alças de início/fim + player do trecho
  const vdPlayer = $('#vdPlayer');
  const liveVidEl = sl => sl && sl.vid && sl.img && vdPlayer.dataset.u === sl.vid.url && vdPlayer.readyState >= 2 && vdPlayer.videoWidth ? vdPlayer : null;
  let vdLoop = 0;
  const vdFrames = () => { render(); vdLoop = vdPlayer.paused ? 0 : requestAnimationFrame(vdFrames); };
  vdPlayer.addEventListener('play', () => { cancelAnimationFrame(vdLoop); vdLoop = requestAnimationFrame(vdFrames); });
  ['seeked', 'loadeddata', 'pause'].forEach(ev => vdPlayer.addEventListener(ev, () => render()));
  vdPlayer.addEventListener('loadedmetadata', () => { const sl = S(); if (sl && sl.vid) vdTrackSync(sl); });
  function vdFilmGen(v){
    if (v.film || v._filming) return; v._filming = true;
    const N = 12, c = document.createElement('canvas'), el = document.createElement('video'); el.muted = true; el.playsInline = true; el.preload = 'auto';
    c.height = 44; let i = 0, tw = 0;
    el.onloadedmetadata = () => { tw = Math.max(8, Math.round(44 * el.videoWidth / el.videoHeight)); c.width = tw * N; el.currentTime = 0.05; };
    el.onseeked = () => {
      c.getContext('2d').drawImage(el, i * tw, 0, tw, 44); i++;
      if (i < N){ el.currentTime = Math.min(v.dur - 0.05, (i + .5) * v.dur / N); }
      else { v.film = c; v._filming = false; el.removeAttribute('src'); el.load(); if (S().vid === v) vdTrackSync(S()); }
    };
    el.onerror = () => { v._filming = false; };
    el.src = v.url;
  }
  function vdTrackSync(sl){
    const v = sl.vid; if (!v) return;
    if (vdPlayer.dataset.u !== v.url){ vdPlayer.pause(); vdPlayer.dataset.u = v.url; vdPlayer.src = v.url; $('#vdPlay').textContent = '▶ Ver/ouvir trecho'; }
    vdPlayer.volume = clamp(v.vol, 0, 1);
    if (vdPlayer.paused && (vdPlayer.currentTime < (v.start || 0) - 0.05 || vdPlayer.currentTime > vidEnd(v) + 0.05) && vdPlayer.readyState >= 1) vdPlayer.currentTime = v.start || 0;
    const pc = t => (clamp(t / v.dur, 0, 1) * 100) + '%', st = $('#vdSel');
    st.style.left = pc(v.start || 0); st.style.width = (clamp((vidEnd(v) - (v.start || 0)) / v.dur, 0, 1) * 100) + '%';
    if (v.film){ const cv = $('#vdFilm'); if (cv.dataset.u !== v.url){ cv.width = v.film.width; cv.height = v.film.height; cv.getContext('2d').drawImage(v.film, 0, 0); cv.dataset.u = v.url; } }
    else { $('#vdFilm').dataset.u = ''; vdFilmGen(v); }
  }
  {
    const tr = $('#vdTrack'); let d = null, sel0 = null;
    const tOf = e => { const r = tr.getBoundingClientRect(); return clamp((e.clientX - r.left) / r.width, 0, 1) * S().vid.dur; };
    const setMark = t => { const v = S().vid; if (v) $('#vdMark').style.left = (clamp(t / v.dur, 0, 1) * 100) + '%'; };
    tr.addEventListener('pointerdown', e => {
      const sl = S(), v = sl.vid; if (!v) return; tr.setPointerCapture(e.pointerId);
      const t = tOf(e), tol = 12 / tr.getBoundingClientRect().width * v.dur, a = v.start || 0, b = vidEnd(v);
      vdPlayer.pause(); $('#vdPlay').textContent = '▶ Ver/ouvir trecho';
      d = Math.abs(t - a) <= tol ? 'a' : Math.abs(t - b) <= tol ? 'b' : 'seek'; if (d === 'seek'){ vdPlayer.currentTime = t; setMark(t); sel0 = { t, x:e.clientX }; }
    });
    tr.addEventListener('pointermove', e => {
      if (!d) return; const sl = S(), v = sl.vid; if (!v) return; const t = tOf(e);
      if (d === 'seek'){
        // arrastar em área livre da faixa desenha uma nova região de corte (um clique simples só leva o player ao ponto)
        if (sel0 && Math.abs(e.clientX - sel0.x) > 5) d = 'sel';
        else { vdPlayer.currentTime = t; setMark(t); return; }
      }
      if (d === 'sel'){
        const lo = Math.min(sel0.t, t), hi = Math.max(sel0.t, t);
        v.start = Math.round(clamp(lo, 0, v.dur - 0.3) * 10) / 10;
        const nb = Math.round(clamp(Math.max(hi, v.start + 0.3), v.start + 0.3, v.dur) * 10) / 10; v.end = nb >= v.dur - 0.05 ? 0 : nb;
        vdPlayer.currentTime = v.start; setMark(v.start); render(); syncVidUI(sl); return;
      }
      if (d === 'a') v.start = Math.round(clamp(t, 0, vidEnd(v) - 0.3) * 10) / 10;
      else { const nb = Math.round(clamp(t, (v.start || 0) + 0.3, v.dur) * 10) / 10; v.end = nb >= v.dur - 0.05 ? 0 : nb; }
      vdPlayer.currentTime = d === 'a' ? v.start : vidEnd(v); setMark(vdPlayer.currentTime);
      render(); syncVidUI(sl);
    });
    const up = async () => {
      if (!d) return; const was = d; d = null; const sl = S();
      if (was !== 'seek' && sl.vid){ scheduleCommit(); scheduleSave(); try { const { im } = await grabPoster(sl.vid.url, sl.vid.start || 0.05); sl.img = im; sl.blur = null; buildStrip(); render(); } catch {} }
    };
    tr.addEventListener('pointerup', up); tr.addEventListener('pointercancel', up);
    vdPlayer.addEventListener('timeupdate', () => {
      const v = S().vid; if (!v) return; setMark(vdPlayer.currentTime);
      if (!vdPlayer.paused && vdPlayer.currentTime >= vidEnd(v) - 0.03){ vdPlayer.pause(); $('#vdPlay').textContent = '▶ Ver/ouvir trecho'; }
    });
    $('#vdIn').onclick = () => vdMarkIO('i'); $('#vdOut').onclick = () => vdMarkIO('o');
    $('#vdPlay').onclick = () => {
      const v = S().vid; if (!v) return;
      if (!vdPlayer.paused){ vdPlayer.pause(); $('#vdPlay').textContent = '▶ Ver/ouvir trecho'; return; }
      if (vdPlayer.currentTime < (v.start || 0) || vdPlayer.currentTime >= vidEnd(v) - 0.1) vdPlayer.currentTime = v.start || 0;
      vdPlayer.volume = clamp(v.vol, 0, 1); vdPlayer.play().catch(() => {}); $('#vdPlay').textContent = '⏸ Pausar';
    };
    vdPlayer.addEventListener('pause', () => { $('#vdPlay').textContent = '▶ Ver/ouvir trecho'; });
  }
  async function vdMarkIO(which){
    const sl = S(), v = sl.vid; if (!v) return;
    const t = vdPlayer.currentTime || 0, r1 = x => Math.round(x * 10) / 10;
    if (which === 'i'){ v.start = r1(clamp(t, 0, vidEnd(v) - 0.3)); }
    else { const nb = r1(clamp(t, (v.start || 0) + 0.3, v.dur)); v.end = nb >= v.dur - 0.05 ? 0 : nb; }
    render(); syncVidUI(sl); scheduleCommit(); scheduleSave();
    toast(which === 'i' ? `Entrada marcada em ${fmtSec(v.start)} s` : `Saída marcada em ${fmtSec(vidEnd(v))} s`, 1400);
    if (which === 'i'){ try { const { im } = await grabPoster(v.url, v.start || 0.05); sl.img = im; sl.blur = null; buildStrip(); render(); } catch {} }
  }
  function syncVidUI(sl){
    const v = sl.vid; $('#vidAdj').hidden = !v; $('#slideVideoBtn').textContent = v ? '🎞 Trocar vídeo' : '🎞 Vídeo';
    if (!v) return;
    $('#vdName').textContent = `${v.name} · ${fmtTime(v.dur)}`;
    const set = (id, val) => { const el = $(id); if (document.activeElement !== el) el.value = val; };
    set('#vdStart', v.start || 0); set('#vdEnd', v.end > 0 ? v.end : ''); set('#vdVol', Math.round(v.vol * 100)); $('#vdVolV').textContent = Math.round(v.vol * 100) + '%';
    $('#vdClip').checked = !!v.clip;
    vdTrackSync(sl);
    $('#vdInfo').textContent = `Trecho: ${fmtSec(v.start || 0)} → ${fmtSec(vidEnd(v))} s (${fmtSec(vidLen(v))} s)` + (v.noAudio ? ' · 🔇 sem som' : '');
  }
  // primeiro quadro do trecho como imagem (serve de miniatura, de foto no editor e de reserva)
  function grabPoster(url, t){
    return new Promise((res, rej) => {
      const el = document.createElement('video'); el.muted = true; el.playsInline = true; el.preload = 'auto';
      const fail = () => rej(new Error('video'));
      let dur = 0, fixing = false;
      el.onerror = fail;
      el.onloadedmetadata = () => {
        if (el.duration === Infinity){ fixing = true; el.currentTime = 1e101; return; }   // webm gravado no navegador não informa a duração: força o fim para descobrir
        dur = el.duration; el.currentTime = clamp(t, 0, Math.max(0, dur - 0.05));
      };
      el.onseeked = () => {
        if (fixing){ fixing = false; dur = el.duration; if (!isFinite(dur)) return fail(); el.currentTime = clamp(t, 0, Math.max(0, dur - 0.05)); return; }
        try {
          const k = Math.min(1, 1280 / Math.max(el.videoWidth, el.videoHeight)), c = document.createElement('canvas');
          c.width = Math.round(el.videoWidth * k); c.height = Math.round(el.videoHeight * k); c.getContext('2d').drawImage(el, 0, 0, c.width, c.height);
          const d = dur, im = new Image(); im.onload = () => res({ im, dur:d }); im.onerror = fail; im.src = c.toDataURL('image/jpeg', .92);
        } catch { fail(); } finally { el.removeAttribute('src'); el.load(); }
      };
      el.src = url;
    });
  }
  const isVideoFile = f => f.type.startsWith('video/') || /\.(mp4|mov|m4v|webm)$/i.test(f.name);
  // vídeos maiores que 1080 (lado menor, ex.: 4K do celular) são reduzidos ao carregar: ficam leves para tocar e exportar
  const MAX_SIDE = 1080;
  function videoDimsOf(file){
    return new Promise(res => {
      const url = URL.createObjectURL(file), el = document.createElement('video'); el.preload = 'metadata';
      const done = r => { URL.revokeObjectURL(url); el.removeAttribute('src'); el.load(); res(r); };
      el.onloadedmetadata = () => done({ w:el.videoWidth, h:el.videoHeight, dur:el.duration }); el.onerror = () => done(null); el.src = url;
    });
  }
  // regrava o vídeo em tempo real num canvas menor (imagem + som); devolve um File novo, ou null se não der
  async function shrinkVideo(file, d, label){
    const mime = vidMime(true); if (!mime) return null;
    const k = MAX_SIDE / Math.min(d.w, d.h), W2 = Math.round(d.w * k / 2) * 2, H2 = Math.round(d.h * k / 2) * 2;
    const url = URL.createObjectURL(file), el = document.createElement('video'); el.playsInline = true; el.preload = 'auto'; el.src = url;
    await new Promise((r, j) => { el.onloadeddata = r; el.onerror = j; }).catch(() => null);
    if (el.readyState < 2){ URL.revokeObjectURL(url); return null; }
    const cv = document.createElement('canvas'); cv.width = W2; cv.height = H2; const x = cv.getContext('2d');
    const stream = cv.captureStream(30); let actx = null;
    try {
      actx = new (window.AudioContext || window.webkitAudioContext)(); await actx.resume().catch(() => {});
      const dest = actx.createMediaStreamDestination(); actx.createMediaElementSource(el).connect(dest);   // só vai para a gravação, não para o alto-falante
      if (dest.stream.getAudioTracks()[0]) stream.addTrack(dest.stream.getAudioTracks()[0]);
    } catch { actx = null; }
    const rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 8_000_000, audioBitsPerSecond: 160_000 }), chunks = [];
    rec.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
    const stopped = new Promise(r => rec.onstop = r);
    let nextAt = performance.now(), ended = false; el.onended = () => { ended = true; };
    rec.start(1000); el.currentTime = 0; await el.play().catch(() => {});
    await new Promise(done => {
      const tick = () => {
        if (ended || el.error){ return done(); }
        x.drawImage(el, 0, 0, W2, H2);
        toast(`${label}Reduzindo para ${W2}×${H2}… ${Math.round(100 * el.currentTime / (d.dur || 1))}% (em tempo real; deixe esta aba aberta)`, 60000);
        nextAt += 1000/30; const wait = nextAt - performance.now(); if (wait < -80) nextAt = performance.now();
        setTimeout(tick, Math.max(0, wait));
      };
      tick();
    });
    x.drawImage(el, 0, 0, W2, H2);
    if (rec.state !== 'inactive') rec.stop();
    await stopped; stream.getTracks().forEach(t => t.stop()); el.pause(); URL.revokeObjectURL(url); if (actx) try { actx.close(); } catch {}
    const ext = mime.includes('mp4') ? 'mp4' : 'webm', blob = new Blob(chunks, { type: mime.split(';')[0] });
    if (!blob.size) return null;
    return new File([blob], file.name.replace(/\.[^.]+$/, '') + `-${MAX_SIDE}.${ext}`, { type:blob.type });
  }
  // vários vídeos de uma vez: entram em ordem (um por story, a partir do atual) e viram clipes; um só vira fundo do story
  async function putVideos(fileList, start){
    const files = [...fileList].filter(isVideoFile).sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric:true }));
    if (!files.length){ toast('Escolha arquivos de vídeo (MP4, MOV ou WebM).'); return; }
    // vídeos acima de 1080: pergunta uma vez se pode reduzir (leva o tempo do vídeo)
    const dims = await Promise.all(files.map(videoDimsOf)), big = files.map((f, n) => dims[n] && Math.min(dims[n].w, dims[n].h) > MAX_SIDE + 8 ? n : -1).filter(n => n >= 0);
    let doShrink = false;
    if (big.length && vidMime(true)){
      const mins = Math.ceil(big.reduce((a, n) => a + (dims[n].dur || 0), 0) / 60);
      doShrink = confirm(`${big.length > 1 ? big.length + ' vídeos têm' : 'Este vídeo tem'} resolução maior que 1080 (ex.: ${dims[big[0]].w}×${dims[big[0]].h}).\n\nReduzir para 1080 deixa mais leve e evita travamentos, mas a conversão roda em tempo real (cerca de ${mins} min no total) e a aba precisa ficar aberta.\n\nOK = reduzir para 1080 · Cancelar = usar o original`);
    }
    let i = start, ok = 0;
    for (let n = 0; n < files.length; n++){
      let f = files[n];
      if (doShrink && big.includes(n)){
        try { const g = await shrinkVideo(f, dims[n], files.length > 1 ? `Vídeo ${n + 1} de ${files.length} · ` : ''); if (g) f = g; else toast(`Não consegui reduzir "${f.name}"; usei o original.`, 3500); }
        catch { toast(`Não consegui reduzir "${f.name}"; usei o original.`, 3500); }
      }
      toast(files.length > 1 ? `Lendo vídeo ${ok + 1} de ${files.length}…` : 'Lendo o vídeo…', 60000);
      const url = URL.createObjectURL(f);
      try {
        const { im, dur } = await grabPoster(url, 0.05);
        while (slides.length <= i) slides.push(newSlide(slides[slides.length-1].bg));
        const sl = slides[i];
        if (isTrio(sl)){ URL.revokeObjectURL(url); toast('Este modelo usa fotos empilhadas; escolha um story normal para o vídeo.'); break; }
        setPhoto(sl, im);
        sl.vid = { file:f, url, name:f.name, dur, start:0, end:0, vol:1, clip: files.length > 1 };
        probeVidAudio(sl.vid); i++; ok++;
      } catch { URL.revokeObjectURL(url); toast(`Não consegui abrir "${f.name}". Tente MP4 (H.264) ou WebM.`); }
    }
    if (!ok) return;
    buildStrip(); fit();
    toast(ok > 1 ? `${ok} vídeos colocados nos stories ${start + 1} a ${start + ok} (como clipes). Veja em 🎬 Vídeo → trilha.` : 'Vídeo colocado. Veja em 🎬 Vídeo → trilha (▶ Prévia).');
  }
  const fileVid = $('#fileVid');
  $('#slideVideoBtn').onclick = () => fileVid.click();
  fileVid.onchange = () => { const fl = [...fileVid.files]; fileVid.value = ''; if (fl.length) putVideos(fl, cur); };
  const vidSet = fn => { const sl = S(); if (!sl.vid) return; fn(sl.vid, sl); render(); syncVidUI(sl); };
  $('#vdStart').oninput = e => vidSet(v => { v.start = clamp(+e.target.value || 0, 0, Math.max(0, v.dur - 0.3)); });
  $('#vdEnd').oninput = e => vidSet(v => { v.end = +e.target.value > 0 ? +e.target.value : 0; });
  $('#vdVol').oninput = e => vidSet(v => { v.vol = clamp(+e.target.value / 100, 0, 1); });
  $('#vdClip').onchange = e => vidSet(v => { v.clip = e.target.checked; });
  $('#vdStart').onchange = async () => { const sl = S(); if (!sl.vid) return; try { const { im } = await grabPoster(sl.vid.url, sl.vid.start || 0.05); sl.img = im; sl.blur = null; buildStrip(); render(); } catch {} };
  $('#vdDel').onclick = () => { const sl = S(); if (!sl.vid) return; checkpoint(); sl.vid = null; render(); syncVidUI(sl); buildStrip(); toastAct('Vídeo tirado (o quadro ficou como foto)', 'Desfazer', undo); };
  function syncPhotoUI(sl){
    const ph = { ...defPh(), ...sl.ph };
    for (const [id, key, fmt] of PH_SLIDERS){
      const el = $('#' + id + 'R');
      if (document.activeElement !== el || +el.value !== ph[key]) el.value = ph[key];
      $('#' + id + 'V').textContent = fmt(ph[key]);
    }
    const fit = fitOf(sl);
    $('#fitContain').classList.toggle('on', fit === 'contain'); $('#fitCover').classList.toggle('on', fit === 'cover');
    $('#flipX').classList.toggle('on', ph.fx < 0); $('#flipY').classList.toggle('on', ph.fy < 0);
  }
  const setFit = f => {
    const all = $('#fitAll').checked, targets = all ? slides.filter(s => s.img || s === S()) : [S()];
    if (all) checkpoint();
    targets.forEach(sl => { const ph = sl.ph || (sl.ph = defPh()); ph.fit = f; ph.s = 1; ph.x = 0; ph.y = 0; });
    if (all){ buildStrip(); toast(`${f === 'cover' ? 'Preencher' : 'Inteira'} aplicado a ${targets.length} ${targets.length > 1 ? 'stories' : 'story'} · Ctrl+Z desfaz`); }
    render();
  };
  $('#fitContain').onclick = () => setFit('contain');
  $('#fitCover').onclick = () => setFit('cover');
  $('#centerBtn').onclick = () => { S().ph.x = 0; S().ph.y = 0; render(); };
  const turn = d => { const ph = S().ph; let r = (ph.rot || 0) + d; r = ((r + 180) % 360 + 360) % 360 - 180; ph.rot = r; render(); };
  $('#rotL90').onclick = () => turn(-90);
  $('#rotR90').onclick = () => turn(90);
  $('#flipX').onclick = () => { S().ph.fx = -(S().ph.fx || 1); render(); };
  $('#flipY').onclick = () => { S().ph.fy = -(S().ph.fy || 1); render(); };
  const ARROWS = ['↖','↑','↗','←','•','→','↙','↓','↘'];
  for (let ay = -1; ay <= 1; ay++) for (let ax = -1; ax <= 1; ax++){
    const b = document.createElement('button'); b.textContent = ARROWS[(ay+1)*3 + ax + 1];
    b.title = ax === 0 && ay === 0 ? 'Centralizar' : 'Encostar a foto nesta borda';
    b.onclick = () => {
      const sl = S(); if (!sl.img) return;
      const R = photoRect(sl);
      sl.ph.x = -ax * (R.bbw - W) / (2*W); sl.ph.y = -ay * (R.bbh - H) / (2*H);
      render();
    };
    $('#anchor').appendChild(b);
  }
  $('#adjAllBtn').onclick = () => {
    const src = S().ph; let n = 0;
    slides.forEach(s => { if (s === S() || !s.img) return;
      Object.assign(s.ph, { fit:src.fit, b:src.b, c:src.c, sat:src.sat, dark:src.dark }); s.blurBg = S().blurBg; n++; });
    buildStrip(); render();
    toast(n ? `Enquadramento, luz e cor copiados para ${n} ${n > 1 ? 'stories' : 'story'} · Ctrl+Z desfaz` : 'Nenhum outro story tem foto ainda');
  };

  // ----- painel lateral (gaveta no celular) / navegação -----
  const side = $('#side'), shade = $('#sideShade');
  // No celular o painel não é mais gaveta: cada ferramenta da barra de baixo abre a sua parte embaixo da foto.
  const mobileMQ = matchMedia('(max-width: 760px), (pointer:coarse) and (max-height: 520px)');
  const TAB_TITLES = { foto:'Foto', texto:'Texto', fundo:'Fundo', stories:'Stories', mais:'Mais opções' };
  let tab = null;
  function setTab(t){
    tab = t || null;
    side.dataset.tab = document.body.dataset.tab = tab || '';
    side.classList.toggle('open', !!tab); document.body.classList.toggle('panel', !!tab);
    $$('.mb[data-tab]').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
    if (tab){ $$('#side details').forEach(d => d.open = true); $('#sideTitle').textContent = TAB_TITLES[tab]; side.scrollTop = 0; }
    requestAnimationFrame(fit);
  }
  const toggleSide = open => {
    if (mobileMQ.matches){ setTab(open ? 'mais' : null); return; }
    side.classList.toggle('open', open); shade.classList.toggle('show', open);
  };
  mobileMQ.addEventListener?.('change', () => { setTab(null); shade.classList.remove('show'); });
  $('#sideClose').onclick = () => setTab(null);
  $$('.mb[data-tab]').forEach(b => b.onclick = () => {
    const t = b.dataset.tab;
    if (tab === t){ setTab(null); return; }
    setTab(t);
    if (t === 'foto' && !S().img && !isTrio(S())) fileOne.click();
  });
  $('#mbStyle').onclick = () => $('#styleBtn').click();
  // ajustes da foto no celular: um chip por ajuste e um controle só
  const slChips = $('#slChips'), sls = $$('#photoAdj .sl');
  const SL_NAMES = ['Zoom', 'Girar', 'Brilho', 'Contraste', 'Saturação', 'Escurecer'];
  const SL_DEF = { zoomR:1, rotR:0, briR:1, conR:1, satR:1, darkR:0 };
  sls.forEach((sl, i) => {
    const c = document.createElement('button'); c.textContent = SL_NAMES[i] || sl.querySelector('label').firstChild.textContent.trim();
    if (sl.classList.contains('nocard')) c.classList.add('nocard');
    c.onclick = () => { sls.forEach(x => x.classList.toggle('cur', x === sl)); $$('#slChips button').forEach(x => x.classList.toggle('on', x === c)); };
    slChips.append(c);
  });
  sls[0].classList.add('cur'); slChips.firstChild.classList.add('on');
  function markChips(){
    sls.forEach((sl, i) => { const r = sl.querySelector('input'); slChips.children[i].classList.toggle('chg', Math.abs(+r.value - (SL_DEF[r.id] ?? +r.value)) > 1e-3); });
  }
  $('#sideBtn').onclick = () => toggleSide(!side.classList.contains('open'));
  shade.onclick = () => toggleSide(false);
  $('#prevBtn').onclick = () => go(cur - 1);
  $('#nextBtn').onclick = () => go(cur + 1);
  $('#newSlideBtn').onclick = () => addSlide();
  // botões da seção "Projeto" (só no celular) repetem os do cabeçalho
  $$('[data-proxy]').forEach(b => b.onclick = () => { toggleSide(false); $('#' + b.dataset.proxy).click(); });
  const formatM = $('#formatM'); formatM.innerHTML = $('#format').innerHTML;
  formatM.onchange = e => { toggleSide(false); $('#format').value = e.target.value; $('#format').dispatchEvent(new Event('change')); };
  addEventListener('dragover', e => e.preventDefault());
  addEventListener('drop', e => {
    e.preventDefault(); if (!e.dataTransfer?.files?.length) return;
    // uma foto solta em cima de um quadro vai para ele; várias entram em ordem a partir do primeiro vazio
    if (isTrio(S()) && e.target === canvas && e.dataTransfer.files.length === 1) panelTarget = panelAt(S(), lp(e).y);
    const dv = [...e.dataTransfer.files].filter(isVideoFile), di = [...e.dataTransfer.files].filter(f => !isVideoFile(f));
    if (dv.length) putVideos(dv, cur);
    if (di.length) putImages(di, cur);
  });
  addEventListener('paste', e => {
    if (editing || $('.modal.open') || /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
    const f = [...(e.clipboardData?.files || [])].filter(f => f.type.startsWith('image/'));
    if (f.length){ putImages(f, cur); return; }
    const t = e.clipboardData?.getData('text') || '';
    if (t.includes('\n')) openScript(t);
  });

  // ================= perfil do modelo "Post" =================
  const STORE_PROF = 'texto-na-foto-perfil';
  let profT, thumbsT;
  function saveProfile(){
    clearTimeout(profT);
    profT = setTimeout(() => { try { localStorage.setItem(STORE_PROF, JSON.stringify({ name:profile.name, handle:profile.handle,
      verified:profile.verified, dark:cardThemeDark, avatar:profile.avatarUrl })); } catch {} }, 400);
  }
  function drawAvatarPreview(){
    const cv = $('#avatarCv'), c = cv.getContext('2d');
    c.clearRect(0, 0, cv.width, cv.height);
    drawAvatar(c, 0, 0, cv.width, POST_THEMES.dark);
  }
  // mudou o perfil: redesenha a tela e todas as miniaturas (o perfil aparece em todos os cards)
  function profileChanged(){
    drawAvatarPreview(); render(); saveProfile();
    clearTimeout(thumbsT); thumbsT = setTimeout(() => slides.forEach((s, i) => (s.card || s.sign) && drawThumb(i)), 200);
  }
  function setAvatarFromCanvas(cv){ profile.avatar = cv; profile.avatarUrl = cv.toDataURL('image/jpeg', .93); }
  async function loadAvatar(file){
    try {
      const im = await readImage(file), n = 512, cv = document.createElement('canvas'); cv.width = cv.height = n;
      const c = cv.getContext('2d'); c.imageSmoothingQuality = 'high'; drawCover(c, im, 0, 0, n, n);
      setAvatarFromCanvas(cv); profileChanged(); toast('Foto de perfil atualizada');
    } catch { toast('Não consegui abrir essa imagem (se for HEIC, converta para JPG)'); }
  }
  $('#avatarBtn').onclick = () => $('#avatarFile').click();
  $('#avatarFile').onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (f) loadAvatar(f); };
  $('#pName').oninput = e => { profile.name = e.target.value; profileChanged(); };
  $('#pHandle').oninput = e => { profile.handle = e.target.value.replace(/\s+/g, ''); profileChanged(); };
  $('#pHandle').onblur = e => { const h = profile.handle.replace(/^@+/, ''); e.target.value = h ? '@' + h : ''; };
  $('#pVerified').onchange = e => { profile.verified = e.target.checked; profileChanged(); };
  $('#pImgSlot').onchange = e => { const sl = S(); sl.cardImg = e.target.checked; if (sl.look === 'revista') applyCard(sl, TEMPLATES.revista); render(); };
  function syncTrioUI(sl){
    const box = $('#trioBtns'), key = cur + ':' + sl.panels.map(q => q.img ? imgId(q.img) : 0).join(',');
    if (box.dataset.k === key) return; box.dataset.k = key;
    box.innerHTML = sl.panels.map((q, i) => `<button class="btn sm" data-pset="${i}">${q.img ? '🔄' : '📷'} Foto ${i + 1}</button>`
      + (q.img ? `<button class="btn sm" data-pdel="${i}" title="Tirar a foto ${i + 1}">✕</button>` : '')).join('');
  }
  $('#trioBtns').onclick = e => {
    const b = e.target.closest('button'), sl = S(); if (!b) return;
    if (b.dataset.pset != null){ panelTarget = +b.dataset.pset; fileOne.click(); }
    else if (b.dataset.pdel != null){ sl.panels[+b.dataset.pdel] = { img:null, x:0, y:0, s:1 }; render(); }
  };
  const setTheme = dark => {
    cardThemeDark = dark;
    slides.forEach(sl => { if (sl.card || (sl.sign && !sl.img)) setBgQuiet(sl, ((sl.look === 'revista' ? REV : POST_THEMES)[dark ? 'dark' : 'light']).bg); });
    profileChanged();
  };
  // cartão/destaque: ao trocar o fundo, o texto padrão acompanha (preto no claro, branco no escuro)
  const SIGN_TEXT = ['#0f0f0f', '#ffffff', '#000000'];
  const BG_TEXT_SWAP = [['#ffffff', ['#000000', '#0f0f0f']], ['#ffc83d', ['#c98500']], ['#ffd60a', ['#b98f00']], ['#ffcc00', ['#b38f00']]];
  function setBgQuiet(sl, c){
    sl.bg = c;
    if (sl.look === 'revista'){   // revista: cada papel (título, explicação, assinatura) pega a cor do tema
      const P = revTheme(sl);
      sl.items.forEach(it => { const r = REV_ROLE[it.role]; if (r && REV_KNOWN.includes(it.color) && !it.color2) it.color = P[r.col]; });
      return;
    }
    if (!sl.card && !sl.sign){   // story comum sem foto: texto branco vira preto no fundo claro (e preto vira branco no escuro)
      if (sl.img) return;
      // pares [cor no fundo escuro, cor no fundo claro]: branco ↔ preto, amarelo claro ↔ amarelo escuro (senão some no branco)
      const dark = lum(hexToRgb(c)) < .5;
      const swap = v => { if (!v) return v; const l = v.toLowerCase(); for (const [d, b] of BG_TEXT_SWAP){ if (dark && b.includes(l)) return d; if (!dark && l === d) return b[0]; } return v; };
      sl.items.forEach(it => {
        if (it.q || it.bg || it.color2) return;   // adesivo de pergunta e textos com caixa ou degradê ficam como estão
        it.color = swap(it.color);
        it.spans?.forEach(z => { z.c = swap(z.c); });
      });
      return;
    }
    const dark = lum(hexToRgb(c)) < .5, t = sl.card ? postTheme(sl).text : dark ? '#ffffff' : '#0f0f0f';
    const known = sl.card ? POST_TEXT : SIGN_TEXT;
    if (sl.sign && sl.img) return;
    sl.items.forEach(it => { if (known.includes(it.color) && !it.color2 && !it.bg) it.color = t; });
  }
  $('#themeLight').onclick = () => setTheme(false);
  $('#themeDark').onclick = () => setTheme(true);
  (function loadProfile(){
    try {
      const d = JSON.parse(localStorage.getItem(STORE_PROF) || 'null'); if (!d) return;
      Object.assign(profile, { name:d.name ?? profile.name, handle:d.handle ?? profile.handle, verified:!!d.verified });
      cardThemeDark = !!d.dark;
      if (d.avatar){ const im = new Image(); im.onload = () => { profile.avatar = im; profile.avatarUrl = d.avatar; drawAvatarPreview(); buildStrip(); render(); }; im.src = d.avatar; }
    } catch {}
  })();
  $('#pName').value = profile.name; $('#pHandle').value = profile.handle ? '@' + profile.handle.replace(/^@+/, '') : ''; $('#pVerified').checked = profile.verified;
  drawAvatarPreview();

  // ================= formato =================
  $('#format').onchange = e => { format = e.target.value; buildStrip(); fit(); };

  // ================= textos =================
  const multi = new Set();   // textos extras selecionados junto com o principal (Shift + clique)
  const selList = () => { if (!selected){ multi.clear(); return []; } const its = S().items; return [selected, ...[...multi].filter(x => x !== selected && its.includes(x))]; };
  function select(it){ multi.clear(); selected = it; render(); }
  function removeItem(it){ S().items = S().items.filter(x => x !== it); multi.delete(it); if (selected === it) selected = null; render(); }
  function removeItems(list){ checkpoint(); list.forEach(removeItem); }
  const undoAvisoItens = n => toastAct(n > 1 ? `${n} textos apagados` : 'Texto apagado', 'Desfazer', undo);
  function dupItems(list){
    const sl = S(), copies = list.map(it => { const c = JSON.parse(JSON.stringify(it)); c.x = clamp(it.x + .03, .02, .98); c.y = clamp(it.y + .02, .02, .98); return c; });
    sl.items.push(...copies); multi.clear(); selected = copies[0]; copies.slice(1).forEach(c => multi.add(c)); render();
  }
  function newText(x, y, band){
    const sl = S(), it = { ...baseItem(), x, y, ...lastStyle };
    if (isTrio(sl)){   // fotos empilhadas: texto embaixo da foto tocada, no estilo dos outros
      const ref = sl.items[sl.items.length - 1];
      Object.assign(it, { font: ref?.font || 'jakarta', color:'#ffffff', color2:null, size: ref?.size || .033, align:'center', bg:0, shape:'linhas', rot:0,
                          band: band ?? panelAt(sl, y * H) });
    }
    if (sl.card){   // no cartão: novo parágrafo no fim, com o estilo do texto do post
      const ref = sl.items[sl.items.length - 1];
      Object.assign(it, { font: ref?.font || 'simples', color: ref && !ref.color2 ? ref.color : postTheme(sl).text, color2:null,
                          size: ref?.size || .042, align:'left', bg:0, shape:'linhas', rot:0 });
      if (sl.look === 'revista'){ it.role = 'body'; styleRevItem(sl, it); }
    }
    sl.items.push(it); openEditor(it);
  }
  $('#addBtn').onclick = () => newText(0.5, 0.5);
  // caixa de perguntas: adesivo com a pergunta e caixas de resposta (empilhadas embaixo do último texto)
  function bottomOfTexts(sl){
    let b = 0; for (const it of sl.items){ const L = layout(ctx, it); b = Math.max(b, it.y*H + (L.boxH/2 + L.padY) * Math.abs(Math.cos(it.rot))); }
    return b;
  }
  $('#addQBtn').onclick = () => {
    const sl = S(), it = { ...baseItem(), q:true, font:'leve', color:'#34373d', size:.036, align:'center', x:.5 };
    it.text = ' '; const h = layout(ctx, it).boxH; it.text = '';
    it.y = clamp((H * (H / W > 1.6 ? .085 : .06) + h/2) / H, .05, .5);
    sl.items.push(it); openEditor(it);
  };
  $('#addABtn').onclick = () => {
    const sl = S(), ref = [...sl.items].reverse().find(it => !it.q && it.bg);
    const it = { ...baseItem(), font: ref?.font || 'mono', color: ref ? ref.color : '#000000', bg:1, shape: ref?.shape || 'bloco', align: ref?.align || 'center', size: ref?.size || .046, x:.5 };
    it.text = 'Hg'; const L0 = layout(ctx, it), h = L0.boxH + 2*L0.padY; it.text = '';
    const b = sl.items.length ? bottomOfTexts(sl) : H/2 - h/2;
    it.y = clamp((b + (sl.items.some(x => x.q) && !ref ? H*.045 : H*.007) + h/2) / H, .05, .95);
    sl.items.push(it); openEditor(it);
  };
  $('#delTextBtn').onclick = () => { const l = selList(); if (l.length){ removeItems(l); undoAvisoItens(l.length); } };

  function hit(p){
    const items = S().items;
    for (let i = items.length - 1; i >= 0; i--){
      const it = items[i], L = layout(ctx, it);
      const dx = p.x - it.x*W, dy = p.y - it.y*H, cs = Math.cos(-it.rot), sn = Math.sin(-it.rot);
      const lx = dx*cs - dy*sn, ly = dx*sn + dy*cs, tol = 8/cssScale;
      if (Math.abs(lx) <= L.colW/2 + L.padX + tol && Math.abs(ly) <= L.boxH/2 + L.padY + tol) return it;
    }
    return null;
  }

  // ================= gestos =================
  const ptrs = new Map(); let g = null;
  const lp = e => { const r = canvas.getBoundingClientRect();
    return { x:(e.clientX - r.left)/r.width*W, y:(e.clientY - r.top)/r.height*H, cx:e.clientX, cy:e.clientY }; };
  function overTrash(x, y){ const r = trash.getBoundingClientRect(); return x > r.left-20 && x < r.right+20 && y > r.top-20 && y < r.bottom+20; }

  canvas.addEventListener('pointerdown', e => {
    canvas.setPointerCapture(e.pointerId);
    const p = lp(e); ptrs.set(e.pointerId, p);
    const sl = S();
    if (ptrs.size === 1 && !editing && logoHit(p)){   // a logo fica por cima de tudo: arrastar move a logo
      g = { t:'logo', p0:p, x0:logo.x, y0:logo.y }; logoDrag = true; selected = null; multi.clear(); render(); return;
    }
    if (ptrs.size === 1){
      const it = hit(p);
      if (it && e.shiftKey && !editing){   // Shift + clique: junta ou tira um texto da seleção
        if (!selected) select(it);
        else if (it === selected){ if (multi.size){ selected = [...multi][0]; multi.delete(selected); } }
        else multi.has(it) ? multi.delete(it) : multi.add(it);
        render(); g = { t:'idle' }; return;
      }
      if (it){ const group = selected && multi.size && (it === selected || multi.has(it)) ? selList() : null;
               if (!group){ if (!sl.card){ sl.items.splice(sl.items.indexOf(it), 1); sl.items.push(it); }   // no cartão a ordem dos parágrafos importa
                            var wasSel = selected === it; select(it); }
               g = { t:'drag', it, p0:p, x0:it.x, y0:it.y, moved:false, wasSel: group ? false : wasSel,
                     group: group ? group.map(o => ({ o, x0:o.x, y0:o.y })) : null }; }
      else g = { t:'empty', p0:p, moved:false, hadSel:!!selected, ph0:{ ...sl.ph },
                 pi: isTrio(sl) ? panelAt(sl, p.y) : -1, pp0: isTrio(sl) ? { ...(sl.panels?.[panelAt(sl, p.y)] || {}) } : null,
                 inImg: !!(sl.card && inRect(p, sl._card?.img)), inAvatar: !!(sl.card && inRect(p, sl._card?.avatar)) };
    } else if (ptrs.size === 2){
      const it = g?.it || selected;
      trash.classList.remove('show','hot'); guide = null;
      const [a, b] = [...ptrs.values()];
      const base = { d0:Math.hypot(b.x-a.x, b.y-a.y), a0:Math.atan2(b.y-a.y, b.x-a.x), c0:{ x:(a.x+b.x)/2, y:(a.y+b.y)/2 } };
      if (it) g = { t:'pinch', it, ...base, s0:it.size, r0:it.rot, x0:it.x, y0:it.y };
      else if (isTrio(sl) && sl.panels?.[g?.pi ?? -1]?.img) g = { t:'tpinch', ...base, pi:g.pi, s0:sl.panels[g.pi].s };
      else if (sl.img) g = { t:'ppinch', ...base, s0:sl.ph.s, x0:sl.ph.x, y0:sl.ph.y, r0:sl.ph.rot || 0 };
      else g = { t:'idle' };
    }
  });

  canvas.addEventListener('pointermove', e => {
    const p = lp(e);
    if (!ptrs.has(e.pointerId)){
      if (e.pointerType !== 'mouse') return;
      const sl = S(), C = sl._card;
      canvas.style.cursor = logoHit(p) ? 'grab' : hit(p) ? 'grab'
        : isTrio(sl) ? (sl.panels?.[panelAt(sl, p.y)]?.img ? 'move' : 'pointer')
        : sl.card ? (inRect(p, C?.avatar) || (inRect(p, C?.img) && !sl.img) ? 'pointer' : inRect(p, C?.img) ? 'move' : 'text')
        : (sl.img ? 'move' : 'text');
      return;
    }
    ptrs.set(e.pointerId, p);
    if (!g) return;
    const sl = S();
    if (g.t === 'logo'){ logo.x = clamp(g.x0 + (p.x - g.p0.x)/W, 0, 1); logo.y = clamp(g.y0 + (p.y - g.p0.y)/H, 0, 1); canvas.style.cursor = 'grabbing'; render(); return; }
    if (g.t === 'drag'){
      if (!g.moved && Math.hypot(p.cx - g.p0.cx, p.cy - g.p0.cy) > 5){ g.moved = true; trash.classList.add('show'); }
      if (!g.moved) return;
      let x = g.x0 + (p.x - g.p0.x)/W, y = g.y0 + (p.y - g.p0.y)/H;
      guide = { x: Math.abs(x - .5) < .012, y: Math.abs(y - .5) < .012 };
      if (guide.x) x = .5; if (guide.y) y = .5;
      if (sl.card || isTrio(sl)){ guide = null; cardDrag = g.it; }
      g.it.x = x; g.it.y = y;
      if (g.group) g.group.forEach(m => { if (m.o !== g.it){ m.o.x = m.x0 + (x - g.x0); m.o.y = m.y0 + (y - g.y0); } });
      g.over = overTrash(p.cx, p.cy); trash.classList.toggle('hot', g.over);
      canvas.style.cursor = 'grabbing'; render();
    } else if ((g.t === 'pinch' || g.t === 'ppinch') && ptrs.size >= 2){
      const [a, b] = [...ptrs.values()];
      const k = Math.hypot(b.x-a.x, b.y-a.y) / g.d0, cx = (a.x+b.x)/2, cy = (a.y+b.y)/2;
      if (g.t === 'pinch'){
        let r = g.r0 + Math.atan2(b.y-a.y, b.x-a.x) - g.a0; const n = Math.atan2(Math.sin(r), Math.cos(r));
        if (Math.abs(n) < 0.05) r -= n;   // "gruda" na horizontal
        g.it.size = clamp(g.s0 * k, 0.015, 0.4); g.it.rot = r;
        g.it.x = g.x0 + (cx - g.c0.x)/W; g.it.y = g.y0 + (cy - g.c0.y)/H;
      } else {
        sl.ph.s = clamp(g.s0 * k, 0.2, 5); sl.ph.x = g.x0 + (cx - g.c0.x)/W; sl.ph.y = g.y0 + (cy - g.c0.y)/H;
        let r = g.r0 + (Math.atan2(b.y-a.y, b.x-a.x) - g.a0) * 180/Math.PI;
        r = ((r + 180) % 360 + 360) % 360 - 180; const near = Math.round(r/90)*90;
        sl.ph.rot = Math.abs(r - near) < 3 ? near : r;   // "gruda" em 0°/90°
      }
      render();
    } else if (g.t === 'tpinch' && ptrs.size >= 2){
      const [a, b] = [...ptrs.values()];
      sl.panels[g.pi].s = clamp(g.s0 * Math.hypot(b.x-a.x, b.y-a.y) / g.d0, 1, 5); render();
    } else if (g.t === 'empty'){
      if (!g.moved && Math.hypot(p.cx - g.p0.cx, p.cy - g.p0.cy) > 5) g.moved = true;
      const q = isTrio(sl) ? sl.panels?.[g.pi] : null;
      if (g.moved && q?.img){ q.x = g.pp0.x + (p.x - g.p0.x)/W; q.y = g.pp0.y + (p.y - g.p0.y)/H; render(); }   // enquadra a foto do quadro
      else if (g.moved && sl.img && !isTrio(sl) && (!sl.card || g.inImg)){ sl.ph.x = g.ph0.x + (p.x - g.p0.x)/W; sl.ph.y = g.ph0.y + (p.y - g.p0.y)/H; render(); }
    }
  });

  function up(e){
    if (!ptrs.has(e.pointerId)) return;
    ptrs.delete(e.pointerId);
    const ok = e.type === 'pointerup';
    if (g?.t === 'logo'){ logoDrag = false; g = null; }
    else if (g?.t === 'drag'){
      trash.classList.remove('show','hot'); guide = null;
      if (g.moved && g.over){ const l = g.group ? g.group.map(m => m.o) : [g.it]; removeItems(l); undoAvisoItens(l.length); }
      else if (!g.moved && ok && g.wasSel) openEditor(g.it);
      else if (!g.moved && ok && g.group) select(g.it);   // 1º clique seleciona (Delete apaga direto); clicar de novo abre o editor
      else if (g.moved && S().card) S().items.sort((a, b) => a.y - b.y);   // soltou no meio de outros parágrafos: muda a ordem
      else if (g.moved && isTrio(S())) g.it.band = panelAt(S(), g.it.y * H);   // soltou em outra foto: o texto muda de foto
      cardDrag = null; g = null;
    } else if (g?.t === 'empty'){
      if (!g.moved && ok){
        if (isTrio(S()) && g.pi >= 0){
          if (!S().panels?.[g.pi]?.img){ panelTarget = g.pi; fileOne.click(); }
          else if (g.hadSel) select(null); else newText(.5, .5, g.pi);
        }
        else if (g.inAvatar) $('#avatarFile').click();
        else if (g.inImg && !S().img) fileOne.click();
        else if (g.inImg) select(null);
        else if (g.hadSel) select(null); else newText(g.p0.x/W, g.p0.y/H);
      }
      g = null;
    }
    if (ptrs.size === 0) g = null;
    render();
  }
  canvas.addEventListener('pointerup', up);
  canvas.addEventListener('pointercancel', up);

  canvas.addEventListener('wheel', e => {
    const p = lp(e), it = hit(p) || selected, sl = S();
    if (logoHit(p)){ e.preventDefault(); logo.size = clamp(logo.size * Math.exp(-e.deltaY * 0.0015), .03, .8); syncLogoUI(); render(); return; }   // roda sobre a logo: tamanho
    if (sl.card && !it && !inRect(p, sl._card?.img)) return;   // no cartão, a roda só dá zoom dentro do quadro da imagem
    if (isTrio(sl) && !it){
      const q = sl.panels?.[panelAt(sl, p.y)]; if (!q?.img) return;
      e.preventDefault(); q.s = clamp(q.s * Math.exp(-e.deltaY * 0.0015), 1, 5); render(); return;
    }
    if (it){
      e.preventDefault(); selected = it;
      if (e.shiftKey || e.altKey) it.rot += (e.deltaY || e.deltaX) * 0.003;
      else it.size = clamp(it.size * Math.exp(-e.deltaY * 0.0015), 0.015, 0.4);
    } else if (sl.img){
      e.preventDefault();
      if (e.shiftKey || e.altKey){ let r = (sl.ph.rot || 0) + (e.deltaY || e.deltaX) * 0.08; sl.ph.rot = ((r + 180) % 360 + 360) % 360 - 180; }
      else sl.ph.s = clamp(sl.ph.s * Math.exp(-e.deltaY * 0.0015), 0.2, 5);
    }
    else return;
    render();
  }, { passive:false });

  addEventListener('keydown', e => {
    if (editing){
      if (e.key === 'Escape' || (e.key === 'Enter' && (e.ctrlKey || e.metaKey))){ e.preventDefault(); closeEditor(); }
      return;
    }
    if ($('.modal.open')){
      if (e.key === 'Escape') closeModals();
      // espaço no vídeo: toca/pausa a prévia na trilha
      else if (e.key === ' ' && $('#videoModal.open') && !/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) && !vjob){
        e.preventDefault(); document.activeElement?.blur?.(); plToggle();
      }
      return;
    }
    if (boardOn()){ if (e.key === 'Escape' && !/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) closeBoard(); return; }
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    const mod = e.ctrlKey || e.metaKey, k = e.key.toLowerCase();
    // story com vídeo: I marca a entrada, O marca a saída (no ponto em que o player está), Espaço toca o trecho
    if (!mod && !e.altKey && S()?.vid){
      if (k === 'i' || k === 'o'){ e.preventDefault(); vdMarkIO(k); return; }
      if (e.key === ' '){ e.preventDefault(); document.activeElement?.blur?.(); $('#vdPlay').click(); return; }
    }
    if (mod && k === 'z'){ e.preventDefault(); e.shiftKey ? redo() : undo(); return; }
    if (mod && k === 'y'){ e.preventDefault(); redo(); return; }
    if (e.key === 'Escape' && pickMode){ exitPick(); return; }
    if (selected && !mod && e.key.startsWith('Arrow')){   // com texto selecionado, as setas o movem (Shift = passo maior)
      e.preventDefault();
      const st = (e.shiftKey ? 20 : 2), dx = e.key === 'ArrowLeft' ? -st : e.key === 'ArrowRight' ? st : 0, dy = e.key === 'ArrowUp' ? -st : e.key === 'ArrowDown' ? st : 0;
      selList().forEach(it => { it.x = clamp(it.x + dx / W, 0, 1); it.y = clamp(it.y + dy / H, 0, 1); });
      render(); return;
    }
    if (e.key === 'ArrowRight'){ go(cur + 1); return; }
    if (e.key === 'ArrowLeft'){ go(cur - 1); return; }
    if (mod && k === 'd' && selected){ e.preventDefault(); dupItems(selList()); return; }
    if (!selected){
      // sem texto selecionado: Delete apaga o(s) story(s) selecionado(s) na faixa de miniaturas
      if (e.key === 'Delete' || e.key === 'Backspace'){
        e.preventDefault();
        if (pickMode){ if (picked.size) $('#pickDel').click(); } else $('#delSlideBtn').click();
      }
      return;
    }
    if (e.key === 'Delete' || e.key === 'Backspace'){ e.preventDefault(); const l = selList(); removeItems(l); undoAvisoItens(l.length); }
    else if (e.key === 'Enter'){ e.preventDefault(); openEditor(selected); }
  });

  // ================= desfazer / refazer =================
  // Uma "foto" do projeto é guardada sempre que algo muda e a tela fica parada (sem dedo/mouse pressionado e fora do modo de edição).
  const hist = []; let hIdx = -1, commitT, imgSeq = 0;
  const imgId = im => im ? (im._hid ||= ++imgSeq) : 0;
  function snap(){ return { format, cur, logo: logo ? { ...logo } : null, slides: slides.map(s => ({ img:s.img, vid:s.vid ? { ...s.vid } : null, dur:s.dur || 0, bg:s.bg, note:s.note, ph:{ ...s.ph }, blurBg:s.blurBg, card:!!s.card, cardImg:!!s.cardImg, sign:!!s.sign, look:s.look, np:s.np, fade:s.fade, panels:copyPanels(s.panels), items:JSON.parse(JSON.stringify(s.items)) })) }; }
  const keyOf = st => JSON.stringify([st.format, st.logo ? [imgId(st.logo.img), st.logo.x, st.logo.y, st.logo.size, st.logo.opacity] : 0, st.slides.map(s => [imgId(s.img), s.dur || 0, s.vid ? [s.vid.url, s.vid.start, s.vid.end, s.vid.vol, s.vid.clip] : 0, s.bg, s.note, s.ph, s.blurBg, s.card, s.cardImg, s.sign, s.look, s.np, s.fade, (s.panels || []).map(q => [imgId(q.img), q.x, q.y, q.s]), s.items])]);
  function commit(){
    if (editing || ptrs.size) return;
    const st = snap(), k = keyOf(st);
    if (hIdx >= 0 && hist[hIdx].k === k) return;
    hist.splice(hIdx + 1); hist.push({ s:st, k });
    if (hist.length > 150) hist.shift();
    hIdx = hist.length - 1; updateUndoUI();
  }
  function scheduleCommit(){ clearTimeout(commitT); commitT = setTimeout(commit, 350); }
  const checkpoint = () => { clearTimeout(commitT); commit(); };   // guarda o estado de agora antes de uma exclusão, para o "Desfazer" voltar exatamente a ele
  function applySnap(st, at){
    format = st.format; logo = st.logo ? { ...st.logo } : null; syncLogoUI();
    slides = st.slides.map(s => Object.assign(newSlide(s.bg), { img:s.img, vid:s.vid ? { ...s.vid } : null, dur:s.dur || 0, note:s.note, ph:{ ...s.ph }, blurBg:s.blurBg, card:s.card, cardImg:s.cardImg, sign:s.sign, look:s.look, np:s.np, fade:s.fade, panels:copyPanels(s.panels), items:JSON.parse(JSON.stringify(s.items)) }));
    cur = clamp(at, 0, slides.length - 1); selected = null; $('#format').value = format;
    exitPick(); buildStrip(); fit();
  }
  function undo(){
    if (editing) closeEditor();
    clearTimeout(commitT); commit();
    if (hIdx <= 0){ toast('Nada para desfazer'); return; }
    const at = hist[hIdx].s.cur; hIdx--; applySnap(hist[hIdx].s, at); updateUndoUI(); toast('↶ Desfeito', 1200);
  }
  function redo(){
    if (hIdx >= hist.length - 1){ toast('Nada para refazer'); return; }
    hIdx++; applySnap(hist[hIdx].s, hist[hIdx].s.cur); updateUndoUI(); toast('↷ Refeito', 1200);
  }
  function updateUndoUI(){ $('#undoBtn').disabled = hIdx <= 0; $('#redoBtn').disabled = hIdx >= hist.length - 1; }
  $('#undoBtn').onclick = undo; $('#redoBtn').onclick = redo;

  // ================= modo de edição (igual aos Stories) =================
  const alignSVG = a => {
    const ln = (y, w) => { if (a === 'justify') w = y === 18 ? 9 : 16; const x = a === 'left' || a === 'justify' ? 4 : a === 'right' ? 20 - w : 12 - w/2; return `<path d="M${x} ${y}h${w}"/>`; };
    return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">${ln(6,16)}${ln(10,10)}${ln(14,16)}${ln(18,10)}</svg>`;
  };
  const SHAPES = ['linhas','bloco','faixa'];
  const shapeSVG = s => `<svg width="22" height="22" viewBox="0 0 24 24" fill="#fff">${
    s === 'linhas' ? '<rect x="4" y="5" width="16" height="6" rx="2.5"/><rect x="7" y="13" width="10" height="6" rx="2.5"/>'
    : s === 'bloco' ? '<rect x="5" y="5" width="14" height="14"/>' : '<rect x="1" y="7" width="22" height="10"/>'}</svg>`;
  const fontsRow = $('#fonts'), colorsRow = $('#colors');
  for (const [k, f] of Object.entries(FONTS)){
    const b = document.createElement('button'); b.className = 'chip'; b.dataset.font = k; b.textContent = f.label;
    b.style.fontFamily = f.family; b.style.fontWeight = f.weight; b.style.fontStyle = f.style || 'normal';
    b.onclick = () => { editing.font = k; syncEditor(); };
    fontsRow.appendChild(b);
  }
  // com um trecho selecionado, a cor vai só para ele; sem seleção, vai para o texto todo
  let selRange = null;
  function setColor(c){
    if (selRange){ paintSpan(editing, selRange.s, selRange.e, c); return; }
    if (editing.color2 && editSlot === 1) editing.color2 = c; else editing.color = c;
  }
  function readSel(){
    if (!editing || document.activeElement !== ta) return;      // ao tocar num botão a caixa perde o foco: guarda a última seleção
    const s = ta.selectionStart, e = ta.selectionEnd;
    selRange = e > s ? { s, e } : null; updateSpanUI();
  }
  ['select', 'keyup', 'mouseup', 'touchend'].forEach(ev => ta.addEventListener(ev, readSel));
  document.addEventListener('selectionchange', readSel);
  function updateSpanUI(){
    if (!editing) return;
    const has = !!editing.spans?.length, tip = $('#spanTip');
    tip.classList.toggle('on', !!selRange);
    tip.textContent = selRange ? `🎯 Cor só no trecho selecionado (${selRange.e - selRange.s} letras)`
      : coarse ? 'Dica: selecione um trecho do texto para pintar só ele' : 'Dica: selecione um trecho do texto (arrastando o mouse) para pintar só ele';
    const hasC = !!editing.spans?.some(z => z.c);
    $('#spanClear').hidden = !selRange || !hasC;
    $('#spanAll').hidden = !!selRange || !has;
    $('#spanBold').hidden = !selRange;
    if (selRange){
      const allB = [...Array(selRange.e - selRange.s).keys()].every(k => editing.spans?.some(z => z.b && z.s <= selRange.s + k && selRange.s + k < z.e));
      $('#spanBold').classList.toggle('on', allB); $('#spanBold').dataset.on = allB ? '1' : '';
    }
  }
  ['mousedown', 'pointerdown'].forEach(ev => $('#spanBold').addEventListener(ev, e => e.preventDefault()));   // não tira a seleção do texto
  $('#spanBold').onclick = () => { if (selRange){ boldSpan(editing, selRange.s, selRange.e, !$('#spanBold').dataset.on); syncEditor(); updateSpanUI(); } };
  $('#spanClear').onclick = () => { if (selRange){ paintSpan(editing, selRange.s, selRange.e, null); syncEditor(); } };
  $('#spanAll').onclick = () => { editing.spans = []; syncEditor(); };   // tira cores e negritos de trecho
  for (const c of COLORS){
    const b = document.createElement('button'); b.className = 'sw'; b.style.background = c; b.dataset.color = c;
    b.onclick = () => { setColor(c); syncEditor(); };
    colorsRow.appendChild(b);
  }
  // no computador, clicar numa cor não tira o foco (a seleção continua visível)
  colorsRow.addEventListener('mousedown', e => { if (e.target.closest('button')) e.preventDefault(); });
  $('#spanRow').addEventListener('mousedown', e => { if (e.target.closest('button')) e.preventDefault(); });
  const custom = document.createElement('label'); custom.className = 'sw custom'; custom.title = 'Outra cor';
  custom.innerHTML = '<input type="color" value="#ff66cc">';
  custom.querySelector('input').oninput = e => { setColor(e.target.value); syncEditor(false); };
  colorsRow.appendChild(custom);
  for (const [a, b] of GRADS){
    const btn = document.createElement('button'); btn.className = 'sw'; btn.style.background = `linear-gradient(90deg,${a},${b})`;
    btn.title = 'Degradê pronto';
    btn.onclick = () => { editing.color = a; editing.color2 = b; syncEditor(); };
    $('#gradPresets').appendChild(btn);
  }
  $$('.slot').forEach(b => b.onclick = () => { editSlot = +b.dataset.slot; syncEditor(); });
  $('#dirBtn').onclick = () => { editing.gdir = editing.gdir === 'v' ? 'h' : 'v'; syncEditor(); };
  $('#gradBtn').onclick = () => {
    if (editing.color2){ editing.color2 = null; editSlot = 0; }
    else {
      const pre = GRADS.find(([a]) => a === editing.color);
      editing.color2 = pre ? pre[1] : (editing.color === '#ffffff' ? '#ff2d55' : '#ffffff');
      editSlot = 1;
    }
    syncEditor();
  };
  $('#alignBtn').onclick = () => { const o = ['center','left','right','justify']; editing.align = o[(o.indexOf(editing.align)+1) % 4]; syncEditor(); };
  $('#qhIn').addEventListener('input', e => { if (editing?.q){ editing.qh = e.target.value; render(); } });
  $('#qhIn').addEventListener('keydown', e => { if (e.key === 'Enter'){ e.preventDefault(); ta.focus(); } });
  // caixinhas de pergunta: a mesma cor (e o mesmo título) em todas as do carrossel, de uma vez
  const Q_COLORS = ['#ee1b6c', '#f2424e', '#ff7a00', '#f5b400', '#1f9d55', '#0a84ff', '#8a3ab9', '#34373d', '#000000'];
  const eachQ = fn => slides.forEach(sl => sl.items.forEach(it => { if (it.q) fn(it); }));
  function setAllQColor(c){
    let n = 0; eachQ(it => { it.color = c; it.color2 = null; n++; });
    syncEditor(false); render(); buildStrip();
    toast(n > 1 ? `Cor aplicada nas ${n} caixinhas` : 'Cor da caixinha trocada');
  }
  $('#qColors').innerHTML = Q_COLORS.map(c => `<button class="qsw" data-qc="${c}" style="background:${c}" title="${c}"></button>`).join('');
  $('#qColors').addEventListener('pointerdown', e => e.preventDefault());   // não tira o foco do texto
  $('#qColors').onclick = e => { const b = e.target.closest('[data-qc]'); if (b && editing?.q) setAllQColor(b.dataset.qc); };
  $('#qcPick').addEventListener('change', e => { if (editing?.q) setAllQColor(e.target.value); });
  $('#qhAll').addEventListener('pointerdown', e => e.preventDefault());
  $('#qhAll').onclick = () => {
    if (!editing?.q) return;
    const t = editing.qh || Q_HEAD; let n = 0;
    eachQ(it => { it.qh = t; n++; });
    render(); buildStrip(); toast(n > 1 ? `Título aplicado nas ${n} caixinhas` : 'Só há esta caixinha');
  };
  $('#bgBtn').onclick = () => { editing.bg = (editing.bg + 1) % 3; syncEditor(); };
  $('#shapeBtn').onclick = () => { editing.shape = SHAPES[(SHAPES.indexOf(editing.shape || 'linhas') + 1) % 3]; syncEditor(); };
  $('#size').oninput = e => { editing.size = +e.target.value; syncEditor(false); };
  $('#doneBtn').onclick = closeEditor;
  editorEl.addEventListener('click', e => { if (e.target === editorEl || e.target.id === 'ed-mid') closeEditor(); });
  let taPrev = '';
  ta.addEventListener('input', () => { shiftSpans(editing, taPrev, ta.value); taPrev = ta.value; readSel(); layoutTA(); render(); });

  function openEditor(it){
    editing = it; selected = it; ta.value = taPrev = it.text; editSlot = 0; selRange = null;
    editorEl.classList.add('open');
    fitEditorToViewport();
    syncEditor();
    requestAnimationFrame(() => { ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); });
  }
  // Teclado virtual: o editor ocupa só a parte visível da tela, para as fontes e cores não ficarem escondidas atrás do teclado.
  const vv = window.visualViewport;
  function fitEditorToViewport(){
    if (!vv || !coarse) return;
    if (!editing){ editorEl.style.top = editorEl.style.height = editorEl.style.bottom = ''; return; }
    Object.assign(editorEl.style, { top: vv.offsetTop + 'px', height: vv.height + 'px', bottom: 'auto' });
    layoutTA(); render();
  }
  if (vv){ vv.addEventListener('resize', fitEditorToViewport); vv.addEventListener('scroll', fitEditorToViewport); }
  function closeEditor(){
    if (!editing) return;
    const it = editing; editing = null; selected = null;
    it.text = ta.value.replace(/\s+$/, ''); selRange = null;
    if (it.spans){ it.spans = it.spans.map(z => ({ ...z, e: Math.min(z.e, it.text.length) })).filter(z => z.e > z.s); if (!it.spans.length) delete it.spans; }
    editorEl.classList.remove('open'); ta.blur(); fitEditorToViewport();
    if (!it.text.trim()) removeItem(it);
    else if (!it.q) lastStyle = { font:it.font, color:it.color, color2:it.color2, gdir:it.gdir || 'h', bg:it.bg, shape:it.shape || 'linhas', align:it.align };
    render();
  }
  function syncEditor(refocus = true){
    const it = editing; if (!it) return;
    const grad = !!it.color2; if (!grad) editSlot = 0;
    updateSpanUI();
    const selSpan = selRange && it.spans?.find(z => z.s <= selRange.s && z.e >= selRange.e);
    const active = selRange ? (selSpan ? selSpan.c : null) : grad && editSlot === 1 ? it.color2 : it.color;
    fontsRow.querySelectorAll('.chip').forEach(b => b.classList.toggle('on', b.dataset.font === it.font));
    colorsRow.querySelectorAll('.sw[data-color]').forEach(b => b.classList.toggle('on', b.dataset.color === active));
    custom.classList.toggle('on', !!active && !COLORS.includes(active));
    $('#gradBtn').classList.toggle('on', grad); $('#gradRow').hidden = !grad;
    $$('.slot').forEach(b => { const k = +b.dataset.slot; b.classList.toggle('on', k === editSlot); b.querySelector('i').style.background = k ? (it.color2 || '#fff') : it.color; });
    $('#dirBtn').textContent = it.gdir === 'v' ? '↕ Vertical' : '↔ Horizontal';
    $('#alignBtn').innerHTML = alignSVG(it.align); $('#alignBtn').hidden = !!it.q;   // adesivo de pergunta: sempre centralizado
    $('#alignBtn').title = 'Alinhamento: ' + ({ center:'centralizado', left:'à esquerda', right:'à direita', justify:'justificado' }[it.align] || '') + ' (toque para trocar)';
    $('#bgBtn').firstElementChild.className = 'bgicon m' + it.bg;
    $('#shapeBtn').hidden = !it.bg || !!it.q; $('#shapeBtn').innerHTML = shapeSVG(it.shape || 'linhas');
    $('#bgBtn').hidden = $('#gradBtn').hidden = !!it.q;
    $('#qcRow').hidden = !it.q;
    if (it.q){ $$('#qColors .qsw').forEach(b => b.classList.toggle('on', b.dataset.qc === it.color)); $('#qcPick').value = /^#[0-9a-f]{6}$/i.test(it.color) ? it.color : '#ee1b6c'; }
    $('#qhRow').hidden = !it.q; if (it.q && document.activeElement !== $('#qhIn')) $('#qhIn').value = it.qh || Q_HEAD;
    $('#size').value = it.size;
    layoutTA(); render();
    if (refocus && !coarse) ta.focus();
  }
  // A caixa de texto real fica invisível por cima da prévia desenhada no canvas: o cursor fica no lugar certo e o visual é o final.
  function layoutTA(){
    const it = editing; if (!it) return;
    const f = FONTS[it.font], k = cssScale, fs = it.size * W * k, fill = palette(it).fill[0];
    const L = layout(ctx, { ...it, text: ta.value });
    const width = ta.value.trim() || it.q ? (L.colW + 2*L.padX) * k + 3 : (MAXW*W + 2*L.padX) * k;
    Object.assign(ta.style, {
      fontFamily: f.family, fontWeight: f.weight, fontStyle: f.style || 'normal', fontSize: fs + 'px', lineHeight: (fs*f.lh) + 'px',
      letterSpacing: (f.spacing*fs) + 'px', textTransform: f.upper ? 'uppercase' : 'none', textAlign: it.q ? 'center' : it.align,
      // no adesivo de pergunta, o texto começa embaixo da faixa do título
      padding: L.q ? `${(L.q.hdr + L.q.padT)*k}px ${L.padX*k}px ${L.q.padB*k}px` : `${L.padY*k}px ${L.padX*k}px`,
      width: width + 'px', caretColor: L.q ? qTextColor(it) : fill,
    });
    ta.style.height = 'auto'; ta.style.height = ta.scrollHeight + 'px';
  }
  function drawPreview(){
    const dpr = window.devicePixelRatio || 1, r = editorEl.getBoundingClientRect();
    const cw = Math.round(r.width*dpr), ch = Math.round(r.height*dpr);
    if (pv.width !== cw || pv.height !== ch){ pv.width = cw; pv.height = ch; }
    pctx.setTransform(1,0,0,1,0,0); pctx.clearRect(0, 0, cw, ch);
    const t = ta.getBoundingClientRect(), k = dpr * cssScale;
    pctx.setTransform(k, 0, 0, k, 0, 0);
    const cx = (t.left - r.left + t.width/2)/cssScale, cy = (t.top - r.top + t.height/2)/cssScale;
    if (S().card){   // no cartão "Post": mostra o texto sobre a cor do cartão, para dar para ler
      const pw = t.width/cssScale + W*.04, ph = t.height/cssScale + W*.03;
      pctx.fillStyle = S().bg; pctx.beginPath(); rr(pctx, cx - pw/2, cy - ph/2, pw, ph, W*.025); pctx.fill();
      flatText = true;
    } else flatText = !S().img && !isTrio(S());
    drawItem(pctx, { ...editing, text: ta.value }, cx, cy, 0, k);
    flatText = false;
  }

  // ================= roteiro: leitura =================
  const H1 = /^\s*#{1,6}\s*(.*)$/;
  const H2 = /^\s*(?:story|stories|slide|tela|card|cena)\s*\d+\s*(?:[:.)\-–—]\s*(.*))?$/i;
  const OPT_RE = /\b(modelo|pergunta|fundo|fonte|cores|cor|degrade|caixa|forma|formato|estilo|alinhamento|alinhar|posicao|tamanho|imagem|foto|destaque|realce)\s*[:=]/g;
  const OPT_KEY = { cores:'cor', degrade:'cor', estilo:'caixa', formato:'forma', alinhamento:'alinhar', foto:'imagem', realce:'destaque' };

  function colorOf(v){
    v = norm(v).trim().replace(/[.;]$/, '');
    if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/.test(v)) return v.length === 4 ? '#' + [...v.slice(1)].map(c => c + c).join('') : v;
    return NAMED[v] || null;
  }
  function colorsOf(v){
    let parts = String(v).split(/\s*(?:->|→|>|,|\/|\+|\s+e\s+|\s+para\s+)\s*/i).map(colorOf).filter(Boolean);
    if (!parts.length) parts = String(v).split(/\s+/).map(colorOf).filter(Boolean);
    return parts.slice(0, 2);
  }
  function tplOf(v){
    const n = norm(v || '').replace(/[^a-z0-9]/g, '');
    if (!n) return null;
    const keys = Object.keys(TEMPLATES).sort((a, b) => b.length - a.length);   // "editorial2" antes de "editorial"
    return keys.find(k => k === n || (TEMPLATES[k].alias || []).some(a => n.includes(a)))
        || keys.find(k => n.includes(k))
        || keys.find(k => norm(TEMPLATES[k].name).replace(/[^a-z0-9]/g, '').startsWith(n)) || null;
  }
  function parseOpts(s){
    s = s.normalize('NFC'); const n = norm(s), o = {};
    const ms = [...n.matchAll(OPT_RE)];
    ms.forEach((m, i) => {
      const a = m.index + m[0].length, b = i + 1 < ms.length ? ms[i+1].index : s.length;
      const v = s.slice(a, b).replace(/^[\s,;|]+|[\s,;|]+$/g, '');
      if (v) o[OPT_KEY[m[1]] || m[1]] = v;
    });
    return o;
  }
  function optLine(l){
    const m = l.trim().match(/^[\[{](.*)[\]}]$/); if (!m) return null;
    const o = parseOpts(m[1]); return Object.keys(o).length ? o : null;
  }
  function parseScript(src){
    let lines = src.replace(/\r/g, '').split('\n')
      .filter(l => !/^\s*```/.test(l))
      .map(l => l.replace(/\*\*/g, '*').replace(/__/g, '').replace(/\s+$/, ''));
    const isSep = l => /^\s*(-{3,}|={3,}|\*{3,}|_{3,})\s*$/.test(l);
    if (!lines.some(l => H1.test(l) || H2.test(l))){
      if (lines.some(isSep)) lines = ['#', ...lines.map(l => isSep(l) ? '#' : l)];
      else {
        // sem marcação: cada parágrafo vira um story
        const blocks = []; let b = [];
        for (const l of lines){ if (!l.trim()){ if (b.length) blocks.push(b); b = []; } else b.push(l); }
        if (b.length) blocks.push(b);
        const out = []; let carry = [], seenText = false;
        for (const bl of blocks){
          if (bl.every(optLine)){ if (!seenText) out.push(...bl, ''); else carry.push(...bl); continue; }
          seenText = true; out.push('#', ...carry, ...bl, ''); carry = [];
        }
        lines = out;
      }
    }
    const stories = [], defaults = {};
    let st = null, block = [], bOpts = null;
    const startStory = () => { st = { texts:[], o:{}, fundo:null, imagem:'' }; stories.push(st); };
    const storyOpts = o => { if (o.fundo){ const c = colorOf(o.fundo); if (c) st.fundo = c; } if (o.imagem) st.imagem = o.imagem; };
    const flush = () => {
      const t = block.join('\n').trim(); block = [];
      if (st && t){ st.texts.push({ text:t, o:{ ...defaults, ...st.o, ...(bOpts || {}) } }); bOpts = null; }
    };
    for (const l of lines){
      const m1 = l.match(H1), m2 = !m1 && l.match(H2);
      if (m1 || m2){
        flush(); bOpts = null; startStory();
        let rest = ((m1 || m2)[1] || '').trim();
        const om = rest.match(/[\[{](.*)[\]}]/);
        if (om){ const o = parseOpts(om[1]); storyOpts(o); st.o = o; rest = rest.replace(om[0], '').trim(); }
        if (m2 && rest) block.push(rest);
        continue;
      }
      const o = optLine(l);
      if (o){
        if (!st){ Object.assign(defaults, o); continue; }
        flush(); storyOpts(o); bOpts = { ...(bOpts || {}), ...o }; continue;
      }
      if (!l.trim()){ flush(); continue; }
      if (!st) startStory();
      block.push(l.replace(/^\s*(texto|text|frase|legenda)\s*\d*\s*:\s*/i, '').trim());
    }
    flush();
    return { stories: stories.filter(s => s.texts.length || s.fundo || s.imagem), defaults, tpl: tplOf(defaults.modelo) };
  }

  // ================= estilos automáticos =================
  function sizeFor(spec, t){
    if (typeof spec === 'number') return spec;
    const n = t.length;
    if (spec === 'frase') return n <= 40 ? .072 : n <= 80 ? .058 : n <= 130 ? .05 : .044;
    if (spec === 'big') return n <= 12 ? .14 : n <= 25 ? .11 : n <= 50 ? .085 : .065;
    if (spec === 'title') return n <= 15 ? .1 : n <= 30 ? .085 : n <= 60 ? .07 : .058;
    return n <= 60 ? .058 : n <= 140 ? .05 : .044;
  }
  function roleOf(items, i){
    const t = items[i].text;
    if (i === 0 && items.length > 1 && t.length <= 80) return 'title';
    if (items.length === 1 && t.length <= 40) return 'title';
    return 'body';
  }
  // opções escritas no roteiro (sempre têm prioridade sobre o estilo)
  function applyOpts(it, o){
    if (o.fonte){
      const k = norm(o.fonte).replace(/[^a-z]/g, '');
      const map = { classico:'classico', classic:'classico', leve:'leve', fina:'leve', simples:'simples', normal:'simples', regular:'simples', grotesca:'grotesca', grotesk:'grotesca', jakarta:'grotesca', serifa:'serifa', serif:'serifa', elegante:'serifa',
                    moderno:'moderno', modern:'moderno', neon:'neon', maquina:'maquina', maquinadeescrever:'maquina', typewriter:'maquina', forte:'forte', strong:'forte',
                    maquinalisa:'mono', mono:'mono', courier:'mono', datilografia:'mono', negrito:'negrito', bold:'negrito' };
      if (map[k]) it.font = map[k];
    }
    if (o.pergunta && it.q && !NO_Q.test(norm(o.pergunta))) it.qh = o.pergunta.trim();
    if (o.cor){ const cs = colorsOf(o.cor); if (cs[0]){ it.color = cs[0]; it.color2 = cs[1] || null; } }
    if (o.caixa){ const v = norm(o.caixa); it.bg = /transl|transp|vidro|semi/.test(v) ? 2 : /solid|cheia|preench|sim/.test(v) ? 1 : 0; }
    if (o.forma){ const v = norm(o.forma); it.shape = /faixa|larg|inteir/.test(v) ? 'faixa' : /bloco|ret|quadr/.test(v) ? 'bloco' : 'linhas'; }
    if (o.alinhar){ const v = norm(o.alinhar); it.align = /justif/.test(v) ? 'justify' : /esq|left/.test(v) ? 'left' : /dir|right/.test(v) ? 'right' : 'center'; }
    if (o.tamanho){
      const v = norm(o.tamanho), n = parseFloat(v.replace(',', '.'));
      it.size = !isNaN(n) ? clamp(n < 1 ? n : n/100, .02, .3)
        : /enorme|gigante|muito grande|maximo/.test(v) ? .13 : /grande/.test(v) ? .095 : /peq/.test(v) ? .045 : /med/.test(v) ? .065 : it.size;
    }
    if (o.posicao){
      const v = norm(o.posicao), n = parseFloat(v);
      it._pos = !isNaN(n) ? clamp(n > 1 ? n/100 : n, .05, .95)
        : /topo|cima|alto|superior/.test(v) ? .2 : /base|baixo|rodape|inferior/.test(v) ? .8 : .5;
    }
  }
  const NO_Q = /^(nao|sem|nenhum|off|false)\b/;
  // caixa de perguntas: o adesivo no alto e as caixas de resposta logo abaixo, uma colada na outra; diminui a letra se não couber
  function stackQ(sl, T = {}){
    withDims(sl, () => {
      const q = sl.items.find(it => it.q), ans = sl.items.filter(it => !it.q && it._pos == null);
      const hOf = it => { const L = layout(ctx, it); return L.boxH + 2*L.padY; };
      // pgap: espaço entre os parágrafos, em linhas (texto corrido); sem ele, as caixas ficam quase coladas
      const top = H * (T.qTop && H / W > 1.6 ? T.qTop : H / W > 1.6 ? .085 : .06), qGap = H * (T.pgap ? .035 : .06), bottom = H * .94;
      const gapOf = () => T.pgap && ans[0] ? layout(ctx, ans[0]).lh * T.pgap : H * .007;
      let gap = gapOf();
      const total = () => (gap = gapOf(), (q ? hOf(q) + qGap : 0) + ans.reduce((a, it) => a + hOf(it), 0) + gap * Math.max(0, ans.length - 1));
      for (let n = 0; n < 30 && top + total() > bottom; n++) sl.items.forEach(it => it.size = Math.max(.02, it.size * .95));
      let y = top; total();
      if (q){ const h = hOf(q); q.y = (y + h/2) / H; y += h + qGap; }
      ans.forEach(it => { const h = hOf(it); it.y = (y + h/2) / H; y += h + gap; });
      sl.items.forEach(it => { if (it._pos != null) it.y = it._pos; delete it._pos; });
    });
  }
  // empilha os textos sem posição definida (no centro, no topo ou na base)
  function stack(sl, place = 'center', gapK = .025){
    withDims(sl, () => {
      const free = sl.items.filter(it => it._pos == null);
      const hs = free.map(it => { const L = layout(ctx, it); return L.boxH + 2*L.padY; });
      const gap = H * gapK, tot = hs.reduce((a, b) => a + b, 0) + gap * Math.max(0, hs.length - 1);
      let y = place === 'top' && tot < H*.75 ? H*.15 : place === 'bottom' && tot < H*.75 ? H*.85 - tot : H/2 - tot/2;
      free.forEach((it, i) => { it.y = (y + hs[i]/2) / H; y += hs[i] + gap; });
      sl.items.forEach(it => { if (it._pos != null) it.y = it._pos; delete it._pos; });
    });
  }
  function applyTemplate(sl, key){
    const T = TEMPLATES[key] || TEMPLATES.classico;
    if (T.card) return applyCard(sl, T);
    if (T.trio) return applyTrio(sl, T);
    if (sl.card){ sl.card = false; if (sl.bg === POST_THEMES.light.bg || sl.bg === REV.light.bg) sl.bg = '#000000'; }   // saindo do modo cartão
    if (isTrio(sl)){ const p0 = sl.panels?.find(q => q.img); if (!sl.img && p0) setPhoto(sl, p0.img); }      // saindo das fotos empilhadas: a 1ª vira a foto
    const isCover = !!T.cover && (sl.look === 'capa' || !!sl.img);   // capa: story com foto (ou marcado como capa); os demais são páginas de texto
    delete sl.look; sl.fade = false;
    if (isCover){ sl.look = 'capa'; sl.fade = true; }
    // modelo com @ embaixo da frase ("Destaque"): fundo branco (ou preto no tema escuro) quando não há foto
    const wasSign = sl.sign; sl.sign = !!T.sign;
    if (T.sign && !wasSign && !sl.img) sl.bg = cardThemeDark ? '#000000' : '#ffffff';
    if (!T.sign && wasSign && sl.bg === '#ffffff') sl.bg = '#000000';
    if (!sl.img && Q_BGS.includes(sl.bg)) sl.bg = '#000000';   // modelos de pergunta: fundo preto (stories antigos com o cinza também viram preto)
    const bgL = sl.img ? 0.25 : lum(hexToRgb(sl.bg));
    // caixa de perguntas: o 1º texto vira o adesivo (a não ser que o roteiro diga [pergunta: não])
    const withQ = T.q && sl.items.length && !NO_Q.test(norm(sl.items[0].src?.pergunta || ''));
    sl.items.forEach((it, i) => {
      const isQ = withQ && i === 0;
      const st = T.q ? (isQ ? T.title : T.body) : T[roleOf(sl.items, i)];
      Object.assign(it, { font:st.font, color:st.color, color2:st.color2 || null, gdir:'h', bg:st.bg || 0, shape:st.shape || 'linhas',
                          align:isQ ? 'center' : st.align || 'center', size:sizeFor(st.size, it.text), rot:0, x:.5 });
      delete it.mw;
      if (isQ){ it.q = true; if (T.qw) it.qw = T.qw; else delete it.qw; if (!it.qh || Q_HEADS.includes(it.qh)){ if (T.qh) it.qh = T.qh; else delete it.qh; } }   // título padrão do modelo (o que a pessoa digitou fica)
      else { delete it.q; delete it.qh; delete it.qw; }
      if (T.cover) Object.assign(it, { mw: isCover ? .8 : .77, size: !isCover ? T.body.size : roleOf(sl.items, i) === 'body' ? .026 : it.size });
      if (T.cover){   // capa e páginas: degradê de branco para roxo ao longo da coluna (no lugar de trechos coloridos)
        Object.assign(it, { color:'#ffffff', color2:T.accent, gdir:'h' }); if (!isCover) it.font = T.body.font;
        if (it.spans) { it.spans = it.spans.filter(z => z.b).map(({ c, ...z }) => z); if (!it.spans.length) delete it.spans; }
      }
      if (!it.bg && !it.color2 && !it.q){   // contraste com o fundo do story
        const l = lum(hexToRgb(it.color));
        if (l > .6 && bgL > .6) it.color = '#000000'; else if (l < .35 && bgL < .35) it.color = '#ffffff';
      }
      if (it.src) applyOpts(it, it.src);
    });
    if (T.q) stackQ(sl, T); else stack(sl, T.cover && isCover ? 'bottom' : T.place, T.gap);
    if (T.cover) withDims(sl, () => {   // todos os blocos começam na mesma margem esquerda
      const m = isCover ? .1 : .115;
      sl.items.forEach(it => { const L = layout(ctx, it); it.x = (m * W + L.colW / 2) / W; });
    });
  }
  // modelo cartão ("Post"): fundo claro/escuro, texto chapado à esquerda, perfil no topo; o tamanho diminui se o texto não couber
  function applyCard(sl, T){
    const rev = T.look === 'revista', same = sl.card && (sl.look === 'revista') === rev;
    if (isTrio(sl) && !sl.img){ const p0 = sl.panels?.find(q => q.img); if (p0) setPhoto(sl, p0.img); }
    sl.card = true; sl.sign = false; if (rev) sl.look = 'revista'; else delete sl.look;
    if (!same) sl.bg = ((rev ? REV : POST_THEMES)[cardThemeDark ? 'dark' : 'light']).bg;
    if (rev) inferRevRoles(sl);
    const txt = postTheme(sl).text;
    sl.items.forEach((it, i) => {
      delete it.q; delete it.qh;
      const st = T[roleOf(sl.items, i)];
      if (rev) styleRevItem(sl, it);
      else { Object.assign(it, { font:st.font, color:txt, color2:null, gdir:'h', bg:0, shape:'linhas', align:st.align || 'left', size:sizeFor(st.size, it.text), rot:0, x:.5 }); delete it.mw; }
      if (it.src) applyOpts(it, it.src);
      delete it._pos;
    });
    // cabe tudo? (cabeçalho + textos + imagem) — se não, diminui a letra aos poucos
    withDims(sl, () => {
      const room = () => { const R = cardLayout(ctx, sl, true), last = sl.items[sl.items.length - 1];
        if (rev) return R.img ? R.img.h >= W * .4 : R.end <= H - W * .075;
        const bottom = R.img ? R.img.y + R.img.h : last ? (last.y * H + layout(ctx, last).boxH / 2) : 0;
        return bottom <= H - Math.max(W * .06, H * .045); };
      for (let n = 0; n < 30 && sl.items.length && !room(); n++) sl.items.forEach(it => it.size = Math.max(.024, it.size * .94));
    });
  }
  // fotos empilhadas: 2 ou 3 quadros; o texto vai embaixo de cada foto
  function applyTrio(sl, T){
    if (sl.card){ sl.card = false; if (sl.bg === POST_THEMES.light.bg || sl.bg === REV.light.bg) sl.bg = '#000000'; }
    sl.sign = false;
    const n = T.np || 3, old = sl.panels || [];
    sl.panels = emptyPanels(n).map((q, i) => old[i] || q);
    if (sl.img && !sl.panels.some(q => q.img)){ sl.panels[0] = { img:sl.img, x:0, y:0, s:1 }; sl.img = null; sl.blur = null; }   // a foto do story vai para o 1º quadro
    sl.look = 'trio'; sl.np = n; sl.fade = !!T.fade;
    sl.items.forEach((it, i) => {
      delete it.q; delete it.qh;
      Object.assign(it, { font:T.body.font, color:T.body.color, color2:null, gdir:'h', bg:0, shape:'linhas', align:'center', size:T.body.size, rot:0, x:.5 });
      delete it.mw; delete it.role; delete it.rkeep;
      if (it.band == null || it.band >= n) it.band = Math.min(i, n - 1);
      if (it.src) applyOpts(it, it.src);
    });
  }
  // tira as marcas *trecho* (ou ==trecho==) do texto e devolve onde cada trecho ficou
  function takeMarks(text){
    const spans = [], re = /\*([^*\n]+)\*|==([^=\n]+)==/g; let out = '', last = 0, m;
    while ((m = re.exec(text))){
      out += text.slice(last, m.index);
      const t = m[1] ?? m[2]; spans.push({ s: out.length, e: out.length + t.length, ...(m[2] != null ? { k:2 } : {}) }); out += t; last = re.lastIndex;
    }
    return { text: out + text.slice(last), spans };
  }
  function buildSlides({ stories, defaults }, tplKey){
    const defBg = colorOf(defaults.fundo || '') || '#000000';
    return stories.map((st, i) => {
      const sl = newSlide(st.fundo || defBg);
      sl.note = st.imagem || '';
      const T = TEMPLATES[tplKey] || {};
      if (T.card){ sl.cardImg = i === 0 || !!st.imagem; if (!st.fundo && !defaults.fundo) sl.bg = ((T.look === 'revista' ? REV : POST_THEMES)[cardThemeDark ? 'dark' : 'light']).bg; sl.card = true; if (T.look) sl.look = T.look; }
      if (T.trio) Object.assign(sl, { look:'trio', np:T.np || 3, fade:!!T.fade, panels:emptyPanels(T.np || 3) });
      if (T.sign){ if (!st.fundo && !defaults.fundo) sl.bg = cardThemeDark ? '#000000' : '#ffffff'; sl.sign = true; }
      if (T.cover && i === 0) sl.look = 'capa';   // o primeiro card é a capa
      // revista (cards de dentro): um bloco "subtítulo + explicação na linha de baixo" vira dois textos
      const pieces = [];
      st.texts.forEach((t, k) => {
        const lines = t.text.split('\n').map(l => l.trim()).filter(Boolean);
        if (T.look === 'revista' && !sl.cardImg && k > 0 && lines.length > 1){
          const sig = /^por\s/i.test(lines[0]);
          pieces.push({ t, text:lines[0], role: sig ? 'sig' : 'sub' }, { t, text:lines.slice(1).join(' '), role: sig ? 'note' : 'body' });
        } else pieces.push({ t, text:t.text });
      });
      sl.items = pieces.map(({ t, text, role }, k) => {
        const src = { ...t.o }; delete src.fundo; delete src.imagem; delete src.modelo; delete src.destaque;
        // *trecho* vira trecho colorido com a cor de destaque (nas fotos empilhadas, vira negrito)
        const mk = takeMarks(text), dc = colorOf(t.o.destaque || ''), acc = dc || T.accent || '#ffd60a';
        const spans = mk.spans.map(({ k, ...z }) => T.boldMarks ? { ...z, b:true, ...(dc ? { c:dc } : {}) } : { ...z, c: k === 2 && T.accent2 && !dc ? T.accent2 : acc, ...(T.markBold ? { b:true } : {}) });
        return { ...baseItem(), text:mk.text, ...(spans.length ? { spans } : {}), ...(role ? { role, rkeep:1 } : {}),
                 ...(T.trio ? { band: Math.min(k, (T.np || 3) - 1) } : {}), ...(Object.keys(src).length ? { src } : {}) };
      });
      withDims(sl, () => applyTemplate(sl, tplKey));
      return sl;
    });
  }

  // ================= exemplos de roteiro =================
  const EXAMPLES = [
    { name:'Dúvidas da caixinha (texto corrido 2)', tpl:'caixinhaclassica', text:
`[modelo: caixinha + texto corrido 2]

# Story 1
[pergunta: Dúvidas sobre Mounjaro e alimentação.]
Quem usa Mounjaro precisa fazer dieta?

Sim. O medicamento auxilia no controle do apetite, mas isso não substitui uma alimentação equilibrada.

==Comer menos não significa comer melhor.==

Uma alimentação inadequada pode contribuir para a perda de massa muscular e deficiências nutricionais.

*O objetivo não é simplesmente pesar menos, mas emagrecer com saúde.*

# Story 2
[pergunta: Dúvidas sobre Mounjaro e alimentação.]
Mounjaro faz perder massa muscular?

Durante o emagrecimento, existe a possibilidade de perder massa muscular.

==Uma restrição alimentar excessiva pode agravar esse problema.==

Três estratégias ajudam a preservar seus músculos:

*1. Consumo adequado de proteínas.*

*2. Treinamento de força.*

*3. Déficit calórico planejado.*

# Story 3
[pergunta: Dúvidas sobre Mounjaro e alimentação.]
Preciso cortar o carboidrato?

Não. Você não precisa abandonar o arroz, o pão ou a batata.

==O carboidrato não é o vilão do emagrecimento.==

O que precisamos avaliar é a quantidade, a qualidade e a distribuição dos alimentos.

*Uma dieta eficiente também precisa ser sustentável.*

# Story 4
[pergunta: Dúvidas sobre Mounjaro e alimentação.]
Por que preciso de acompanhamento nutricional?

Porque existe uma grande diferença entre perder peso e emagrecer com saúde.

==O medicamento não garante que você esteja consumindo todos os nutrientes necessários.==

*O medicamento é uma ferramenta. A nutrição faz parte da estratégia.*

Quer emagrecer com saúde e acompanhamento individualizado?

*Me chame no direct.*`},
    { name:'Caixinha com texto corrido', tpl:'caixinha2', text:
`[modelo: caixinha + texto corrido]

# Story 1
Vale a pena começar um negócio sem ter dinheiro guardado?

*Vale, mas não do jeito que vendem por aí* — a maioria dos conselhos ignora dois detalhes que fazem toda a diferença:

==1. Não largue a renda que você já tem.== *Ela é o que compra o seu tempo para errar.* Quem começa desesperado aceita qualquer cliente, cobra pouco e desiste no terceiro mês.

==2. Teste antes de gastar.== Venda para dez pessoas antes de abrir CNPJ, fazer logo ou alugar sala. *Se ninguém compra o simples, ninguém vai comprar o bonito.*

Resumindo: comece pequeno, mas comece.

# Story 2
[pergunta: Pergunte o que quiser.]
Como você organiza a sua semana?

Eu já falei disso algumas vezes. ==Eu não organizo a semana, eu organizo a segunda-feira.== O resto se ajeita em volta dela.

*Três blocos fixos:* trabalho profundo de manhã, reuniões depois do almoço e nada de celular depois das nove.

==Parece pouco?== É exatamente por isso que funciona. *Sistema que exige força de vontade todo dia não dura uma semana.*`},
    { name:'Respondendo seguidores', tpl:'pergunta', text:
`[modelo: caixa de perguntas]

# Story 1
Treino de força todo dia? Ou não? Para o Jiu-jitsu?

Se o intuito é melhorar no jiu não

A sua modalidade principal sempre tem que predominar sua semana.

2-3x na semana já tá excelente pra sua preparação física. Me manda uma mensagem que tenho uma estrutura de 3 dias que dá pra você usar

# Story 2
Eu treino muay thai 2 vezes na semana, consigo conciliar com apenas 3 treinos na semana?

Com certeza

Um treino de 3x na semana bem feito vale muito mais do que 5x onde você não se recupera ou não mantém bem na rotina

Exemplo:

[cor: branco]
*Full body + capacidade de trabalho*
1 agacho, 1 empurrada, 1 puxada, 1 hinge

[cor: branco]
Capacidade de trabalho você pode fazer algum circuito com intensidade alta (circuito de strongman, chipper, emom…)

[cor: branco]
*Superiores + intervalados*

[cor: branco]
*Sprints + inferiores*`},
    { name:'Frases com destaque colorido', tpl:'destaque', text:
`[modelo: destaque]

# Card 1
Um dia ruim não apaga *tudo o que você já construiu.*

# Card 2
Disciplina é lembrar *o que você quer* quando a vontade some.

# Card 3
Devagar também é *caminho.*

# Card 4
[destaque: azul]
Salve este post para ler *no dia em que precisar.*`},
    { name:'Carrossel de texto para o feed', tpl:'post', text:
`[modelo: post]

# Card 1
[imagem: pintura antiga de uma pessoa sozinha diante do mar, céu nublado]
E se a sua vida não mudar tão cedo?

# Card 2
Muita gente vive em modo de espera, contando os dias para a fase difícil acabar.

A gente acredita que primeiro as coisas lá fora precisam mudar, para só depois mudar por dentro.

E se este cenário durar mais do que você imagina? Vai deixar cada dia passar em branco?

Talvez o desafio seja aprender a viver o agora como se ele fosse para valer.

"Mas isso não vai me deixar acomodado?"

# Card 3
Não. Acomodar-se é desistir de crescer.

Aceitar é parar de brigar com o que existe para, a partir daí, construir alguma coisa.

Quem espera a vida ideal para começar a viver costuma esperar para sempre.

Salve este post para reler no dia em que a espera pesar.`},
    { name:'Reflexão em blocos', tpl:'editorial', text:
`[modelo: editorial]

# Story 1
[imagem: céu ao entardecer, tons quentes]
Durante séculos, ter tempo livre foi sinal de privilégio. Quem vivia correndo eram justamente os que não tinham escolha.

Hoje invertemos a lógica: estar sempre ocupado virou motivo de orgulho.

# Story 2
[imagem: pessoa caminhando sozinha na praia]
Os filósofos antigos já alertavam: sem pausa não há reflexão, e sem reflexão não há sabedoria.

Estar ocupado o tempo todo não é sinônimo de uma vida bem vivida.

# Story 3
[imagem: xícara de café perto da janela]
Talvez a pergunta não seja "como fazer mais", e sim "o que realmente merece o meu tempo?".` },
    { name:'Treino / instruções', tpl:'minimalista', text:
`[modelo: minimalista]
[fundo: preto]

# Story 1
Treino de hoje: 20 minutos, sem equipamento.

# Story 2
[imagem: demonstração do agachamento]
1. Agachamento — 15x
2. Flexão — 10x
3. Prancha — 30s

# Story 3
Repete essa sequência 5x.

1 min de intervalo entre cada sequência.

(Sem descansar entre um exercício e outro)

# Story 4
Fez? Me marca no story que eu reposto 💪` },
    { name:'Gancho + dica', tpl:'impacto', text:
`[modelo: impacto]

# Story 1
[imagem: você olhando para a câmera, surpreso]
VOCÊ COMETE ESSE ERRO?

Quase todo mundo faz isso sem perceber.

# Story 2
O ERRO

Postar sem saber o que vai dizer.

# Story 3
A SOLUÇÃO

Escreva o roteiro antes. Leva 5 minutos.

# Story 4
GOSTOU?

Manda pra quem precisa ver isso.` },
    { name:'Bastidores do dia', tpl:'maquina', text:
`[modelo: máquina]

# Story 1
[imagem: mesa de trabalho bagunçada]
Dia 14 do projeto.

# Story 2
[imagem: tela do computador com rascunhos]
Hoje: 3 ideias descartadas, 1 que sobreviveu.

# Story 3
Amanhã eu mostro o resultado. Promessa.` },
    { name:'Frase do dia', tpl:'neon', text:
`[modelo: neon]
[fundo: preto]

# Story 1
Bom dia ✨

A constância vence o talento quando o talento não é constante.

# Story 2
Qual é o seu pequeno passo de hoje?` },
    { name:'Novidade / anúncio', tpl:'manchete', text:
`[modelo: manchete]

# Story 1
[imagem: foto do produto em destaque]
NOVIDADE

A partir de segunda, atendimento também aos sábados, das 9h às 13h.

# Story 2
[imagem: equipe sorrindo na loja]
POR QUÊ?

Vocês pediram, a gente ouviu. Obrigado por cada mensagem!

# Story 3
AGENDE JÁ

Link na bio ou responda este story.` },
    { name:'Caixinhas estilo Instagram', tpl:'caixinhas', text:
`[modelo: caixinhas]

# Story 1
Pergunta rápida:

Você prefere conteúdo em vídeo ou em texto?

# Story 2
Responde aqui na caixinha 👇` },
    { name:'Viagem de fim de semana', tpl:'classico', text:
`[modelo: clássico]

# Story 1
[imagem: paisagem aberta na serra, céu limpo]
Fim de semana na serra

Ar puro, café quente e zero notificações.

# Story 2
[imagem: trilha no meio da mata]
O melhor da viagem

Uma trilha de 4 km que termina numa cachoeira escondida.

# Story 3
Quer o roteiro completo?

Responde aqui que eu te mando.` },
    { name:'Reflexão em caixas brancas (justificado)', tpl:'editorial2', text:
`[modelo: editorial 2]

# Story 1
[imagem: mesa com livro aberto e café, luz da manhã]
Nem toda manhã começa com motivação. Algumas começam só com a decisão de levantar e fazer o que precisa ser feito.

E tudo bem. Constância não depende de vontade.

# Story 2
[imagem: janela clara com plantas]
[alinhar: justificado]
Pequenos hábitos repetidos todos os dias constroem mais do que grandes planos que nunca saem do papel.

# Story 3
Comece pequeno. Mas comece hoje.` },
    { name:'Lista de dicas', tpl:'degrade', text:
`[modelo: degradê]

# Story 1
[imagem: vista da cidade ao pôr do sol]
3 DICAS RÁPIDAS

Para organizar a sua semana em 10 minutos.

# Story 2
1. LISTE TUDO

Escreva todas as tarefas antes de decidir qualquer coisa.

# Story 3
2. ESCOLHA 3

Só três prioridades por dia. O resto é bônus.

# Story 4
3. BLOQUEIE HORÁRIOS

Tarefa sem horário vira tarefa esquecida.` },
    { name:'Capa e texto com destaque roxo', tpl:'capa', text:
`[modelo: capa tech]

# Card 1
[imagem: homem de camiseta preta segurando um cubo de luz azul, painéis holográficos ao fundo]
A Inteligência Artificial vai deixar muita gente mais burra.

E o mais curioso é que essa gente vai acreditar que ficou inteligente...

# Card 2
Sim.

A IA vai emburrecer muita gente.

Especialmente quem já tinha preguiça de pensar.

O sujeito não lê.

Não estuda.

Não questiona.

Agora ele tem o ChatGPT.

E descobriu uma maneira extraordinária de continuar ignorante sem parecer ignorante.` },
    { name:'Síntese de palestra', tpl:'revista', text:
`[modelo: revista]

# Card 1
[imagem: duas pessoas conversando em poltronas num palco, fundo claro]
Como manter a equipe motivada em tempos difíceis.

Por Ana Ribeiro.

# Card 2
Como manter a equipe motivada em tempos difíceis.

Comunique cedo e com clareza.
Quando a notícia é ruim, o silêncio pesa mais que a verdade. Explique o que muda e o que continua igual.

Celebre as pequenas vitórias.
Metas curtas mostram progresso e devolvem à equipe a sensação de controle.

Dê autonomia a quem está na linha de frente.
Quem fala com o cliente todos os dias costuma enxergar a solução antes de todo mundo.

Corte excessos, não o essencial.
Economize no que o cliente não percebe e preserve o que faz ele voltar.

Por Ana Ribeiro, diretora de operações.
Síntese da palestra no Encontro de Líderes.` },
    { name:'Frases em três fotos', tpl:'trio', text:
`[modelo: três fotos]

# Post 1
[imagem: carro de corrida em alta velocidade; equipe comemorando nos bastidores; mural colorido na cidade]
Todo projeto grande começa *com um passo pequeno* e muita vontade de continuar.

Quem desiste na primeira curva *nunca descobre* o que vinha depois dela.

Constância é escolher *seguir em frente* mesmo nos dias sem aplauso.` },
    { name:'Fala dividida em duas fotos', tpl:'duo', text:
`[modelo: duas fotos]

# Post 1
[imagem: entrevistado falando ao microfone; segundo convidado respondendo com as mãos]
A maioria das pessoas desiste de investir porque acha que precisa de muito dinheiro,

quando na verdade o que falta é começar com pouco e ter constância.` },
    { name:'Estilos escritos no roteiro', tpl:'classico', adv:1, text:
`[fonte: clássico | cor: branco]

# Story 1
[fundo: preto | imagem: você olhando para a câmera]
[fonte: forte | cor: amarelo | tamanho: enorme]
VOCÊ COMETE
ESSE ERRO?

[caixa: translúcida | tamanho: pequeno]
Quase todo mundo faz isso sem perceber

# Story 2
[fundo: azul escuro]
[fonte: moderno | cor: rosa > laranja | posição: topo | tamanho: grande]
O ERRO

Postar sem saber o que vai dizer.

# Story 3
[fundo: branco]
[fonte: serifa | cor: preto | caixa: sólida | forma: faixa | alinhar: esquerda]
A solução: escreva o roteiro antes. Leva 5 minutos.

# Story 4
[fonte: neon | cor: ciano > azul | tamanho: grande]
Gostou?

[caixa: sólida | cor: branco | tamanho: pequeno | posição: base]
Manda pra quem precisa ver isso` },
  ];

  // ================= janelas =================
  function openModal(id){ closeModals(); $(id).classList.add('open'); }
  function closeModals(){ if (vjob) vjob.cancel(); stopAudioPreview(); plStop();$$('.modal').forEach(m => m.classList.remove('open')); }
  $$('.modal').forEach(m => m.addEventListener('click', e => { if (e.target === m || e.target.hasAttribute('data-close')) closeModals(); }));
  const tplOptions = () => Object.entries(TEMPLATES).map(([k, t]) => `<option value="${k}">${t.name}</option>`).join('');
  // exemplos agrupados (stories / feed / avançado), na mesma ordem do banco de estilos
  function exampleOptions(){
    const order = Object.keys(TEMPLATES), list = EXAMPLES.map((ex, i) => ({ ex, i })).sort((a, b) => (a.ex.adv - b.ex.adv) || order.indexOf(a.ex.tpl) - order.indexOf(b.ex.tpl));
    const group = (label, items) => items.length ? `<optgroup label="${label}">${items.map(({ ex, i }) => `<option value="${i}">${ex.name} — ${TEMPLATES[ex.tpl].name}</option>`).join('')}</optgroup>` : '';
    const feed = ({ ex }) => isFeedTpl(ex.tpl);
    return group('Stories (texto sobre a foto)', list.filter(o => !o.ex.adv && !feed(o)))
         + group('Feed (cards 4:5)', list.filter(o => !o.ex.adv && feed(o)))
         + group('Avançado', list.filter(o => o.ex.adv));
  }
  let lastTpl = (() => { try { return localStorage.getItem(STORE_TPL) || 'classico'; } catch { return 'classico'; } })();
  if (!TEMPLATES[lastTpl]) lastTpl = 'classico';

  // --- colar roteiro ---
  const scriptTa = $('#scriptTa'), scriptTpl = $('#scriptTpl');
  scriptTpl.innerHTML = tplOptions(); scriptTpl.value = lastTpl;
  $('#exampleSel').insertAdjacentHTML('beforeend', exampleOptions());
  $('#exampleSel').onchange = e => { const ex = EXAMPLES[e.target.value]; if (ex){ scriptTa.value = ex.text; scriptTpl.value = ex.tpl; updateScriptInfo(); } e.target.value = ''; };
  function openScript(text){
    if (editing) closeEditor();
    if (text != null) scriptTa.value = text;
    openModal('#scriptModal'); updateScriptInfo(); scriptTa.focus();
  }
  function updateScriptInfo(){
    const r = parseScript(scriptTa.value), n = r.stories.length, t = r.stories.reduce((a, s) => a + s.texts.length, 0);
    if (r.tpl) scriptTpl.value = r.tpl;
    $('#scriptInfo').textContent = scriptTa.value.trim() ? `✓ ${n} ${n === 1 ? 'story' : 'stories'} · ${t} ${t === 1 ? 'texto' : 'textos'}` : '';
  }
  scriptTa.addEventListener('input', updateScriptInfo);
  $('#scriptBtn').onclick = () => openScript();
  $('#toManual').onclick = e => { e.preventDefault(); openModal('#manualModal'); };
  $('#scriptGo').onclick = () => {
    const r = parseScript(scriptTa.value);
    if (!r.stories.length){ toast('Não encontrei nenhum story no texto'); return; }
    lastTpl = scriptTpl.value; try { localStorage.setItem(STORE_TPL, lastTpl); } catch {}
    const replace = $('input[name=smode]:checked').value === 'replace';
    const empty = slides.length === 1 && !slides[0].items.length && !slides[0].img;
    const T = TEMPLATES[lastTpl], isCard = !!T.card, isSign = !!T.sign, want = tplFormat(lastTpl);
    const toFeed = want !== 'story' && format !== want && (format === 'story' || format === 'retrato' || T.trio) && (replace || empty);
    if (toFeed){ format = want; $('#format').value = format; }   // modelos de feed: 4:5 (Post, Destaque, Revista) ou 3:4 (fotos empilhadas)
    const made = buildSlides(r, lastTpl);
    if (replace || empty){ slides = made; cur = 0; }
    else { cur = slides.length; slides.push(...made); }
    closeModals(); exitPick(); selected = null; buildStrip(); fit();
    toast(T.trio ? `${made.length} ${made.length > 1 ? 'posts criados' : 'post criado'} com ${T.np} fotos cada${toFeed ? ' (formato Feed 3:4)' : ''}. Toque em cada quadro para escolher a foto 🖼`
      : T.look === 'revista' ? `${made.length} cards criados no modelo Revista${toFeed ? ' (formato Feed 4:5)' : ''}. Toque no espaço da capa para pôr a foto; o nome do painel ao lado vai no rodapé 👈`
      : isCard
      ? `${made.length} cards criados no modelo Post${toFeed ? ' (formato Feed 4:5)' : ''}. Preencha nome, @ e foto de perfil no painel ao lado 👈`
      : isSign ? `${made.length} cards criados no modelo Destaque${toFeed ? ' (formato Feed 4:5)' : ''}. Coloque seu @ no painel ao lado 👈`
      : `${made.length} stories criados no estilo ${TEMPLATES[lastTpl].name}. Agora é só carregar as fotos 🖼`, 4200);
  };

  // --- estilos ---
  let chosenTpl = lastTpl;
  const sampleImg = (() => {
    const c = document.createElement('canvas'); c.width = 540; c.height = 960; const x = c.getContext('2d');
    const gr = x.createLinearGradient(0, 0, 0, 960);
    gr.addColorStop(0, '#3b4a6b'); gr.addColorStop(.5, '#b86a5c'); gr.addColorStop(.72, '#f2b36b'); gr.addColorStop(1, '#2b2420');
    x.fillStyle = gr; x.fillRect(0, 0, 540, 960);
    x.fillStyle = '#1d1a18'; x.beginPath(); x.moveTo(0, 850); x.quadraticCurveTo(270, 740, 540, 870); x.lineTo(540, 960); x.lineTo(0, 960); x.fill();
    return c;
  })();
  function drawTplPreview(cv, key){
    const T = TEMPLATES[key], feed = isFeedTpl(key);
    const sf = format, sw = W, sh = H; format = tplFormat(key); [W, H] = FORMATS[format];
    try {
      const sl = newSlide('#000000');
      if (T.sign){   // Destaque: fundo liso, uma frase com o trecho colorido e o @ embaixo
        const mk = takeMarks('Devagar também é *caminho.*');
        sl.items = [{ ...baseItem(), text:mk.text, spans:mk.spans.map(z => ({ ...z, c:T.accent })) }];
      } else if (T.cover){   // capa tech: foto + título com trecho roxo + subtítulo
        sl.img = sampleImg; sl.look = 'capa';
        sl.items = ['Uma ideia forte *muda tudo.*', 'E o mais curioso é *o que vem depois.*'].map(t => { const mk = takeMarks(t); return { ...baseItem(), text:mk.text, spans:mk.spans.map(z => ({ ...z, c:T.accent })) }; });
      } else if (T.q && T.pgap){   // caixinha + texto corrido: fundo escuro, parágrafos com trechos em amarelo e vermelho
        sl.items = ['Vale a pena começar um negócio sem dinheiro guardado?', '*Vale, mas com um cuidado:* comece pequeno e teste antes de gastar.', '==1. Não largue a renda que você tem.== Ela é o que te dá tempo.']
          .map(t => { const mk = takeMarks(t); return { ...baseItem(), text:mk.text, spans:mk.spans.map(({ k, ...z }) => ({ ...z, c: k === 2 ? T.accent2 : T.accent })) }; });
      } else if (T.q){
        sl.img = sampleImg;
        sl.items = ['Treino de força todo dia? Ou não?', 'Com certeza', 'Um treino de 3x na semana bem feito vale mais do que 5x sem recuperar.']
          .map(text => ({ ...baseItem(), text }));
      } else if (T.trio){
        sl.items = Array.from({ length:T.np || 3 }, () => { const mk = takeMarks('Uma frase curta *em cada foto.*'); return { ...baseItem(), text:mk.text, spans:mk.spans.map(z => ({ ...z, b:true })) }; });
      } else if (T.look === 'revista'){
        sl.img = sampleImg; sl.cardImg = true;
        sl.items = ['Como crescer mesmo nas crises.', 'Por Ana Ribeiro.'].map(text => ({ ...baseItem(), text }));
      } else {
        sl.img = sampleImg; if (T.card) sl.cardImg = true;
        sl.items = [T.card ? 'E se a sua vida não mudar tão cedo?' : 'Título do story', 'Um texto de apoio para você ver como o estilo fica na tela.'].map(text => ({ ...baseItem(), text }));
        if (T.card) sl.items.pop();
      }
      applyTemplate(sl, key);
      if (T.trio) sl.panels.forEach(q => q.img = sampleImg);
      const dpr = window.devicePixelRatio || 1, pw = 90, ph = Math.round(pw * H / W);
      cv.style.width = pw + 'px'; cv.style.height = ph + 'px';
      cv.width = Math.round(pw*dpr); cv.height = Math.round(ph*dpr);
      const c = cv.getContext('2d'); c.setTransform(cv.width/W, 0, 0, cv.height/H, 0, 0);
      drawScene(c, sl, cv.width/W, false);
    } finally { format = sf; W = sw; H = sh; }
  }
  // estilos em dois grupos: os de story (texto por cima da foto) e os de feed (cards no formato 4:5)
  const TPL_GROUPS = [
    ['Stories', 'texto por cima da foto · 9:16', k => !isFeedTpl(k)],
    ['Feed', 'posts · 4:5 e 3:4', isFeedTpl],
  ];
  const tplHint = () => { const t = TEMPLATES[chosenTpl]; $('#tplHint').innerHTML = t ? `<b>${t.name}:</b> ${t.hint}` : ''; };
  function buildTplGrid(){
    const box = $('#tplGrid'); box.innerHTML = '';
    for (const [title, sub, test] of TPL_GROUPS){
      box.insertAdjacentHTML('beforeend', `<div class="tplsec">${title} <span>· ${sub}</span></div>`);
      const grid = document.createElement('div'); grid.className = 'tplgrid'; box.appendChild(grid);
      for (const [k, t] of Object.entries(TEMPLATES)){
        if (!test(k)) continue;
        const b = document.createElement('button'); b.className = 'tpl' + (k === chosenTpl ? ' on' : ''); b.title = t.hint;
        const cv = document.createElement('canvas'); b.appendChild(cv); b.append(t.name);
        b.onclick = () => { chosenTpl = k; $$('.tpl').forEach(x => x.classList.toggle('on', x === b)); tplHint(); };
        grid.appendChild(b);
        try { drawTplPreview(cv, k); } catch (err) { console.error('prévia do estilo', k, err); }   // uma prévia com problema não some com as outras
      }
    }
    tplHint();
  }
  function openStyles(){
    if (editing) closeEditor();
    openModal('#styleModal'); buildTplGrid();
    const pb = $('#tplPicked'); pb.hidden = !(pickMode && picked.size);
    pb.textContent = `Nos selecionados (${picked.size})`;
  }
  function applyTo(list){
    if (TEMPLATES[chosenTpl].trio && format !== 'retrato'){ format = 'retrato'; $('#format').value = format; }   // fotos empilhadas: 3:4
    list.forEach(sl => withDims(sl, () => applyTemplate(sl, chosenTpl)));
    lastTpl = chosenTpl; try { localStorage.setItem(STORE_TPL, lastTpl); } catch {}
    scriptTpl.value = lastTpl;
    closeModals(); selected = null; buildStrip(); fit();
    toast(`Estilo ${TEMPLATES[chosenTpl].name} aplicado em ${list.length} ${list.length > 1 ? 'stories' : 'story'} · Ctrl+Z desfaz`, 3200);
  }
  $('#styleBtn').onclick = openStyles;
  $('#tplAll').onclick = () => applyTo(slides);
  $('#tplThis').onclick = () => applyTo([S()]);
  $('#tplPicked').onclick = () => { const l = slides.filter(s => picked.has(s)); exitPick(); applyTo(l); };

  // --- manual + prompt ---
  $('#pTpl').innerHTML = tplOptions(); $('#pTpl').value = lastTpl;
  $('#manualEx').insertAdjacentHTML('beforeend', exampleOptions()); $('#manualEx').value = '0';
  const showEx = () => { $('#exampleTxt').textContent = EXAMPLES[$('#manualEx').value].text; };
  $('#manualEx').onchange = showEx; showEx();
  $('#useExample').onclick = () => { const ex = EXAMPLES[$('#manualEx').value]; openScript(ex.text); scriptTpl.value = ex.tpl; };

  function buildPrompt(){
    const tema = $('#pTema').value.trim() || '[ESCREVA AQUI O TEMA]';
    const qtd = $('#pQtd').value || 7, tom = $('#pTom').value.trim(), key = $('#pTpl').value, T = TEMPLATES[key];
    const lim = T.long ? 'até ~250 caracteres por bloco (parágrafos de 2 a 4 frases)' : 'no máximo ~120 caracteres por bloco';
    // caixinha + texto corrido (1 e 2): o adesivo com o tema, a pergunta do seguidor e a resposta em parágrafos curtos com destaques
    if (T.pgap) return `Crie um roteiro de Stories do Instagram no formato "respondendo dúvidas da caixinha" sobre: ${tema}
Quantidade: ${qtd} stories (uma pergunta de seguidor por story).${tom ? `\nTom: ${tom}.` : ''}
Estilo visual: ${T.name}.

Responda SOMENTE com o roteiro, dentro de um bloco de código, seguindo EXATAMENTE o formato abaixo (ele será lido automaticamente por um programa):

[modelo: ${key}]

# Story 1
[pergunta: Dúvidas sobre (tema).]
Pergunta do seguidor, curta, como ele escreveria?

Resposta direta em 1 ou 2 frases.

==Frase de impacto que corrige um erro comum.==

Explicação curta em 1 ou 2 frases.

*Conclusão ou orientação principal.*

# Story 2
[pergunta: Dúvidas sobre (tema).]
...

REGRAS DO FORMATO
1. A primeira linha é sempre "[modelo: ${key}]".
2. Cada story começa com uma linha "# Story N".
3. Logo abaixo do "# Story N" vem a linha "[pergunta: ...]" com o TÍTULO DO ADESIVO: o tema das dúvidas, curto (até ~45 caracteres), terminando com ponto, igual em todos os stories (ex.: [pergunta: Dúvidas sobre alimentação.]).
4. A linha seguinte é a PERGUNTA do seguidor (até ~80 caracteres, termina com "?"). Ela aparece dentro do adesivo, então não escreva "Pergunta:" antes.
5. Depois vem a resposta, em blocos separados por UMA linha em branco. Cada bloco tem 1 ou 2 frases (até ~180 caracteres). De 3 a 7 blocos por story; no total, no máximo ~650 caracteres de resposta por story.
6. Destaques (sempre uma frase ou um bloco inteiro, nunca palavras soltas):
   - ==entre sinais de igual== fica VERMELHO: a frase de impacto, o alerta ou o erro comum. Use 1 por story.
   - *entre asteriscos* fica AMARELO: a conclusão, a orientação principal ou os itens de uma lista. Use pelo menos 1 por story.
   - Os outros blocos ficam em letra branca normal, sem marcação.
7. Listas: um item por bloco, numerado e destacado em amarelo (ex.: *1. Faça refeições menores.*), depois de um bloco que apresenta a lista (ex.: Algumas estratégias podem ajudar:).
8. O último story fecha com uma chamada para ação (ex.: *Me chame no direct.*).
9. Não use markdown (sem **negrito**, sem listas com "-"), sem hashtags, sem emojis, sem linhas [imagem: ...] e não escreva nada fora do roteiro.`;
    if (T.sign) return `Crie uma sequência de frases para o feed do Instagram sobre: ${tema}
Quantidade: ${qtd} cards (um carrossel em que cada card tem UMA frase forte).${tom ? `
Tom: ${tom}.` : ''}

Responda SOMENTE com o roteiro, dentro de um bloco de código, seguindo EXATAMENTE o formato abaixo (ele será lido automaticamente por um programa):

[modelo: ${key}]

# Card 1
Uma frase forte e curta com *o trecho mais importante* entre asteriscos.

# Card 2
Outra frase que continua a ideia, com *o destaque* entre asteriscos.

REGRAS DO FORMATO
1. A primeira linha é sempre "[modelo: ${key}]".
2. Cada card começa com uma linha "# Card N" e tem UMA frase só (até ~110 caracteres).
3. Em cada frase, coloque entre *asteriscos* o trecho de 2 a 5 palavras que deve aparecer colorido (de preferência o final da frase). Só um trecho por frase.
4. Frases diretas, que funcionem sozinhas e façam a pessoa querer salvar ou compartilhar.
5. O último card tem uma chamada para ação curta (ex.: salve, compartilhe com alguém).
6. Não use outros símbolos de markdown, hashtags nem emojis, e não escreva nada fora do roteiro.`;
    if (T.cover) return `Crie um carrossel para o feed do Instagram sobre: ${tema}
Quantidade: ${qtd} cards (o primeiro é a capa).${tom ? `\nTom: ${tom}.` : ''}

Responda SOMENTE com o roteiro, dentro de um bloco de código, seguindo EXATAMENTE o formato abaixo (ele será lido automaticamente por um programa):

[modelo: ${key}]

# Card 1
[imagem: descrição curta da foto da capa]
Título forte da capa em uma frase.

Subtítulo curto que desperta curiosidade.

# Card 2
Parágrafo curto.

Outro parágrafo curto, uma ideia por parágrafo.

REGRAS DO FORMATO
1. A primeira linha é sempre "[modelo: ${key}]".
2. Cada card começa com uma linha "# Card N". Os blocos de um card são separados por uma linha em branco.
3. Card 1 (capa): linha "[imagem: ...]", um título de até ~70 caracteres e um subtítulo de até ~90 caracteres, sem asteriscos (a capa ganha um degradê de branco para roxo automaticamente).
4. Cards seguintes: de 4 a 8 parágrafos curtos (uma frase cada, no máximo ~100 caracteres), como uma conversa direta, em ritmo de frases curtas.
5. Não use asteriscos: o degradê de branco para roxo é aplicado automaticamente em todos os textos.
6. O último card termina com uma chamada para ação curta.
7. Não use outros símbolos de markdown, hashtags nem emojis, e não escreva nada fora do roteiro.`;
    if (T.look === 'revista') return `Crie um carrossel para o feed do Instagram no estilo "síntese de revista", sobre: ${tema}
Quantidade: ${qtd} cards (o primeiro é a capa).${tom ? `\nTom: ${tom}.` : ''}

Responda SOMENTE com o roteiro, dentro de um bloco de código, seguindo EXATAMENTE o formato abaixo (ele será lido automaticamente por um programa):

[modelo: ${key}]

# Card 1
[imagem: descrição curta da foto da capa]
Título forte da capa, em uma frase.

Por Nome do Autor.

# Card 2
Título curto deste card.

Primeiro tópico em uma frase curta.
Explicação do primeiro tópico em 1 ou 2 frases.

Segundo tópico em uma frase curta.
Explicação do segundo tópico em 1 ou 2 frases.

Por Nome do Autor, cargo ou contexto.
Uma linha final curta dizendo de onde veio o conteúdo.

REGRAS DO FORMATO
1. A primeira linha é sempre "[modelo: ${key}]".
2. Cada card começa com uma linha "# Card N".
3. Só o Card 1 (capa) leva a linha "[imagem: ...]". Ele tem o título (até ~70 caracteres) e, depois de UMA linha em branco, "Por Nome." em uma linha.
4. Nos outros cards, a primeira linha é o título do card. Depois vêm de 3 a 7 tópicos: o subtítulo do tópico numa linha e a explicação NA LINHA DE BAIXO, sem linha em branco entre os dois. Deixe UMA linha em branco entre um tópico e outro.
5. Subtítulos curtos, de preferência começando com um verbo (até ~45 caracteres). Explicações com até ~150 caracteres, com um exemplo concreto.
6. O último card termina com a assinatura: uma linha começando com "Por " e, logo abaixo, uma nota curta.
7. Não use markdown (sem **negrito**, sem listas com "-"), sem hashtags, sem emojis, e não escreva nada fora do roteiro.`;
    if (T.trio){
      const n = T.np || 3;
      return `Crie ${qtd} posts para o feed do Instagram sobre: ${tema}
Cada post tem ${n} fotos empilhadas e ${T.fade ? 'uma frase curta embaixo de cada foto' : `uma fala dividida em ${n} partes, uma embaixo de cada foto (como a legenda de um vídeo)`}.${tom ? `\nTom: ${tom}.` : ''}

Responda SOMENTE com o roteiro, dentro de um bloco de código, seguindo EXATAMENTE o formato abaixo (ele será lido automaticamente por um programa):

[modelo: ${key}]

# Post 1
[imagem: ${Array.from({ length:n }, (_, i) => `foto ${i + 1}`).join('; ')}]
${Array.from({ length:n }, (_, i) => T.fade ? `Frase ${i + 1} com *o trecho mais forte* entre asteriscos.` : i < n - 1 ? `Parte ${i + 1} da fala, terminando em vírgula,` : `parte final da fala, fechando a ideia.`).join('\n\n')}

# Post 2
...

REGRAS DO FORMATO
1. A primeira linha é sempre "[modelo: ${key}]".
2. Cada post começa com uma linha "# Post N".
3. Logo abaixo, "[imagem: ...]" com a sugestão das ${n} fotos, de cima para baixo, separadas por ponto e vírgula.
4. Depois vêm ${n} textos separados por UMA linha em branco: o primeiro vai na foto de cima e o último na de baixo.
5. ${T.fade ? 'Cada frase tem até ~110 caracteres e UM trecho de 2 a 5 palavras entre *asteriscos* (fica em negrito).' : 'As partes juntas formam uma frase só, como alguém falando. Cada parte tem até ~90 caracteres.'}
6. Não use markdown (sem **negrito**), sem hashtags, sem emojis, e não escreva nada fora do roteiro.`;
    }
    if (T.card) return `Crie um carrossel para o feed do Instagram no estilo "post de texto" (como um tweet), sobre: ${tema}
Quantidade: ${qtd} cards.${tom ? `\nTom: ${tom}.` : ''}

Responda SOMENTE com o roteiro, dentro de um bloco de código, seguindo EXATAMENTE o formato abaixo (ele será lido automaticamente por um programa):

[modelo: ${key}]

# Card 1
[imagem: descrição curta de uma imagem chamativa para acompanhar a abertura]
Uma pergunta ou frase forte, curta, que faça a pessoa querer arrastar para o lado.

# Card 2
Primeiro parágrafo.

Segundo parágrafo.

Terceiro parágrafo.

# Card 3
...

REGRAS DO FORMATO
1. A primeira linha é sempre "[modelo: ${key}]".
2. Cada card começa com uma linha "# Card N".
3. Só o Card 1 leva a linha "[imagem: ...]" (a imagem aparece embaixo do texto). Os outros cards são só texto.
4. O Card 1 tem UMA frase curta (até ~90 caracteres), de preferência uma pergunta provocativa.
5. Nos outros cards, escreva parágrafos curtos (1 a 3 frases cada), separados por UMA linha em branco. No máximo 6 parágrafos e ~550 caracteres por card.
6. Escreva como uma conversa direta com o leitor, em primeira pessoa quando fizer sentido. Pode usar uma objeção do leitor entre aspas para puxar o próximo card.
7. O último card fecha a ideia e tem uma chamada para ação (salvar, comentar ou compartilhar).
8. Não use markdown (sem **negrito**, sem listas com "-"), sem hashtags, sem emojis em excesso, e não escreva nada fora do roteiro.`;
    return `Crie um roteiro de Stories do Instagram sobre: ${tema}
Quantidade: ${qtd} stories.${tom ? `\nTom: ${tom}.` : ''}
Estilo visual: ${T.name} — ${T.hint}.

Responda SOMENTE com o roteiro, dentro de um bloco de código, seguindo EXATAMENTE o formato abaixo (ele será lido automaticamente por um programa):

[modelo: ${key}]

# Story 1
[imagem: descrição curta da foto ideal para este story]
Primeiro texto (título ou frase de abertura)

Segundo texto (apoio)

# Story 2
...

REGRAS DO FORMATO
1. A primeira linha é sempre "[modelo: ${key}]".
2. Cada story começa com uma linha "# Story N".
3. Logo abaixo do "# Story N", coloque "[imagem: ...]" com a sugestão da foto daquele story (e, se quiser, "| fundo: cor" para a cor de fundo quando não houver foto).
4. Dentro de um story, cada bloco de texto é separado por UMA linha em branco. Um bloco pode ter mais de uma linha. Use no máximo ${T.pgap ? 8 : T.q ? 7 : 3} blocos por story.
5. ${T.pgap ? 'O primeiro bloco de cada story é a PERGUNTA de um seguidor (vai no adesivo da caixinha; até ~120 caracteres, escrita como um seguidor escreveria). Os blocos seguintes são a resposta em texto corrido: parágrafos de 1 a 4 frases, no máximo ~900 caracteres somando todos os parágrafos do story. Pode usar tópicos numerados (1., 2., 3.), um por parágrafo. Destaque as ideias principais: *entre asteriscos* fica amarelo e ==entre sinais de igual== fica vermelho (use os dois, sem exagero; ex.: ==1. Não são líquidos:== *é isso que protege o seu patrimônio.* E o resto da frase normal)' : T.q ? 'O primeiro bloco de cada story é a PERGUNTA de um seguidor (vai no adesivo "Faça qualquer pergunta"; até ~120 caracteres, escrita como um seguidor escreveria). Os blocos seguintes são a resposta, em frases curtas e diretas, cada uma na sua caixa. Para um bloco em caixa branca, coloque [cor: branco] na linha de cima dele' : 'O primeiro bloco curto de cada story vira título automaticamente; os demais viram texto de apoio'}.
6. Opcional: para destacar um bloco, coloque logo acima dele uma linha entre colchetes com opções separadas por "|", por exemplo [cor: amarelo | tamanho: grande]. Opções permitidas:
   - fonte: clássico, leve, serifa, moderno, neon, máquina, forte
   - cor: branco, preto, vermelho, laranja, amarelo, verde, ciano, azul, roxo, rosa, marrom, cinza, dourado, ou #RRGGBB. Degradê: duas cores com ">" (ex.: rosa > laranja)
   - caixa: sem, sólida, translúcida
   - forma: linhas, bloco, faixa
   - alinhar: centro, esquerda, direita, justificado
   - posição: topo, meio, base
   - tamanho: pequeno, médio, grande, enorme
   Use essas opções com moderação: o estilo visual já cuida da aparência.
   Para deixar algumas palavras de outra cor, coloque-as entre *asteriscos* (ex.: Nunca desista *do que importa*).${T.accent2 ? ' Para uma segunda cor de destaque, use ==sinais de igual== (ex.: ==Prestem atenção:== o resto da frase).' : ''}
7. Textos fáceis de ler no celular: ${lim}. O primeiro story deve prender a atenção e o último deve ter uma chamada para ação.
8. Não use markdown (sem **negrito**, sem listas com "-") e não escreva nada fora do roteiro.`;
  }
  const refreshPrompt = () => { $('#promptTa').value = buildPrompt(); };
  ['#pTema','#pQtd','#pTom','#pTpl'].forEach(s => $(s).addEventListener('input', refreshPrompt));
  refreshPrompt();
  $('#manualBtn').onclick = () => { if (editing) closeEditor(); openModal('#manualModal'); };
  $('#copyPrompt').onclick = async () => {
    const t = $('#promptTa').value;
    try { await navigator.clipboard.writeText(t); }
    catch { $('#promptTa').select(); document.execCommand('copy'); }
    toast('Prompt copiado! Cole no ChatGPT e depois traga a resposta em 📝 Colar roteiro', 3500);
  };

  // ================= vídeo com transições =================
  // Cada story é desenhado uma vez numa imagem; depois um "relógio" mistura as imagens e o navegador grava o canvas (MediaRecorder).
  const VID_MIMES = ['video/mp4;codecs=avc1.640028', 'video/mp4;codecs=avc1.42E01E', 'video/mp4;codecs=avc1', 'video/mp4',
                     'video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'];
  const VID_MIMES_AUDIO = ['video/mp4;codecs=avc1.640028,mp4a.40.2', 'video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4;codecs=avc1,mp4a.40.2',
                           'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'];
  const vidMime = (withAudio = !!audio.buf) => window.MediaRecorder
    ? (withAudio ? VID_MIMES_AUDIO : VID_MIMES).find(m => { try { return MediaRecorder.isTypeSupported(m); } catch { return false; } }) : null;

  // ---- áudio de fundo ----
  // cada carrossel tem a sua música e o seu trecho (p.audio); `audio` aponta para a que está na tela
  const newAudio = () => ({ buf: null, name: '', url: null, el: null, peaks: null, start: 0, end: 0, at: 0 });
  const audioOf = p => p.audio || (p.audio = newAudio());
  let audio = newAudio();
  const fmtTime = s => `${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
  const aStartVal = (A = audio) => A.buf ? clamp(+A.start || 0, 0, Math.max(0, A.buf.duration - 0.5)) : 0;
  // trecho da música usado no vídeo: de aStartVal() até aEndVal() (campo vazio = até o fim)
  const aEndVal = (A = audio) => { if (!A.buf) return 0; const d = A.buf.duration, v = +A.end, st = aStartVal(A); return v > 0 ? clamp(v, Math.min(st + 0.5, d), d) : d; };
  const aLen = (A = audio) => A.buf ? Math.max(0.5, aEndVal(A) - aStartVal(A)) : 0;
  const readAudioInputs = () => { audio.start = +$('#aStart').value || 0; audio.end = +$('#aEnd').value || 0; };
  function stopAllPreview(){ projects.forEach(p => p.audio && p.audio.el && p.audio.el.pause()); }
  // coloca na tela a música/trecho de um carrossel
  function bindAudio(A){
    stopAudioPreview(); audio = A;
    $('#aStart').value = A.start || 0; $('#aEnd').value = A.end > 0 ? A.end : '';
    updateAudioUI();
  }
  function hookAudioEl(A){
    A.el = new Audio(A.url);
    A.el.onended = () => { if (audio === A) stopAudioPreview(); };
    A.el.ontimeupdate = () => { if (audio !== A) return; if (A.el.currentTime >= aEndVal(A) - 0.02) stopAudioPreview(); else drawWave(A.el.currentTime); };
  }
  function stopAudioPreview(){ if (audio.el){ audio.el.pause(); } $('#aPlay').textContent = '▶ Ouvir trecho'; drawWave(); }
  // onda sonora com as alças do trecho: arraste as bordas (ou o meio, para deslocar o trecho todo)
  const wave = $('#aWave');
  function drawWave(cursor){
    if (!audio.buf || !audio.peaks || !wave.clientWidth) return;
    const dpr = window.devicePixelRatio || 1, w = wave.clientWidth, h = wave.clientHeight || 64, dur = audio.buf.duration;
    wave.width = Math.round(w * dpr); wave.height = Math.round(h * dpr);
    const c = wave.getContext('2d'); c.scale(dpr, dpr);
    const a = aStartVal() / dur * w, b = aEndVal() / dur * w, pk = audio.peaks;
    for (let x = 0; x < w; x += 2){
      const amp = Math.max(1, pk[Math.min(pk.length - 1, Math.floor(x / w * pk.length))] * h * .46);
      c.fillStyle = x >= a && x <= b ? '#ee2a7b' : '#4a4a5a'; c.fillRect(x, h/2 - amp, 1.5, amp * 2);
    }
    c.fillStyle = '#fff'; c.fillRect(a - 1.5, 0, 3, h); c.fillRect(b - 1.5, 0, 3, h);
    if (cursor != null){ c.fillStyle = '#ffd60a'; c.fillRect(cursor / dur * w - 1, 0, 2, h); }
  }
  let wdrag = null;
  const waveT = e => { const r = wave.getBoundingClientRect(); return clamp((e.clientX - r.left) / r.width, 0, 1) * audio.buf.duration; };
  function setSel(a, b){
    const d = audio.buf.duration, r1 = v => Math.round(v * 10) / 10;
    $('#aStart').value = r1(a); $('#aEnd').value = b >= d - 0.05 ? '' : r1(b);
    updateVideoInfo();
  }
  wave.addEventListener('pointerdown', e => {
    if (!audio.buf) return; wave.setPointerCapture(e.pointerId);
    const t = waveT(e), a = aStartVal(), b = aEndVal(), tol = 12 / wave.clientWidth * audio.buf.duration;
    wdrag = Math.abs(t - a) <= tol ? { m:'a' } : Math.abs(t - b) <= tol ? { m:'b' } : t > a && t < b ? { m:'mv', off:t - a, len:b - a } : t < a ? { m:'a' } : { m:'b' };
    if (wdrag.m !== 'mv') wave.dispatchEvent(new PointerEvent('pointermove', { clientX:e.clientX, clientY:e.clientY, pointerId:e.pointerId }));
  });
  wave.addEventListener('pointermove', e => {
    if (!wdrag || !audio.buf) return;
    const t = waveT(e), a = aStartVal(), b = aEndVal(), d = audio.buf.duration;
    if (wdrag.m === 'a') setSel(clamp(t, 0, b - 0.5), b);
    else if (wdrag.m === 'b') setSel(a, clamp(t, a + 0.5, d));
    else { const st = clamp(t - wdrag.off, 0, d - wdrag.len); setSel(st, st + wdrag.len); }
  });
  wave.addEventListener('pointerup', () => { wdrag = null; });
  wave.addEventListener('pointercancel', () => { wdrag = null; });
  addEventListener('resize', () => drawWave());
  function updateAudioUI(){
    const has = !!audio.buf;
    $('#aName').textContent = has ? `${audio.name} · ${fmtTime(audio.buf.duration)}` : 'nenhum';
    $('#aName').title = has ? audio.name : '';
    $('#aPlay').hidden = $('#aDel').hidden = $('#aOpts').hidden = !has;
    $('#aForL').hidden = !vBatch; $('#aCopyAll').hidden = !(vBatch && has && projects.length > 1);
    if (vBatch) fillAudioFor();
    $('#aPick').textContent = has ? '🎵 Trocar música…' : '🎵 Escolher música…';
    if (has){ $('#aStart').max = Math.max(0, Math.floor(audio.buf.duration - 1)); $('#aEnd').max = Math.ceil(audio.buf.duration); }
    updateVideoInfo();
  }
  const sharedUrl = A => projects.some(p => p.audio && p.audio !== A && p.audio.url === A.url);
  $('#aPick').onclick = () => $('#aFile').click();
  $('#aFile').onchange = async e => {
    const f = e.target.files[0]; e.target.value = ''; if (!f) return;
    $('#aName').textContent = 'carregando…';
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const buf = await ctx.decodeAudioData(await f.arrayBuffer());
      ctx.close();
      stopAudioPreview(); if (audio.url && !sharedUrl(audio)) URL.revokeObjectURL(audio.url);
      audio.buf = buf; audio.name = f.name; audio.url = URL.createObjectURL(f); hookAudioEl(audio);
      const ch = [...Array(buf.numberOfChannels).keys()].map(k => buf.getChannelData(k)), N = 900, step = Math.max(1, Math.floor(buf.length / N));
      audio.peaks = Array.from({ length:N }, (_, i) => { let m = 0; for (const d of ch) for (let j = i * step, e = Math.min(buf.length, j + step); j < e; j += Math.max(1, step >> 5)) m = Math.max(m, Math.abs(d[j])); return m; });
      const mx = Math.max(...audio.peaks) || 1; audio.peaks = audio.peaks.map(v => v / mx);
      $('#aStart').value = 0; $('#aEnd').value = '';
    } catch {
      toast('Não consegui ler esse arquivo de áudio. Tente MP3, M4A ou WAV.');
    }
    updateAudioUI();
  };
  $('#aDel').onclick = () => {
    stopAudioPreview(); if (audio.url && !sharedUrl(audio)) URL.revokeObjectURL(audio.url);
    Object.assign(audio, newAudio()); $('#aStart').value = 0; $('#aEnd').value = '';
    updateAudioUI();
  };
  $('#aPlay').onclick = () => {
    if (!audio.el) return;
    if (!audio.el.paused) return stopAudioPreview();
    audio.el.currentTime = aStartVal(); audio.el.volume = +$('#aVol').value / 100;
    audio.el.play().catch(() => {}); $('#aPlay').textContent = '⏸ Parar';
  };
  // modo "todos": escolher de qual carrossel é a música que está sendo editada
  function fillAudioFor(){
    const sel = $('#aFor'), cur = projects.indexOf(projects.find(p => p.audio === audio));
    sel.textContent = '';
    projects.forEach((p, i) => { const o = document.createElement('option'); o.value = i; o.textContent = `${i + 1}. ${p.name}${p.audio?.buf ? ' 🎵' : ''}`; sel.appendChild(o); });
    sel.value = cur >= 0 ? cur : active;
  }
  $('#aFor').onchange = e => { readAudioInputs(); bindAudio(audioOf(projects[+e.target.value])); fillAudioFor(); };
  $('#aCopyAll').onclick = () => {
    readAudioInputs();
    if (!audio.buf) return;
    projects.forEach(p => {
      const A = audioOf(p); if (A === audio) return;
      if (A.url && A.url !== audio.url && !sharedUrl(A)) URL.revokeObjectURL(A.url);
      Object.assign(A, { buf: audio.buf, name: audio.name, url: audio.url, peaks: audio.peaks, start: audio.start, end: audio.end, at: audio.at }); hookAudioEl(A);
    });
    fillAudioFor(); updateVideoInfo(); toast('Música e trecho aplicados a todos os carrosséis.');
  };
  $('#aVol').oninput = e => { $('#aVolV').textContent = e.target.value + '%'; if (audio.el) audio.el.volume = e.target.value / 100; };
  ['#aStart', '#aEnd', '#aFit', '#aFade'].forEach(s => $(s).addEventListener('input', updateVideoInfo));
  let vjob = null, vidUrl = null, vidFile = null;
  const vidCanvas = $('#vidCanvas');
  function videoDims(q){
    const [w, h] = format === 'original' ? [1080, 1920] : FORMATS[format], k = q / w;
    return [Math.round(w*k/2)*2, Math.round(h*k/2)*2];
  }
  function slideFrame(sl, VW, VH, c){
    c = c || document.createElement('canvas'); c.width = VW; c.height = VH;
    const x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, VW, VH);
    withDims(sl, () => { const k = Math.min(VW/W, VH/H); x.setTransform(k, 0, 0, k, (VW - W*k)/2, (VH - H*k)/2); drawScene(x, sl, k, false); });
    return c;
  }
  const vList = () => $('#vScope').checked && picked.size ? slides.filter(s => picked.has(s)) : slides;
  // duração total do vídeo (campo "1:10" ou "70"); vazio = a soma dos stories. Se passar do total dos stories, eles repetem do começo.
  const parseDur = v => { v = String(v || '').trim().replace(',', '.'); if (!v) return 0; const m = v.split(':').map(Number); if (m.some(x => !isFinite(x) || x < 0)) return 0;
    const sec = m.length === 1 ? m[0] : m.length === 2 ? m[0]*60 + m[1] : m[0]*3600 + m[1]*60 + m[2]; return clamp(sec, 0, 3600); };
  // vídeos carregados: trecho usado (início/fim em s) e duração do clipe
  const vidEnd = v => v.end > 0 ? clamp(v.end, (v.start || 0) + 0.3, v.dur) : v.dur;
  const vidLen = v => Math.max(0.3, vidEnd(v) - (v.start || 0));
  // "Seguir o tamanho do vídeo" (janela de exportação) vale para todos os stories com vídeo; o clipe marcado no story sempre segue
  const isClip = v => !!(v.clip || $('#vFollow').checked);
  const slideDur = (sl, T) => sl.vid && isClip(sl.vid) ? vidLen(sl.vid) : sl.dur > 0 ? sl.dur : T;
  // linha do tempo: cada story fica `d` s e faz a transição de F s para o próximo (com D, repete do começo até completar)
  function vPlan(list, T, F, D){
    const n = list.length, slots = []; let st = 0;
    for (let j = 0; j < 3000; j++){
      if (!D && j >= n) break;
      const k = j % n, d = slideDur(list[k], T);
      slots.push({ k, st, d }); st += d + F;
      if (D && st >= D) break;
    }
    const last = slots[slots.length - 1];
    return { slots, total: D || (last ? last.st + last.d : 0) };
  }
  const vParams = (cnt, A = audio, lst = null) => {
    const D = parseDur($('#vDur').value);
    const type = $('#vType').value, F = type === 'cut' ? 0 : clamp(+$('#vFade').value || 3, 0.2, 10);
    let T = clamp(+$('#vHold').value || 5, 0.5, 60);
    const fit = !!(A.buf && $('#aFit').checked && !D), n = cnt ?? vList().length;
    if (fit && n){
      const fixed = lst ? lst.filter(sl => (sl.vid && isClip(sl.vid)) || sl.dur > 0) : [], free = n - fixed.length;
      if (free > 0) T = Math.max(1, (aLen(A) - (n - 1)*F - fixed.reduce((a, sl) => a + slideDur(sl, 0), 0)) / free);
    }
    return { type, T, F, q: +$('#vQ').value, fit, D };
  };
  let vBatch = false;
  // swap temporário de formato e logo (o desenho é síncrono, então só vale dentro de fn)
  const inProject = (p, fn) => { const sf = format, sg = logo; if (p){ format = p.format; logo = p.logo; } try { return fn(); } finally { format = sf; logo = sg; } };
  function updateBatchInfo(){
    syncProj();
    const list = projects.filter(p => p.slides.length), mime = vidMime(list.some(p => audioOf(p).buf)), { type, F, q } = vParams(1), fit = !!($('#aFit').checked && list.some(p => audioOf(p).buf));
    let total = 0, cards = 0;
    list.forEach(p => { const n = p.slides.length, { T, D } = vParams(n, audioOf(p), p.slides); total += vPlan(p.slides, T, F, D).total; cards += n; });
    $('#vFadeL').hidden = type === 'cut'; $('#vScopeL').hidden = true;
    $('#vHold').disabled = fit;
    const min = Math.floor(total / 60), sec = Math.round(total % 60);
    $('#vInfo').innerHTML = !mime ? '⚠️ Este navegador não consegue gravar vídeo. Use o Chrome, Edge ou Safari atualizados.'
      : `<b>${list.length}</b> ${list.length > 1 ? 'carrosséis' : 'carrossel'} · ${cards} cards · gravação total ≈ <b>${min ? min + ' min ' : ''}${sec} s</b>, em tempo real, um vídeo depois do outro (deixe esta aba aberta). Sai um <b>ZIP</b> com um vídeo por carrossel, no formato de cada um.`;
    $('#vGo').disabled = !mime || !list.length;
  }
  function updateVideoInfo(){
    readAudioInputs(); plDirty(); syncVidSound();
    const hold = $('#vHold'), D0 = parseDur($('#vDur').value), willFit = !!(audio.buf && $('#aFit').checked && !D0);
    $('#aFit').disabled = !!D0;
    if (willFit && !hold.disabled) hold.dataset.prev = hold.value;            // guarda o tempo manual
    if (!willFit && hold.disabled && hold.dataset.prev) hold.value = hold.dataset.prev;  // e devolve ao desligar
    if (vBatch){
      if (audio.buf){ $('#aSel').textContent = `Trecho: ${fmtTime(aStartVal())} → ${fmtTime(aEndVal())} · ${Math.round(aLen())} s`; drawWave(); }
      updateBatchInfo(); return;
    }
    const vl = vList(), n = vl.length, { type, T, F, q, fit, D } = vParams(undefined, audio, vl), [VW, VH] = videoDims(q), mime = vidMime();
    const { total, slots: slotList } = vPlan(vl, T, F, D), slots = slotList.length;
    $('#vFadeL').hidden = type === 'cut';
    $('#vScopeL').hidden = !(pickMode && picked.size);
    if (fit) hold.value = Math.round(T*10)/10;
    hold.disabled = fit;
    let aInfo = '';
    if (audio.buf){
      const left = aLen();
      aInfo = ` · 🎵 com música${left + 0.05 < total ? ' (o trecho da música é curto: ele vai repetir)' : ''}`;
      $('#aSel').textContent = `Trecho: ${fmtTime(aStartVal())} → ${fmtTime(aEndVal())} · ${Math.round(left)} s`; drawWave();
    }
    $('#vInfo').innerHTML = !mime ? '⚠️ Este navegador não consegue gravar vídeo. Use o Chrome, Edge ou Safari atualizados.'
      : `${n} ${n > 1 ? 'stories' : 'story'} · duração ≈ <b>${fmtTime(total)}</b>${slots > n ? ` (os stories repetem do começo: ${slots} no total)` : ''}${fit ? ` (${(Math.round(T*10)/10).toString().replace('.', ',')} s por story)` : ''} · ${VW}×${VH} · ${mime.includes('mp4') ? '<b>MP4</b>' : '<b>WebM</b> (⚠️ o Instagram pode não aceitar WebM — use o Chrome/Edge atualizado para gerar MP4)'}${aInfo}`;
    $('#vGo').disabled = !mime || !n;
  }
  function openVideo(batch){
    if (editing) closeEditor();
    vBatch = batch === true;
    stopAllPreview(); bindAudio(audioOf(projects[active]));
    openModal('#videoModal');
    $('#vTitle').textContent = vBatch ? '🎬 Exportar vídeos de todos os carrosséis' : '🎬 Exportar vídeo';
    $('#vGo').textContent = vBatch ? '🎬 Gerar todos os vídeos' : '🎬 Gerar vídeo';
    $('#vDown').textContent = vBatch ? '⬇ Baixar ZIP dos vídeos' : '⬇ Baixar vídeo';
    $('#vScope').checked = !vBatch && pickMode && picked.size > 0;
    $('#vDone').hidden = true; $('#vidOut').hidden = true; vidCanvas.hidden = false;
    $('#vBar').style.width = '0'; $('#vStatus').textContent = '';
    PL.t = 0; PL.dirty = true; $('#vPrev').textContent = '▶ Prévia';
    updateVideoInfo();
    renderTimeline();
    // prévia: primeiro story
    syncProj();
    const first = vBatch ? projects[0] : null, list = vBatch ? first.slides : vList();
    inProject(first, () => {
      const [VW, VH] = videoDims(540);
      vidCanvas.width = VW; vidCanvas.height = VH;
      if (list[0]) vidCanvas.getContext('2d').drawImage(slideFrame(list[0], VW, VH), 0, 0);
    });
  }
  ['#vHold','#vDur','#vFollow','#vType','#vFade','#vQ','#vScope'].forEach(s => $(s).addEventListener('input', updateVideoInfo));
  $('#videoBtn').onclick = () => openVideo();
  $('#vCancel').onclick = () => vjob && vjob.cancel();

  // ---- sessão: linha do tempo pronta para desenhar (quadros dos stories + <video> dos stories com vídeo) ----
  async function buildSession(list, proj, q, prm){
    const { type, T, F, D } = prm, { slots, total } = vPlan(list, T, F, D);
    await document.fonts.ready;
    const { VW, VH, frames } = inProject(proj, () => { const [VW, VH] = videoDims(q); return { VW, VH, frames: list.map(sl => slideFrame(sl, VW, VH)) }; });
    const vstate = new Map(), liveCv = new Map();
    const slotVid = j => list[slots[j].k].vid;
    const vElOf = j => {
      let st = vstate.get(j); if (st) return st;
      const v = slotVid(j); if (!v) return null;
      const el = document.createElement('video'); el.muted = true; el.playsInline = true; el.preload = 'auto'; el.src = v.url; el.currentTime = v.start || 0;
      st = { el, started:false }; vstate.set(j, st); return st;
    };
    const vidAt = (j, t) => {   // posição do vídeo no instante t
      const v = slotVid(j), rel = Math.max(0, t - slots[j].st), len = vidLen(v);
      return (v.start || 0) + (isClip(v) ? Math.min(rel, len - 0.05) : rel % len);
    };
    // camada de cima (textos/logo) desenhada uma vez por story; por quadro só o fundo (vídeo) é redesenhado
    const overlays = new Map();
    const overlayOf = k => {
      let o = overlays.get(k); if (o) return o;
      const sl = list[k]; o = document.createElement('canvas'); o.width = VW; o.height = VH;
      const x = o.getContext('2d');
      inProject(proj, () => withDims(sl, () => { const kk = Math.min(VW/W, VH/H); x.setTransform(kk, 0, 0, kk, (VW - W*kk)/2, (VH - H*kk)/2); drawOverlay(x, sl, kk, false); }));
      overlays.set(k, o); return o;
    };
    const liveFrame = j => {
      const k = slots[j].k, sl = list[k], st = vElOf(j);
      if (!st || st.el.readyState < 2) return frames[k];
      let c = liveCv.get(k); if (!c){ c = document.createElement('canvas'); c.width = VW; c.height = VH; liveCv.set(k, c); }
      const si = sl.img, sb = sl.blur, ov = overlayOf(k);
      st.n = (st.n || 0) + 1; if (st.n % 10 === 1) st.blurC = null;   // o desfoque do fundo é refeito de vez em quando, não a cada quadro
      try {
        sl.img = st.el; sl.blur = st.blurC || null;
        inProject(proj, () => withDims(sl, () => {
          const x = c.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = '#000'; x.fillRect(0, 0, VW, VH);
          const kk = Math.min(VW/W, VH/H); x.setTransform(kk, 0, 0, kk, (VW - W*kk)/2, (VH - H*kk)/2);
          drawSceneBase(x, sl, kk, false); x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(ov, 0, 0);
        }));
        st.blurC = sl.blur;
      } finally { sl.img = si; sl.blur = sb; }
      return c;
    };
    const frameOf = j => slotVid(j) ? liveFrame(j) : frames[slots[j].k];
    const curSlot = t => { let cj = 0; slots.forEach((sl, j) => { if (sl.st <= t) cj = j; }); return cj; };
    const S = {
      list, proj, slots, total, F, type, VW, VH, frames, vbufs:null,
      // durante a reprodução: liga os <video> perto do momento de cada story e mantém o sincronismo
      tickVideos(t){
        const cj = curSlot(t);
        for (let j = Math.max(0, cj - 1); j <= Math.min(slots.length - 1, cj + 2); j++){
          const v = slotVid(j); if (!v) continue;
          const st = vElOf(j), el = st.el;
          if (t >= slots[j].st && t < slots[j].st + slots[j].d + F + 0.1){
            const want = vidAt(j, t), end = vidEnd(v);
            if (!st.started){ if (Math.abs(el.currentTime - want) > 0.15) el.currentTime = want; st.started = true; }
            if (isClip(v) && want >= end - 0.06) el.pause();
            else { if (el.paused) el.play().catch(() => {}); if (Math.abs(el.currentTime - want) > 0.4) el.currentTime = want; }
          }
        }
        for (const [j, st] of vstate) if (j < cj - 1){ st.el.pause(); st.el.removeAttribute('src'); st.el.load(); vstate.delete(j); }
      },
      pauseVideos(){ vstate.forEach(st => { st.el.pause(); st.started = false; }); },
      // parado: posiciona os vídeos do instante t e chama again() quando o quadro estiver pronto
      seekVideos(t, again){
        const cj = curSlot(t);
        for (let j = Math.max(0, cj - 1); j <= Math.min(slots.length - 1, cj + 1); j++){
          if (!slotVid(j)) continue; const st = vElOf(j); st.started = false; st.el.pause();
          const want = vidAt(j, t); if (Math.abs(st.el.currentTime - want) > 0.03){ st.el.addEventListener('seeked', again, { once:true }); st.el.currentTime = want; }
        }
      },
      paintTo(x, t){
        const j = curSlot(t), sl = slots[j], pos = t - sl.st, last = j === slots.length - 1;
        x.globalAlpha = 1;
        if (last || pos < sl.d || !F){ x.drawImage(frameOf(j), 0, 0); return sl.k; }
        const a = (pos - sl.d) / F, e = a*a*(3 - 2*a), fa = frameOf(j), fb = frameOf(j + 1);   // suavizado
        if (type === 'black'){
          x.fillStyle = '#000'; x.fillRect(0, 0, VW, VH);
          x.globalAlpha = e < .5 ? 1 - e*2 : (e - .5)*2; x.drawImage(e < .5 ? fa : fb, 0, 0);
        } else { x.drawImage(fa, 0, 0); x.globalAlpha = e; x.drawImage(fb, 0, 0); }
        x.globalAlpha = 1; return sl.k;
      },
      dispose(){ vstate.forEach(st => { st.el.pause(); st.el.removeAttribute('src'); st.el.load(); }); vstate.clear(); },
      // espera o primeiro vídeo carregar (para o primeiro quadro não sair em branco)
      async ready(){ const st = slots.length && slotVid(0) && vElOf(0); if (st) await Promise.race([new Promise(r => { if (st.el.readyState >= 2) r(); else st.el.addEventListener('loadeddata', r, { once:true }); }), new Promise(r => setTimeout(r, 4000))]); }
    };
    return S;
  }
  // decodifica o som dos vídeos dos stories (uma vez por sessão)
  async function ensureVbufs(S, actx, onStatus){
    if (S.vbufs) return; S.vbufs = new Map();
    for (const sl of S.list) if (sl.vid && sl.vid.vol > 0 && !S.vbufs.has(sl.vid)){
      onStatus && onStatus();
      try { S.vbufs.set(sl.vid, await actx.decodeAudioData(await sl.vid.file.arrayBuffer())); sl.vid.noAudio = false; }
      catch { S.vbufs.set(sl.vid, null); sl.vid.noAudio = true; toast(`Não achei som em "${sl.vid.name}" (o arquivo não tem áudio ou o navegador não conseguiu ler).`, 5000); }
    }
  }
  // confere em segundo plano se o vídeo carregado tem som, para avisar logo
  async function probeVidAudio(vid){
    if (vid.file.size > 200 * 1048576){ return; }
    let ctx; try { ctx = new (window.AudioContext || window.webkitAudioContext)(); await ctx.decodeAudioData(await vid.file.arrayBuffer()); vid.noAudio = false; }
    catch { vid.noAudio = true; }
    finally { try { ctx && ctx.close(); } catch {} }
    if (slides.some(sl => sl.vid === vid)) syncVidUI(S());
    if (vid.noAudio) toast(`"${vid.name}" não tem som (ou o navegador não conseguiu ler o áudio). O vídeo toca mudo.`, 6000);
  }
  const stopNodes = nodes => nodes.forEach(n => { try { n.stop(); } catch {} });
  // agenda música + som dos vídeos a partir do instante tp da linha do tempo; t0 = relógio do AudioContext em que tp toca
  function scheduleMix(actx, out, S, A, tp, t0){
    const nodes = [], { slots, total, F, list } = S, when = ts => t0 + Math.max(0, ts - tp);
    const ramp = (g, pts) => {
      let v0 = pts[pts.length - 1][1];
      if (tp <= pts[0][0]) v0 = pts[0][1];
      else for (let i = 1; i < pts.length; i++) if (tp < pts[i][0]){ const [ta, va] = pts[i - 1], [tb, vb] = pts[i]; v0 = va + (vb - va) * (tp - ta) / (tb - ta || 1); break; }
      g.gain.setValueAtTime(v0, t0);
      pts.forEach(([ta, val]) => { if (ta > tp) g.gain.linearRampToValueAtTime(val, t0 + ta - tp); });
    };
    // silêncio contínuo: a faixa de áudio não termina antes do vídeo quando só alguns stories têm som
    const keep = actx.createConstantSource(); keep.offset.value = 0; keep.connect(out); keep.start(t0); keep.stop(t0 + Math.max(0, total - tp) + 0.4); nodes.push(keep);
    if (A.buf){
      const at = Math.max(0, A.at || 0), avail = total - at, vol = +$('#aVol').value / 100, off = aStartVal(A), segLen = aLen(A);
      if (avail > 0.05 && tp < total){
        const looping = segLen + 0.02 < avail, el = Math.max(0, tp - at), o = looping ? off + (el % segLen) : off + el;
        const g = actx.createGain(), s2 = actx.createBufferSource(); s2.buffer = A.buf;
        if (looping){ s2.loop = true; s2.loopStart = off; s2.loopEnd = off + segLen; }
        if ($('#aFade').checked){ const fi = Math.min(1, avail/6), fo = Math.min(2.5, avail/4); ramp(g, [[at, 0], [at + fi, vol], [total - fo, vol], [total, 0]]); }
        else g.gain.value = vol;
        s2.connect(g).connect(out);
        if (looping) s2.start(when(at), o); else if (el < segLen) s2.start(when(at), o, segLen - el);
        nodes.push(s2);
      }
    }
    slots.forEach(sl => {
      const v = list[sl.k].vid, buf = v && S.vbufs && S.vbufs.get(v); if (!buf || !(v.vol > 0)) return;
      const a0 = sl.st, a1 = sl.st + sl.d, aEnd = a1 + F, len = vidLen(v), off = v.start || 0;
      if (aEnd <= tp) return;
      const ts = Math.max(a0, tp), rel = ts - a0, g = actx.createGain(), s2 = actx.createBufferSource();
      s2.buffer = buf; s2.connect(g).connect(out);
      ramp(g, [[a0, v.vol], [a1, v.vol], [aEnd, 0]]);
      if (isClip(v)){ if (rel >= len) return; s2.start(when(ts), off + rel, len - rel); }
      else if (len < sl.d + F){ s2.loop = true; s2.loopStart = off; s2.loopEnd = off + len; s2.start(when(ts), off + (rel % len)); s2.stop(when(aEnd)); }
      else s2.start(when(ts), off + rel, aEnd - ts);
      nodes.push(s2);
    });
    return nodes;
  }

  async function makeVideo(opts = {}){
    plStop();
    const list = opts.list || vList(), A = opts.audio || audio;
    const hasVidSound = list.some(sl => sl.vid && sl.vid.vol > 0);
    const mime = vidMime(!!A.buf || hasVidSound); if (!mime || !list.length) return null;
    const prm = vParams(list.length, A, list), q = prm.q, n = list.length, pre = opts.prefix || '';
    $('#vGo').hidden = $('#vPrev').hidden = true; $('#vCancel').hidden = false; $('#vDone').hidden = true; $('#vidOut').hidden = true; vidCanvas.hidden = false;
    $('#vStatus').textContent = pre + 'Preparando os stories…';
    const S = await buildSession(list, opts.proj, q, prm), { VW, VH, total } = S;
    vidCanvas.width = VW; vidCanvas.height = VH;
    const x = vidCanvas.getContext('2d');
    await S.ready(); S.paintTo(x, 0);
    stopAudioPreview();
    const stream = vidCanvas.captureStream(30);
    // áudio: música de fundo + som dos vídeos, mixados num AudioContext (e gravados juntos)
    let actx = null, mix = [];
    if (A.buf || hasVidSound){
      actx = new (window.AudioContext || window.webkitAudioContext)();
      await actx.resume().catch(() => {});
      const dest = actx.createMediaStreamDestination();
      stream.addTrack(dest.stream.getAudioTracks()[0]);
      await ensureVbufs(S, actx, () => { $('#vStatus').textContent = pre + 'Lendo o som dos vídeos…'; });
      mix = scheduleMix(actx, dest, S, A, 0, actx.currentTime + 0.05);
    }
    const clockNow = () => actx ? actx.currentTime : performance.now() / 1000;
    const rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: q >= 1080 ? 10_000_000 : 6_000_000, audioBitsPerSecond: 192_000 });
    const chunks = []; rec.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
    const stopped = new Promise(r => rec.onstop = r);
    let elapsed = 0, last = clockNow(), paused = false, cancelled = false;
    vjob = { cancel(){ cancelled = true; } };
    const onVis = async () => {
      if (document.hidden && rec.state === 'recording'){ rec.pause(); paused = true; S.pauseVideos(); if (actx) await actx.suspend(); }
      else if (!document.hidden && paused){ if (actx) await actx.resume(); last = clockNow(); rec.resume(); paused = false; }
    };
    document.addEventListener('visibilitychange', onVis);
    rec.start(1000);
    last = clockNow();
    let nextAt = performance.now();
    await new Promise(done => {
      const tick = () => {
        if (cancelled) return done();
        const now = clockNow();
        if (!paused) elapsed += now - last;
        last = now;
        const t = Math.min(elapsed, total); if (!paused) S.tickVideos(t); const i = S.paintTo(x, t);
        $('#vBar').style.width = (100 * t / total) + '%';
        $('#vStatus').textContent = paused ? '⏸ Pausado — volte para esta aba para continuar'
          : pre + `⏺ Gravando… ${Math.floor(t)} s de ${Math.round(total)} s · story ${i + 1} de ${n}`;
        if (elapsed >= total + 0.25) return done();
        nextAt += 1000/30; const wait = nextAt - performance.now(); if (wait < -80) nextAt = performance.now();   // cadência fixa de 30 quadros/s (desconta o tempo gasto desenhando)
        setTimeout(tick, Math.max(0, wait));
      };
      tick();
    });
    document.removeEventListener('visibilitychange', onVis);
    S.dispose();
    if (rec.state !== 'inactive') rec.stop();
    await stopped; stream.getTracks().forEach(t => t.stop()); vjob = null;
    if (actx){ stopNodes(mix); actx.close(); }
    $('#vGo').hidden = $('#vPrev').hidden = false; $('#vCancel').hidden = true;
    PL.dirty = true;
    if (cancelled){ $('#vStatus').textContent = 'Gravação cancelada.'; $('#vBar').style.width = '0'; return null; }
    const ext = mime.includes('mp4') ? 'mp4' : 'webm', blob = new Blob(chunks, { type: mime.split(';')[0] });
    if (opts.batch) return { blob, ext, total, VW, VH };
    if (vidUrl) URL.revokeObjectURL(vidUrl);
    vidUrl = URL.createObjectURL(blob);
    syncProj(); vidFile = new File([blob], `${projects.length > 1 ? slugOf(projects[active].name) : 'stories'}.${ext}`, { type: blob.type });
    const out = $('#vidOut'); out.src = vidUrl; out.hidden = false; vidCanvas.hidden = true;
    $('#vDone').hidden = false; $('#vShare').hidden = !(coarse && navigator.canShare?.({ files:[vidFile] }));
    $('#vStatus').textContent = `✅ Pronto! Vídeo de ${Math.round(total)} s · ${ext.toUpperCase()} · ${VW}×${VH} · ${(blob.size/1048576).toFixed(1)} MB`;
    download(blob, vidFile.name);
    return { blob, ext, total, VW, VH };
  }

  // ---- player + trilha (timeline): tocar/pausar, ir a qualquer ponto, ajustar o tempo de cada story e a entrada da música ----
  const PL = { S:null, dirty:true, t:0, playing:false, actx:null, nodes:[], t0:0, tp:0, timer:0, pps:40, building:null };
  const tlCtx = () => {
    syncProj();
    const proj = vBatch ? (projects.find(q => q.audio === audio) || projects[active]) : projects[active];
    return { proj, list: vBatch ? proj.slides : vList(), A: audio };
  };
  function plStop(){ plPause(); if (PL.S){ PL.S.dispose(); PL.S = null; } PL.dirty = true; }
  function plPause(ended){
    if (!PL.playing) return; PL.playing = false; clearTimeout(PL.timer); stopNodes(PL.nodes); PL.nodes = [];
    PL.S && PL.S.pauseVideos(); $('#vPrev').textContent = '▶ Prévia'; if (ended) $('#vStatus').textContent = 'Fim da prévia. Gostou? Clique em Gerar vídeo.';
  }
  function plDirty(){ plPause(); PL.dirty = true; if (PL.S){ PL.S.dispose(); PL.S = null; } if ($('#videoModal.open')) renderTimeline(); }
  async function plSession(){
    if (PL.S && !PL.dirty) return PL.S;
    if (PL.building) return PL.building;
    PL.building = (async () => {
      const { proj, list, A } = tlCtx(); if (!list.length) return null;
      if (PL.S) PL.S.dispose();
      const S = await buildSession(list, proj, 540, vParams(list.length, A, list));
      PL.S = S; PL.dirty = false; vidCanvas.width = S.VW; vidCanvas.height = S.VH; await S.ready();
      return S;
    })();
    try { return await PL.building; } finally { PL.building = null; }
  }
  const plCtx2d = () => vidCanvas.getContext('2d');
  function plHead(){
    const total = PL.S ? PL.S.total : tlPlan().total;
    $('#plTime').textContent = `${fmtTime(PL.t)} / ${fmtTime(total)}`;
    const h = $('#tlHead'); h.style.left = (PL.t * PL.pps) + 'px';
    const sc = $('#tlScroll'), hx = PL.t * PL.pps;
    if (PL.playing && (hx > sc.scrollLeft + sc.clientWidth - 30 || hx < sc.scrollLeft)) sc.scrollLeft = Math.max(0, hx - sc.clientWidth * .3);
  }
  async function plShow(t){   // mostra o quadro do instante t (parado)
    const S = await plSession(); if (!S) return;
    PL.t = clamp(t, 0, S.total); vidCanvas.hidden = false; $('#vidOut').hidden = true;
    const draw = () => { if (!PL.playing) S.paintTo(plCtx2d(), PL.t); };
    S.seekVideos(PL.t, draw); draw(); plHead();
  }
  async function plPlay(){
    if (vjob) return;
    const S = await plSession(); if (!S) return;
    if (PL.t >= S.total - 0.05) PL.t = 0;
    vidCanvas.hidden = false; $('#vidOut').hidden = true; stopAudioPreview();
    PL.actx ||= new (window.AudioContext || window.webkitAudioContext)();
    await PL.actx.resume().catch(() => {});
    $('#vStatus').textContent = 'Preparando o som…';
    await ensureVbufs(S, PL.actx);
    if (PL.S !== S || PL.dirty) return;
    const actx = PL.actx, x = plCtx2d();
    PL.tp = PL.t; PL.t0 = actx.currentTime + 0.05; PL.nodes = scheduleMix(actx, actx.destination, S, audio, PL.tp, PL.t0);
    PL.playing = true; $('#vPrev').textContent = '⏸ Pausar'; $('#vStatus').textContent = '';
    let nextAt = performance.now();
    const loop = () => {
      if (!PL.playing) return;
      const t = PL.tp + Math.max(0, actx.currentTime - PL.t0); PL.t = Math.min(t, S.total);
      S.tickVideos(PL.t); const k = S.paintTo(x, PL.t); plHead();
      $('#vStatus').textContent = `▶ story ${k + 1} de ${S.list.length}`;
      if (t >= S.total){ plPause(true); return; }
      nextAt += 1000/30; const wait = nextAt - performance.now(); if (wait < -80) nextAt = performance.now();
      PL.timer = setTimeout(loop, Math.max(0, wait));
    };
    loop();
  }
  // som original dos vídeos: liga/desliga e volume (vale para todos os stories com vídeo; o ajuste fino por story fica em Foto → Vídeo do story)
  const sndVids = () => (vBatch ? projects.flatMap(p => p.slides) : vList()).filter(sl => sl.vid).map(sl => sl.vid);
  function syncVidSound(){
    syncProj(); const vids = sndVids(), box = $('#vSndBox'); box.hidden = !vids.length; $('#vFollowL').hidden = !vids.length; if (!vids.length) return;
    const on = vids.some(v => v.vol > 0), mx = Math.max(...vids.map(v => v.vol));
    if (document.activeElement !== $('#vSndOn')) $('#vSndOn').checked = on;
    if (on && document.activeElement !== $('#vSndVol')) $('#vSndVol').value = Math.round(mx * 100);
    $('#vSndVolV').textContent = $('#vSndVol').value + '%';
    $('#vFollowL').hidden = false;
    const mute = vids.filter(v => v.noAudio).length;
    $('#vSndInfo').textContent = `${vids.length} ${vids.length > 1 ? 'vídeos' : 'vídeo'}` + (mute ? ` · 🔇 ${mute} sem som no arquivo` : '');
  }
  const setVidSound = () => {
    const on = $('#vSndOn').checked, v = clamp(+$('#vSndVol').value / 100, 0, 1) || (on ? 1 : 0);
    if (on && !+$('#vSndVol').value) $('#vSndVol').value = 100;
    sndVids().forEach(x => { x.vol = on ? v : 0; });
    scheduleCommit(); scheduleSave(); updateVideoInfo();
  };
  $('#vSndOn').onchange = setVidSound; $('#vSndVol').oninput = () => { $('#vSndOn').checked = true; setVidSound(); };
  const plToggle = () => PL.playing ? plPause() : plPlay();
  $('#vPrev').onclick = plToggle;
  document.addEventListener('visibilitychange', () => { if (document.hidden) plPause(); });

  // desenho da trilha
  function tlPlan(){ const { list, A } = tlCtx(), prm = vParams(list.length, A, list); return { list, prm, ...vPlan(list, prm.T, prm.F, prm.D) }; }
  function renderTimeline(){
    const wrap = $('#tlInner'); if (!$('#videoModal.open')) return;
    const { proj, list, A } = tlCtx(); wrap.textContent = '';
    if (!list.length){ $('#tl').hidden = true; return; }
    $('#tl').hidden = false;
    const { prm, slots, total } = tlPlan(), sc = $('#tlScroll');
    PL.pps = clamp((sc.clientWidth - 8) / Math.max(1, total), 14, 140);
    const pps = PL.pps; wrap.style.width = Math.ceil(total * pps + 8) + 'px';
    const ruler = document.createElement('div'); ruler.className = 'tl-ruler';
    const step = pps >= 60 ? 1 : pps >= 30 ? 2 : pps >= 18 ? 5 : 10;
    for (let s = 0; s <= total; s += step){ const m = document.createElement('span'); m.style.left = (s * pps) + 'px'; m.textContent = fmtTime(s); ruler.appendChild(m); }
    wrap.appendChild(ruler);
    const track = document.createElement('div'); track.className = 'tl-track'; wrap.appendChild(track);
    const n = list.length;
    slots.forEach((sl, j) => {
      const s = list[sl.k], b = document.createElement('div');
      b.className = 'tl-blk' + (s.vid ? ' vid' : '') + (j >= n ? ' rep' : ''); b.dataset.j = j; b.dataset.k = sl.k;
      b.style.left = (sl.st * pps) + 'px'; b.style.width = Math.max(4, sl.d * pps) + 'px';
      const cv = document.createElement('canvas'); b.appendChild(cv);
      const lb = document.createElement('span'); lb.textContent = `${sl.k + 1}${s.vid ? ' 🎞' : ''} · ${(Math.round(sl.d * 10) / 10).toString().replace('.', ',')} s`; b.appendChild(lb);
      if (j < n && !(s.vid && isClip(s.vid))){ const rz = document.createElement('i'); rz.className = 'tl-rz'; rz.title = 'Arraste para mudar o tempo deste story'; b.appendChild(rz); }
      track.appendChild(b);
      drawThumbIn(proj, sl.k, cv, 38);
    });
    const mus = document.createElement('div'); mus.className = 'tl-music'; wrap.appendChild(mus);
    if (A.buf){
      const at = Math.min(A.at || 0, Math.max(0, total - 0.5)), m = document.createElement('div'); m.className = 'tl-mus';
      m.style.left = (at * pps) + 'px'; m.style.width = Math.max(20, (total - at) * pps) + 'px';
      const cv = document.createElement('canvas'); cv.width = Math.round(Math.max(20, (total - at) * pps)); cv.height = 28; m.appendChild(cv);
      const lb = document.createElement('span'); lb.textContent = '🎵 ' + A.name; m.appendChild(lb); mus.appendChild(m);
      const c = cv.getContext('2d'), segLen = aLen(A), off = aStartVal(A), dur = A.buf.duration; c.fillStyle = 'rgba(255,255,255,.55)';
      if (A.peaks) for (let px = 0; px < cv.width; px++){
        const ts = (px / pps), pos = off + (segLen > 0 ? ts % segLen : 0), v = A.peaks[Math.min(A.peaks.length - 1, Math.floor(pos / dur * A.peaks.length))] || 0, h = Math.max(1, v * 24);
        c.fillRect(px, 14 - h/2, 1, h);
      }
    } else { mus.classList.add('empty'); mus.textContent = '🎵 sem música (escolha uma em "Áudio de fundo")'; }
    const head = document.createElement('div'); head.id = 'tlHead'; wrap.appendChild(head);
    plHead();
  }
  // interações: arrastar na trilha = ir ao ponto; borda do story = tempo; barra da música = onde ela entra
  {
    const inner = $('#tlInner'); let drag = null;
    const tAt = e => clamp((e.clientX - inner.getBoundingClientRect().left) / PL.pps, 0, 1e6);
    inner.addEventListener('pointerdown', e => {
      inner.setPointerCapture(e.pointerId);
      const rz = e.target.closest('.tl-rz'), mus = e.target.closest('.tl-mus');
      if (rz){ const k = +rz.parentNode.dataset.k, sl = tlCtx().list[k]; drag = { m:'dur', k, x0:e.clientX, d0: slideDur(sl, tlPlan().prm.T) }; plPause(); }
      else if (mus){ drag = { m:'mus', x0:e.clientX, a0:audio.at || 0 }; }
      else { drag = { m:'seek' }; plPause(); plShow(tAt(e)); }
    });
    inner.addEventListener('pointermove', e => {
      if (!drag) return;
      if (drag.m === 'seek') plShow(tAt(e));
      else if (drag.m === 'dur'){
        const nd = Math.max(0.5, Math.round((drag.d0 + (e.clientX - drag.x0) / PL.pps) * 10) / 10);
        const b = inner.querySelector(`.tl-blk[data-k="${drag.k}"]:not(.rep)`); tlCtx().list[drag.k].dur = nd; drag.moved = true;
        if (b){ b.style.width = (nd * PL.pps) + 'px'; b.querySelector('span').textContent = b.querySelector('span').textContent.replace(/·.*$/, '· ' + (Math.round(nd * 10) / 10).toString().replace('.', ',') + ' s'); }
      } else if (drag.m === 'mus'){
        audio.at = Math.max(0, Math.round((drag.a0 + (e.clientX - drag.x0) / PL.pps) * 10) / 10); drag.moved = true;
        const m = inner.querySelector('.tl-mus'); if (m) m.style.left = (audio.at * PL.pps) + 'px';
      }
    });
    const end = () => { if (!drag) return; const d = drag; drag = null; if (d.moved){ scheduleCommit(); scheduleSave(); updateVideoInfo(); } };
    inner.addEventListener('pointerup', end); inner.addEventListener('pointercancel', end);
    $('#tlReset').onclick = () => { tlCtx().list.forEach(s => { s.dur = 0; }); scheduleCommit(); scheduleSave(); updateVideoInfo(); toast('Todos os stories voltaram ao tempo padrão'); };
    addEventListener('resize', () => { if ($('#videoModal.open')) renderTimeline(); });
  }
  // um vídeo por carrossel, gravados um depois do outro; no fim sai um ZIP
  async function makeAllVideos(){
    syncProj(); if (!vidMime()) return;
    const list = projects.filter(p => p.slides.length), files = [], used = new Set();
    $('#vDone').hidden = true; $('#vidOut').hidden = true;
    for (let k = 0; k < list.length; k++){
      const p = list[k]; let base = slugOf(p.name), j = 2; const b0 = base; while (used.has(base)) base = `${b0}-${j++}`; used.add(base);
      const r = await makeVideo({ list:p.slides, proj:p, audio:audioOf(p), batch:true, prefix:`Carrossel ${k + 1} de ${list.length} (${p.name}) · ` });
      if (!r){ $('#vStatus').textContent = 'Gravação cancelada.'; return; }
      files.push(new File([r.blob], `${base}.${r.ext}`, { type:r.blob.type }));
    }
    const zip = await makeZip(files);
    vidFile = new File([zip], 'videos-carrosseis.zip', { type:'application/zip' });
    $('#vDone').hidden = false; $('#vShare').hidden = true; $('#vBar').style.width = '100%';
    $('#vStatus').textContent = `✅ Pronto! ${files.length} ${files.length > 1 ? 'vídeos' : 'vídeo'} em um ZIP · ${(zip.size / 1048576).toFixed(1)} MB`;
    download(zip, vidFile.name);
  }
  $('#vGo').onclick = () => vBatch ? makeAllVideos() : makeVideo();
  $('#vDown').onclick = () => vidFile && download(vidFile, vidFile.name);
  $('#vShare').onclick = async () => { try { await navigator.share({ files:[vidFile] }); } catch {} };

  // ================= salvar =================
  // qualidade ao salvar: PNG (sem perda: letras e cores nítidas) ou JPG (arquivo leve); tamanho 1× a 4×
  const STORE_OUT = 'texto-na-foto-saida';
  // padrão: 4× (o aparelho reduz sozinho se não aguentar). Escolhas salvas antes da v2 tinham 1× só por ser o padrão antigo.
  const outOpts = (() => {
    let o = {}; try { o = JSON.parse(localStorage.getItem(STORE_OUT) || '{}'); } catch {}
    if (o.v !== 2) o.scale = 4;
    return { type:'png', scale:4, ...o, v:2 };
  })();
  let lastOutDims = '';
  const outExt = () => outOpts.type === 'jpg' ? 'jpg' : 'png';
  const outName = i => `${format === 'story' ? 'story' : 'post'}-${pad(i + 1)}.${outExt()}`;
  // limite de pixels por imagem (celulares, principalmente iPhone, não conseguem desenhar imagens gigantes)
  const MAX_PX = coarse || /iP(hone|ad|od)/.test(navigator.userAgent) ? 16e6 : 40e6;
  let scaleCapped = false;
  function outScale(){
    let k = outOpts.scale || 1;
    while (k > 1 && W * k * H * k > MAX_PX) k--;
    if (k < (outOpts.scale || 1)) scaleCapped = true;
    return k;
  }
  function slideBlob(sl){
    return withDims(sl, () => {
      const k = outScale();
      const c = document.createElement('canvas'); c.width = W * k; c.height = H * k; lastOutDims = `${c.width}×${c.height}`;
      const cc = c.getContext('2d'); cc.imageSmoothingEnabled = true; cc.imageSmoothingQuality = 'high';
      cc.setTransform(k, 0, 0, k, 0, 0);
      drawScene(cc, sl, k, false);
      return new Promise(r => outOpts.type === 'jpg' ? c.toBlob(r, 'image/jpeg', 0.97) : c.toBlob(r, 'image/png'));
    });
  }
  function syncOutUI(){
    $$('[data-out-type]').forEach(b => b.classList.toggle('on', b.dataset.outType === outOpts.type));
    $$('[data-out-scale]').forEach(b => b.classList.toggle('on', +b.dataset.outScale === outOpts.scale));
    const [w, h] = format === 'original' ? [1080, 1920] : FORMATS[format];
    let k = outOpts.scale || 1; while (k > 1 && w * k * h * k > MAX_PX) k--;
    $('#outInfo').innerHTML = `Vai salvar em <b>${w*k}×${h*k}</b>${k < outOpts.scale ? ' (o máximo que este aparelho aguenta)' : ''}.`;
  }
  $$('[data-out-type]').forEach(b => b.onclick = () => { outOpts.type = b.dataset.outType; saveOut(); });
  $$('[data-out-scale]').forEach(b => b.onclick = () => { outOpts.scale = +b.dataset.outScale; saveOut(); });
  function saveOut(){ syncOutUI(); try { localStorage.setItem(STORE_OUT, JSON.stringify(outOpts)); } catch {} }
  syncOutUI();
  function crc32(buf){
    let t = crc32.t;
    if (!t){ t = crc32.t = new Uint32Array(256); for (let n = 0; n < 256; n++){ let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } }
    let c = 0xFFFFFFFF; for (let i = 0; i < buf.length; i++) c = t[(c ^ buf[i]) & 255] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  }
  async function makeZip(files){
    const parts = [], central = []; let offset = 0;
    for (const f of files){
      const data = new Uint8Array(await f.arrayBuffer()), name = new TextEncoder().encode(f.name), crc = crc32(data);
      const lh = new DataView(new ArrayBuffer(30));
      lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(12, 0x21, true);
      lh.setUint32(14, crc, true); lh.setUint32(18, data.length, true); lh.setUint32(22, data.length, true); lh.setUint16(26, name.length, true);
      parts.push(lh, name, data);
      const ch = new DataView(new ArrayBuffer(46));
      ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint16(14, 0x21, true);
      ch.setUint32(16, crc, true); ch.setUint32(20, data.length, true); ch.setUint32(24, data.length, true); ch.setUint16(28, name.length, true);
      ch.setUint32(42, offset, true);
      central.push(ch, name);
      offset += 30 + name.length + data.length;
    }
    const size = central.reduce((a, p) => a + p.byteLength, 0), end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true);
    end.setUint32(12, size, true); end.setUint32(16, offset, true);
    return new Blob([...parts, ...central, end], { type:'application/zip' });
  }
  function download(blob, name){
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 3000);
  }
  async function deliver(files, zipName){
    if (coarse && !files.some(f => f.name.includes('/')) && navigator.canShare?.({ files })){
      try { await navigator.share({ files }); return; } catch (err) { if (err.name === 'AbortError') return; }
    }
    if (files.length === 1){ download(files[0], files[0].name); toast(`Imagem salva: ${files[0].name} · ${lastOutDims} px`); }
    else { const z = zipName || (format === 'story' ? 'stories' : 'posts'); download(await makeZip(files), `${z}.zip`); toast(`${files.length} imagens salvas em ${z}.zip · ${lastOutDims} px cada`); }
  }
  $('#saveBtn').onclick = async () => {
    if (editing) closeEditor(); await document.fonts.ready;
    const b = await slideBlob(S());
    deliver([new File([b], outName(cur), { type:b.type })]);
  };
  let exFiles = [], exUrls = [], exOn = new Set();
  const freeEx = () => { exUrls.forEach(u => URL.revokeObjectURL(u)); exUrls = []; };
  const zipBase = () => format === 'story' ? 'stories' : 'posts';
  function exRefresh(){
    const n = exOn.size, mb = exFiles.filter((f, i) => exOn.has(i)).reduce((a, f) => a + f.size, 0) / 1048576;
    $('#exInfo').innerHTML = `<b>${n}</b> de ${exFiles.length} ${exFiles.length > 1 ? 'imagens marcadas' : 'imagem'} · ${lastOutDims} px · ${mb.toFixed(1)} MB. ${exFiles.length > 1 ? 'Toque numa miniatura para marcar ou desmarcar. O ZIP vem numerado, na ordem.' : ''}`;
    $('#exGo').textContent = n > 1 ? `⬇ Baixar ZIP (${n})` : '⬇ Baixar imagem'; $('#exGo').disabled = !n;
    $('#exNameLbl').hidden = n < 2;
    $$('#exGrid figure').forEach((fg, i) => fg.classList.toggle('off', !exOn.has(i)));
  }
  let exDef = 'stories';
  function showExport(files, defName){
    exFiles = files; exOn = new Set(files.keys()); freeEx(); exDef = defName;
    const grid = $('#exGrid'); grid.innerHTML = '';
    files.forEach((f, i) => {
      const u = URL.createObjectURL(f); exUrls.push(u);
      const fg = document.createElement('figure'), im = new Image(), cp = document.createElement('figcaption'), ck = document.createElement('span');
      im.src = u; im.alt = f.name; cp.textContent = f.name; ck.className = 'ck'; ck.textContent = '✓';
      fg.onclick = () => { exOn.has(i) ? exOn.delete(i) : exOn.add(i); exRefresh(); };
      fg.append(im, ck, cp); grid.appendChild(fg);
    });
    $('#exName').value = defName;
    exRefresh(); openModal('#exportModal');
  }
  $('#saveAllBtn').onclick = async () => {
    if (editing) closeEditor(); await document.fonts.ready;
    toast('Gerando as imagens…');
    const files = [];
    for (let i = 0; i < slides.length; i++){ const b = await slideBlob(slides[i]); files.push(new File([b], outName(i), { type:b.type })); }
    syncProj(); showExport(files, projects.length > 1 ? slugOf(projects[active].name) : zipBase());
  };
  $('#exGo').onclick = () => {
    const f = exFiles.filter((_, i) => exOn.has(i)); if (!f.length) return;
    const nm = $('#exName').value.trim().replace(/\.zip$/i, '').replace(/[\\/:*?"<>|]+/g, '-') || exDef;
    closeModals(); deliver(f, nm);
  };
  $('#exportModal').addEventListener('click', e => { if (e.target === e.currentTarget || e.target.hasAttribute('data-close')) setTimeout(freeEx, 0); });
  $('#newBtn').onclick = () => {
    if (!confirm('Limpar este carrossel e começar do zero? Os stories atuais serão apagados (dá para desfazer com Ctrl+Z).')) return;
    if (editing) closeEditor();
    slides = [newSlide()]; cur = 0; selected = null; exitPick(); buildStrip(); fit();
  };

  // ================= guardar textos no navegador =================
  // fotos ficam no IndexedDB (os blobs), e o localStorage guarda só a referência de cada foto
  const IDB = (() => {
    let dbp;
    const open = () => dbp ||= new Promise((res, rej) => { const r = indexedDB.open('texto-na-foto', 1); r.onupgradeneeded = () => r.result.createObjectStore('imgs'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    const tx = (mode, fn) => open().then(db => new Promise((res, rej) => { const t = db.transaction('imgs', mode), out = fn(t.objectStore('imgs')); t.oncomplete = () => res(out?.result); t.onerror = t.onabort = () => rej(t.error); }));
    return { put:(k, v) => tx('readwrite', st => st.put(v, k)), get:k => tx('readonly', st => st.get(k)), keys:() => tx('readonly', st => st.getAllKeys()), del:k => tx('readwrite', st => st.delete(k)) };
  })();
  const pidOf = im => im._pid ||= 'i' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  const storedPids = new Set();
  const blobOf = im => im.file instanceof Blob ? Promise.resolve(im.file) : im instanceof HTMLCanvasElement ? new Promise(r => im.toBlob(r, 'image/jpeg', .95)) : fetch(im.src).then(r => r.blob());
  async function persistImgs(list){
    const ok = new Set();
    for (const im of list){
      const id = pidOf(im);
      if (!storedPids.has(id)){ try { await IDB.put(id, await blobOf(im)); storedPids.add(id); } catch { continue; } }
      ok.add(id);
    }
    return ok;
  }
  // ----- vários carrosséis: projects[active] é espelhado por slides/format/cur (o editor trabalha sempre no ativo) -----
  let projects = [], active = 0;
  const projName = n => `Carrossel ${n}`;
  const newProject = (name, fmt = 'story', sls = null) => ({ name, format:fmt, cur:0, logo:null, slides: sls || [newSlide()] });
  function syncProj(){ const p = projects[active]; if (p){ p.slides = slides; p.format = format; p.cur = cur; p.logo = logo; } }
  const slideOut = (s, ref) => ({ bg:s.bg, note:s.note, card:!!s.card, cardImg:!!s.cardImg, sign:!!s.sign, look:s.look, np:s.np, fade:s.fade, items:s.items, dur: s.dur > 0 ? s.dur : undefined,
    vid: s.vid && ref(s.vid) ? { id:ref(s.vid), name:s.vid.name, dur:s.vid.dur, start:s.vid.start, end:s.vid.end, vol:s.vid.vol, clip:!!s.vid.clip } : undefined,
    img:ref(s.img), ph:s.ph, blurBg:s.blurBg, panels: s.panels?.map(q => ({ img:ref(q.img), x:q.x, y:q.y, s:q.s })) });
  function slideIn(s){
    const sl = Object.assign(newSlide(s.bg || '#000000'), { note:s.note || '', card:!!s.card, cardImg:!!s.cardImg, sign:!!s.sign, look:s.look, np:s.np, fade:s.fade, panels: s.look === 'trio' ? emptyPanels(s.np || 3) : undefined, items:(s.items || []).map(it => ({ ...baseItem(), ...it })) });
    if (s.ph) sl.ph = { ...defPh(), ...s.ph };
    if (s.dur > 0) sl.dur = s.dur;
    if (typeof s.blurBg === 'boolean') sl.blurBg = s.blurBg;
    if (sl.panels && s.panels) sl.panels.forEach((q, i) => { const o = s.panels[i]; if (o){ q.x = o.x || 0; q.y = o.y || 0; q.s = o.s || 1; } });
    return sl;
  }
  let saveT, saveSeq = 0, imgsLoading = false;   // enquanto as fotos antigas voltam, não regrava (senão apagaria o que ainda não carregou)
  function scheduleSave(){
    clearTimeout(saveT);
    saveT = setTimeout(async () => {
      if (imgsLoading){ scheduleSave(); return; }
      syncProj();
      const seq = ++saveSeq, imgs = new Set();
      projects.forEach(pr => { if (pr.logo?.img) imgs.add(pr.logo.img); pr.slides.forEach(sl => { if (sl.img) imgs.add(sl.img); if (sl.vid) imgs.add(sl.vid); (sl.panels || []).forEach(q => q.img && imgs.add(q.img)); }); });
      let ok = new Set(); try { ok = await persistImgs([...imgs]); } catch {}
      if (seq !== saveSeq) return;   // veio uma alteração mais nova enquanto salvava
      const ref = im => im && ok.has(im._pid) ? im._pid : null;
      try { localStorage.setItem(STORE, JSON.stringify({ v:3, active, lastStyle,
        projects: projects.map(pr => ({ name:pr.name, format:pr.format, cur:pr.cur, logo: pr.logo?.img && ref(pr.logo.img) ? { img:ref(pr.logo.img), x:pr.logo.x, y:pr.logo.y, size:pr.logo.size, opacity:pr.logo.opacity } : null, slides: pr.slides.map(sl => slideOut(sl, ref)) })) })); } catch {}
      // limpa do IndexedDB as fotos que não estão mais em nenhum carrossel
      IDB.keys().then(ks => ks.filter(k => !ok.has(k)).forEach(k => { storedPids.delete(k); IDB.del(k).catch(() => {}); })).catch(() => {});
    }, 500);
  }
  let savedData = null;
  function restore(){
    try {
      const d = JSON.parse(localStorage.getItem(STORE) || 'null');
      // formato antigo (um carrossel só) vira o carrossel 1
      const raw = (d?.projects?.length ? d.projects : d?.slides?.length ? [{ name:projName(1), format:d.format, cur:d.cur, slides:d.slides }] : []).filter(pr => pr.slides?.length);
      if (!raw.length) return false;
      projects = raw.map((pr, i) => ({ name: pr.name || projName(i + 1), format: (FORMATS[pr.format] || pr.format === 'original') ? pr.format : 'story', cur: pr.cur || 0, logo: pr.logo?.img ? { img:null, x:pr.logo.x ?? .86, y:pr.logo.y ?? .93, size:pr.logo.size ?? .16, opacity:pr.logo.opacity ?? 1 } : null, slides: pr.slides.map(slideIn) }));
      active = clamp(d.active || 0, 0, projects.length - 1);
      const a = projects[active]; slides = a.slides; format = a.format; logo = a.logo; cur = clamp(a.cur, 0, slides.length - 1);
      if (d.lastStyle) lastStyle = { ...lastStyle, ...d.lastStyle };
      savedData = raw;
      return projects.some(pr => pr.slides.some(sl => sl.items.length)) || raw.some(pr => pr.logo?.img) || raw.some(pr => pr.slides.some(sl => sl.img || sl.panels?.some(q => q.img)));
    } catch { return false; }
  }
  // recoloca as fotos guardadas (assíncrono: o editor já abre com os textos)
  async function restoreImages(){
    const d = savedData; if (!d) return 0;
    imgsLoading = true; const orig = projects.map(pr => pr.slides.slice());
    let n = 0;
    const load = async id => { try { const b = await IDB.get(id); if (!b) return null; const im = await readImage(b); im._pid = id; storedPids.add(id); n++; return im; } catch { return null; } };
    try {
      for (let pi = 0; pi < orig.length; pi++){ const lg = d[pi]?.logo?.img; if (lg && projects[pi]?.logo){ const im = await load(lg); if (im) projects[pi].logo.img = im; } }
      for (let pi = 0; pi < orig.length; pi++) for (let i = 0; i < orig[pi].length; i++){
        const o = d[pi]?.slides[i], sl = orig[pi][i]; if (!o) continue;
        if (o.img){ const im = await load(o.img); if (im) sl.img = im; }
        if (o.vid && sl.img){ try { const b = await IDB.get(o.vid.id); if (b){ sl.vid = { file:b, url:URL.createObjectURL(b), name:o.vid.name || 'video', dur:o.vid.dur, start:o.vid.start || 0, end:o.vid.end || 0, vol:o.vid.vol ?? 1, clip:!!o.vid.clip, _pid:o.vid.id }; storedPids.add(o.vid.id); } } catch {} }
        if (sl.panels && o.panels) for (let k = 0; k < sl.panels.length; k++) if (o.panels[k]?.img){ const im = await load(o.panels[k].img); if (im) sl.panels[k].img = im; }
      }
    } finally { imgsLoading = false; }
    if (n){ hist.length = 0; hIdx = -1; buildStrip(); fit(); commit(); updateUndoUI(); }
    return n;
  }

  // ================= logo do carrossel =================
  const logoHit = p => { const R = logoRect(); return !!R && p.x >= R.x && p.x <= R.x + R.w && p.y >= R.y && p.y <= R.y + R.h; };
  function syncLogoUI(){
    const has = !!logo?.img;
    $('#logoCtl').hidden = !has; $('#logoDel').disabled = !has; $('#logoLoad').textContent = has ? '🏷 Trocar logo' : '🏷 Carregar logo';
    if (has){ if (document.activeElement !== $('#logoSize')) $('#logoSize').value = Math.round(logo.size * 100); if (document.activeElement !== $('#logoOp')) $('#logoOp').value = Math.round((logo.opacity ?? 1) * 100); $('#logoSizeV').textContent = Math.round(logo.size * 100) + '%'; $('#logoOpV').textContent = Math.round((logo.opacity ?? 1) * 100) + '%'; }
  }
  async function setLogoFile(f){
    let im; try { im = await readImage(f); } catch { toast('Não consegui abrir essa imagem (se for HEIC, converta para PNG ou JPG)'); return; }
    logo = { img:im, x: logo?.x ?? .86, y: logo?.y ?? .93, size: logo?.size ?? .16, opacity: logo?.opacity ?? 1 };
    syncLogoUI(); buildStrip(); render(); toast('Logo aplicada em todos os cards deste carrossel · arraste na tela para posicionar', 3800);
  }
  $('#logoLoad').onclick = () => $('#logoFile').click();
  $('#logoFile').onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (f) setLogoFile(f); };
  $('#logoDel').onclick = () => { checkpoint(); logo = null; syncLogoUI(); buildStrip(); render(); toastAct('Logo retirada', 'Desfazer', undo); };
  $('#logoSize').oninput = e => { if (logo){ logo.size = +e.target.value / 100; syncLogoUI(); buildStripSoon(); render(); } };
  $('#logoOp').oninput = e => { if (logo){ logo.opacity = +e.target.value / 100; syncLogoUI(); buildStripSoon(); render(); } };
  let stripSoonT; function buildStripSoon(){ clearTimeout(stripSoonT); stripSoonT = setTimeout(buildStrip, 200); }
  // posição rápida: cantos e meio, sempre com uma margem de 4% da largura
  $$('[data-logopos]').forEach(b => b.onclick = () => {
    if (!logo?.img) return;
    const [v, h] = b.dataset.logopos.split(''), w = logo.size * W, hh = w * ih(logo.img) / iw(logo.img), m = W * .04;
    logo.x = (h === 'l' ? m + w/2 : h === 'r' ? W - m - w/2 : W/2) / W;
    logo.y = (v === 't' ? m + hh/2 : H - m - hh/2) / H;
    buildStrip(); render();
  });

  // ================= painel de carrosséis =================
  const slugOf = n => (n || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'carrossel';
  const boardOn = () => document.body.classList.contains('board-on');
  function updateProjLabel(){ $('#boardBtn').innerHTML = '▦ <span class="sbl">Carrosséis</span>' + (projects.length > 1 ? ` <small>${active + 1}/${projects.length}</small>` : ''); }
  function loadProject(p){
    if (editing) closeEditor();
    slides = p.slides; format = p.format; logo = p.logo || null; cur = clamp(p.cur || 0, 0, slides.length - 1);
    selected = null; multi.clear(); exitPick(); hist.length = 0; hIdx = -1;
    $('#format').value = format; syncLogoUI(); buildStrip(); fit(); commit(); updateUndoUI(); updateProjLabel();
  }
  function activate(i){ syncProj(); if (i === active || !projects[i]) return; active = i; loadProject(projects[i]); }
  const cloneSlide = sl => Object.assign(newSlide(sl.bg), { img:sl.img, vid:sl.vid ? { ...sl.vid } : null, dur:sl.dur || 0, note:sl.note, blurBg:sl.blurBg, ph:{ ...sl.ph }, card:sl.card, cardImg:sl.cardImg, sign:sl.sign, look:sl.look, np:sl.np, fade:sl.fade, panels:copyPanels(sl.panels), items:JSON.parse(JSON.stringify(sl.items)) });
  function drawThumbIn(p, i, cv, th){
    const sl = p.slides[i], sf = format, sg = logo; format = p.format; logo = p.logo;
    try {
      const [w, h] = dimsOf(sl), dpr = window.devicePixelRatio || 1, tw = Math.round(th * w / h);
      cv.style.width = tw + 'px'; cv.style.height = th + 'px'; cv.width = Math.round(tw * dpr); cv.height = Math.round(th * dpr);
      const c = cv.getContext('2d');
      withDims(sl, () => { c.setTransform(cv.width / W, 0, 0, cv.height / H, 0, 0); drawScene(c, sl, cv.width / W, false); });
    } finally { format = sf; logo = sg; }
  }
  const rowsEl = $('#bdRows');
  let boardT; function renderBoardSoon(){ if (!boardOn()) return; clearTimeout(boardT); boardT = setTimeout(renderBoard, 30); }
  function renderBoard(){
    if (!boardOn()) return;
    syncProj();
    const lefts = [...rowsEl.querySelectorAll('.bd-strip')].map(e => e.scrollLeft), top = rowsEl.scrollTop;
    rowsEl.innerHTML = '';
    const fmtOpts = $('#format').innerHTML;
    projects.forEach((p, pi) => {
      const row = document.createElement('section'); row.className = 'bd-row' + (pi === active ? ' on' : ''); row.dataset.pi = pi;
      row.innerHTML = `<div class="bd-head">
        <input class="bd-name" maxlength="40" aria-label="Nome do carrossel" spellcheck="false">
        <select class="btn sm bd-fmt" title="Formato deste carrossel">${fmtOpts}</select>
        <span class="bd-count"></span><span class="sp"></span>
        <button class="btn sm" data-a="prompt" title="Colar o roteiro (prompt) deste carrossel">📝 Colar prompt</button>
        <button class="btn sm" data-a="style" title="Aplicar um estilo em todos os cards deste carrossel">🎨 Estilo</button>
        <button class="btn sm" data-a="logo" title="Carregar a logo deste carrossel (aparece em todos os cards)">🏷 Logo</button>
        <button class="btn sm" data-a="photos" title="Escolher várias fotos: elas preenchem os cards em ordem">🖼 Fotos</button>
        <button class="btn sm" data-a="clrtxt" title="Apagar os textos de todos os cards">🧹 Apagar textos</button>
        <button class="btn sm" data-a="clrimg" title="Tirar as fotos de todos os cards">✕ Tirar fotos</button>
        <button class="btn sm" data-a="video" title="Gravar o vídeo só deste carrossel">🎬 Vídeo</button>
        <button class="btn sm primary" data-a="save" title="Baixar só este carrossel">⬇ Baixar</button>
        <button class="btn sm" data-a="dup" title="Duplicar este carrossel">⧉</button>
        <button class="btn sm danger" data-a="del" title="Excluir este carrossel">🗑</button></div>
        <div class="bd-strip"></div>`;
      row.querySelector('.bd-name').value = p.name; row.querySelector('.bd-fmt').value = p.format;
      row.querySelector('.bd-count').textContent = `${p.slides.length} ${p.slides.length === 1 ? 'card' : 'cards'}`;
      const strip = row.querySelector('.bd-strip');
      p.slides.forEach((sl, si) => {
        const b = document.createElement('button'); b.className = 'bd-card' + (pi === active && si === cur ? ' cur' : '') + (sl.note && !sl.img ? ' needs' : ''); b.dataset.si = si;
        b.title = `Card ${si + 1} — clique para editar` + (sl.note ? `\n💡 ${sl.note}` : '');
        const cv = document.createElement('canvas'), n = document.createElement('span'); n.textContent = si + 1; b.append(cv, n); strip.appendChild(b);
        drawThumbIn(p, si, cv, 120);
        b.draggable = true;
        b.addEventListener('dragstart', e => { e.dataTransfer.setData('text/plain', `bd:${pi}:${si}`); e.dataTransfer.effectAllowed = 'move'; b.classList.add('dragging'); });
        b.addEventListener('dragend', () => rowsEl.querySelectorAll('.dragging,.dragover').forEach(t => t.classList.remove('dragging', 'dragover')));
      });
      const add = document.createElement('button'); add.className = 'bd-add'; add.dataset.a = 'addcard'; add.textContent = '+'; add.title = 'Novo card neste carrossel'; strip.appendChild(add);
      // soltar um card sobre outro (ou no "+") reordena; entre carrosséis também move
      strip.addEventListener('dragover', e => { if (!e.dataTransfer.types.includes('text/plain')) return; e.preventDefault(); e.dataTransfer.dropEffect = 'move';
        rowsEl.querySelectorAll('.dragover').forEach(t => t.classList.remove('dragover')); const t = e.target.closest('.bd-card,.bd-add'); if (t) t.classList.add('dragover'); });
      strip.addEventListener('dragleave', e => { if (!strip.contains(e.relatedTarget)) strip.querySelectorAll('.dragover').forEach(t => t.classList.remove('dragover')); });
      strip.addEventListener('drop', e => {
        const m = /^bd:(\d+):(\d+)$/.exec(e.dataTransfer.getData('text/plain')); if (!m) return;
        e.preventDefault(); const t = e.target.closest('.bd-card,.bd-add'); if (!t) return;
        moveCardTo(+m[1], +m[2], pi, t.classList.contains('bd-add') ? p.slides.length : +t.dataset.si);
      });
      rowsEl.appendChild(row);
      if (lefts[pi]) strip.scrollLeft = lefts[pi];
    });
    rowsEl.scrollTop = top; scheduleSave();
  }
  function moveCardTo(fp, fi, tp, ti){
    syncProj();
    const src = projects[fp], dst = projects[tp]; if (!src || !dst || !src.slides[fi]) return;
    if (fp === tp && ti === fi) return;
    if (fp === tp){ /* termina na posição do card onde soltou, como na faixa de baixo */ }
    else if (src.slides.length < 2){ toast('Um carrossel precisa ficar com pelo menos 1 card.'); return; }
    checkpoint();
    const [sl] = src.slides.splice(fi, 1); dst.slides.splice(Math.min(ti, dst.slides.length), 0, sl);
    if (fp === active) cur = clamp(cur, 0, slides.length - 1);
    if (tp === active) cur = dst.slides.indexOf(sl);
    src.cur = clamp(src.cur, 0, src.slides.length - 1);
    syncProj(); buildStrip(); renderBoard();
  }
  function openBoard(){ if (editing) closeEditor(); exitPick(); selected = null; syncProj(); document.body.classList.add('board-on'); renderBoard(); }
  function closeBoard(){ document.body.classList.remove('board-on'); fit(); }
  $('#boardBtn').onclick = () => boardOn() ? closeBoard() : openBoard();
  $('#bdClose').onclick = closeBoard;
  $('#bdNew').onclick = () => {
    syncProj(); let n = projects.length + 1; while (projects.some(p => p.name === projName(n))) n++;
    projects.push(newProject(projName(n), format)); activate(projects.length - 1); renderBoard();
    rowsEl.scrollTop = rowsEl.scrollHeight;
  };
  rowsEl.addEventListener('input', e => {
    if (!e.target.classList.contains('bd-name')) return;
    const p = projects[+e.target.closest('.bd-row').dataset.pi]; if (p){ p.name = e.target.value; scheduleSave(); }
  });
  rowsEl.addEventListener('change', e => {
    if (!e.target.classList.contains('bd-fmt')) return;
    const pi = +e.target.closest('.bd-row').dataset.pi, v = e.target.value;
    activate(pi); $('#format').value = v; $('#format').dispatchEvent(new Event('change'));
  });
  rowsEl.addEventListener('click', e => {
    const row = e.target.closest('.bd-row'); if (!row) return;
    const pi = +row.dataset.pi, card = e.target.closest('.bd-card'), act = e.target.closest('[data-a]')?.dataset.a;
    if (card){ activate(pi); go(+card.dataset.si); closeBoard(); return; }
    if (!act) return;
    const p = projects[pi];
    if (act === 'prompt'){ activate(pi); openScript(); }
    else if (act === 'style'){ activate(pi); openStyles(); }
    else if (act === 'logo'){ activate(pi); $('#logoFile').click(); }
    else if (act === 'photos'){ activate(pi); cur = 0; $('#photosBtn').click(); }
    else if (act === 'addcard'){ activate(pi); cur = slides.length - 1; addSlide(); }
    else if (act === 'clrtxt'){ activate(pi); checkpoint(); slides.forEach(sl => sl.items = []); selected = null; buildStrip(); render(); toastAct(`Textos apagados em "${p.name}"`, 'Desfazer', undo); }
    else if (act === 'clrimg'){ activate(pi); checkpoint(); slides.forEach(sl => { sl.img = null; sl.blur = null; sl.vid = null; sl.panels?.forEach(q => q.img = null); }); buildStrip(); render(); toastAct(`Fotos tiradas de "${p.name}"`, 'Desfazer', undo); }
    else if (act === 'video'){ activate(pi); openVideo(); }
    else if (act === 'save'){ activate(pi); $('#saveAllBtn').click(); }
    else if (act === 'dup'){
      syncProj(); const copy = { name:`${p.name} (cópia)`, format:p.format, cur:0, logo: p.logo ? { ...p.logo } : null, slides:p.slides.map(cloneSlide) };
      projects.splice(pi + 1, 0, copy); if (pi < active) active++; renderBoard(); toast('Carrossel duplicado');
    }
    else if (act === 'del'){
      if (!confirm(`Excluir o carrossel "${p.name}" com ${p.slides.length} ${p.slides.length === 1 ? 'card' : 'cards'}? Isso não dá para desfazer.`)) return;
      syncProj(); const was = pi === active;
      projects.splice(pi, 1); if (!projects.length) projects.push(newProject(projName(1)));
      if (pi < active) active--;
      if (was){ active = Math.min(pi, projects.length - 1); loadProject(projects[active]); }
      updateProjLabel(); renderBoard();
    }
  });
  $('#bdVideoAll').onclick = () => openVideo(true);
  $('#bdExportAll').onclick = async () => {
    syncProj(); if (editing) closeEditor(); await document.fonts.ready;
    toast('Gerando as imagens de todos os carrosséis…', 60000);
    const files = [], used = new Set();
    for (const p of projects){
      let base = slugOf(p.name), k = 2; const b0 = base; while (used.has(base)) base = `${b0}-${k++}`; used.add(base);
      for (let i = 0; i < p.slides.length; i++){
        let pr, nm; const sf = format, sg = logo; format = p.format; logo = p.logo;   // o desenho é síncrono: formato e logo do carrossel só valem durante ele
        try { pr = slideBlob(p.slides[i]); nm = outName(i); } finally { format = sf; logo = sg; }
        const blob = await pr; files.push(new File([blob], `${base}/${nm}`, { type:blob.type }));
      }
    }
    $('#toast').classList.remove('show'); showExport(files, 'carrosseis');
  };

  // ================= início =================
  const restored = restore();
  if (!projects.length){ projects = [newProject(projName(1), format, slides)]; active = 0; }
  audio = audioOf(projects[active]);
  updateProjLabel(); syncLogoUI();
  $('#format').value = format;
  $('#tapHint').textContent = coarse ? 'Toque para escrever' : 'Clique para escrever';
  addEventListener('resize', fit);
  addEventListener('orientationchange', () => setTimeout(fit, 250));
  // app instalável (PWA): funciona offline depois da primeira visita; só em https ou localhost
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost'))
    addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  buildStrip(); fit(); commit(); updateUndoUI();
  if (restored) restoreImages().then(n => toast(n ? 'Seu projeto foi recuperado, com as fotos.' : 'Seus textos foram recuperados. As fotos precisam ser carregadas de novo.', 3500));
  Promise.all([...Object.values(FONTS).flatMap(f => [0, boldW(f)].map(w => document.fonts.load(fontStr(f, 40, w)).catch(() => {}))),
               document.fonts.load(`700 40px ${POST_FONT}`).catch(() => {})])
    .then(() => { buildStrip(); render(); if (editing) layoutTA(); });
})();
