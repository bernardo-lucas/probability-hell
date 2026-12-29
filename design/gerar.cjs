// Gera design/propostas.html. Uso: node design/gerar.cjs
const fs = require('fs');
const temas = [
  { id: 'papel', nome: 'D · Papel', logo: 'transparente', fundo: '#EDEAE3', tinta: '#1F1C19', destaque: '#1F1C19', sobre: '#FBF9F4', cartao: '#FBF9F4', sombra: '#1F1C19', barra: '#A8A29A' },
  { id: 'noite', nome: 'E · Grafite', logo: 'transparente', fundo: '#1E1D1C', tinta: '#F1EDE4', destaque: '#F1EDE4', sobre: '#1E1D1C', cartao: '#2B2A28', sombra: '#000000', barra: '#77736C' },
];
// Três baralhos fictícios, só para testar a interface com cores diferentes.
const baralhos = [['#D7263D', '♥', 'A'], ['#1B6CA8', '♠', 'K'], ['#2F8F5B', '♣', '7'], ['#E8A013', '♦', 'Q'], ['#7A3FA0', '★', 'J']];
const cartas = '<div class="mao">' + baralhos.map(([c, n, v]) => `<div class="carta" style="--c:${c}"><b>${v}</b><span>${n}</span></div>`).join('') + '</div>';
const moeda = `<svg viewBox="0 0 104 108" width="120" aria-label="Moeda"><circle cx="52" cy="54" r="48" fill="var(--cartao)" stroke="var(--tinta)" stroke-width="6"/><circle cx="52" cy="54" r="37" fill="none" stroke="var(--tinta)" stroke-width="2" stroke-dasharray="4 4"/><text x="52" y="63" text-anchor="middle" font-size="26" font-weight="700" fill="var(--tinta)">CARA</text></svg>`;
const barra = (rotulo, v) => `<div class="linha"><b>${rotulo}</b><div class="trilho"><i style="width:${v}%"></i><u></u></div><span>${v}%</span></div>`;
const tela = (t) => `
<section class="tela" style="--fundo:${t.fundo};--tinta:${t.tinta};--destaque:${t.destaque};--cartao:${t.cartao};--sobre:${t.sobre};--sombra:${t.sombra};--barra:${t.barra}">
  <h2>${t.nome}</h2>
  <img class="logo" src="logos/probability_hell_${t.logo}.svg" alt="Probability Hell">
  <p class="lema">Jogue muitas vezes e veja a sorte virar matemática.</p>
  <nav><button class="btn ativo">Moeda</button><button class="btn">Dado</button></nav>
  <div class="bloco palco">${moeda}<strong>Deu cara!</strong>
    <div class="jogar"><button class="btn forte">1×</button><button class="btn forte">10×</button><button class="btn forte">100×</button></div>
  </div>
  <div class="bloco"><h3>Cartas de baralhos diferentes</h3>${cartas}</div>
  <div class="bloco"><h3>Observado x esperado</h3>${barra('Cara', 54)}${barra('Coroa', 46)}</div>
  <footer>Semente <b>CLAUDEAI</b> · <a href="#">trocar</a></footer>
</section>`;
fs.writeFileSync(__dirname + '/neutras.html', `<!doctype html>
<html lang="pt-BR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Propostas de design</title>
<script type="module">import '@fontsource/fredoka/400.css'; import '@fontsource/fredoka/600.css'; import '@fontsource/fredoka/700.css';</script>
<style>
* { box-sizing: border-box; }
body { margin: 0; background: #16141a; font-family: Fredoka, system-ui, sans-serif; display: flex; flex-wrap: wrap; gap: 20px; justify-content: center; padding: 20px; }
.tela { width: 340px; background: var(--fundo); color: var(--tinta); border-radius: 28px; padding: 18px; }
h2 { font-size: 13px; margin: 0 0 12px; font-weight: 600; }
.logo { width: 100%; display: block; }
.lema { text-align: center; margin: 8px 0 18px; }
label { font-size: 13px; font-weight: 600; }
.semente, nav, .jogar { display: flex; gap: 10px; }
input, .btn { font: inherit; font-weight: 600; color: var(--tinta); background: var(--cartao); border: 3px solid var(--tinta); border-radius: 999px; min-height: 46px; padding: 0 18px; }
input { flex: 1; min-width: 0; letter-spacing: 2px; }
.btn { box-shadow: 3px 4px 0 var(--tinta); cursor: pointer; }
.btn:active { transform: translate(3px, 4px); box-shadow: none; }
.btn.ativo, .btn.forte { background: var(--destaque); color: var(--sobre); }
.btn, .bloco { box-shadow: 4px 5px 0 var(--sombra); }
.mao { display: flex; justify-content: space-between; }
.carta { width: 50px; height: 74px; border-radius: 10px; border: 3px solid #1F1C19; background: #fff; color: var(--c); box-shadow: 3px 4px 0 var(--sombra); display: flex; flex-direction: column; align-items: center; justify-content: center; font-size: 20px; }
.carta span { font-size: 24px; line-height: 1; }
nav { margin: 16px 0; } nav .btn, .jogar .btn { flex: 1; }
.bloco { background: var(--cartao); border: 3px solid var(--tinta); border-radius: 26px; box-shadow: 5px 6px 0 var(--tinta); padding: 16px; margin-bottom: 18px; }
.palco { display: flex; flex-direction: column; align-items: center; gap: 12px; }
.palco strong { font-size: 24px; } .jogar { width: 100%; }
h3 { margin: 0 0 12px; font-size: 16px; }
.linha { display: grid; grid-template-columns: 52px 1fr 40px; align-items: center; gap: 8px; margin-top: 8px; font-size: 14px; }
.trilho { position: relative; height: 20px; border: 2px solid var(--tinta); border-radius: 999px; background: var(--cartao); }
.trilho i { position: absolute; inset: 0 auto 0 0; background: var(--barra); border-right: 2px solid var(--tinta); border-radius: 999px; }
.trilho u { position: absolute; left: 50%; top: -5px; bottom: -5px; width: 3px; background: var(--tinta); }
.btn, .bloco, .carta, .btn:active { box-shadow: none; transform: none; }
.btn:active { filter: brightness(.85); }
.btn, .bloco, .carta { border-width: 2px; }
.logo { width: 72%; margin: 0 auto; }
footer { text-align: center; font-size: 12px; opacity: .65; padding-top: 2px; }
footer b { letter-spacing: 1px; font-weight: 600; } footer a { color: inherit; }
</style></head><body>${temas.map(tela).join('')}</body></html>
`);
