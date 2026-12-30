# The Drunkard's Stroll

Site interativo, em forma de história, sobre coisas que parecem improváveis. React, TypeScript e Vite, sem backend.

## Rodar

Precisa de Node 22.18 ou mais novo.

```
npm install
npm run dev
```

Outros comandos: `npm test`, `npm run build` e `npm run medir -- 90` (mede o acaso com edições reais).

## Como o acaso funciona

Cada jogada mistura três ingredientes em um gerador próprio (pseudoaleatório):
a semente (1 a 8 letras ou números), o toque da pessoa e bits tirados das edições ao vivo
da Wikimedia. Serve para aprender probabilidade, não para sorteios que valham dinheiro.

## Onde está cada coisa

- `src/nucleo/`: sorteio e estatística, com testes
- `src/historia/`: a narrativa (narrador sem rosto)
- `src/objetos/`: moeda e dado, um módulo por objeto
- `src/skins/`: imagens
- `design/`: estudos visuais

## Ideias para continuar

- Cenas animadas com PixiJS, começando pelo campo de futebol (23 pessoas); o texto e os botões seguem em React
- Átomos da Terra x ordens de um baralho
- Falácia do apostador, o falsário de sequências, Monty Hall
- "Seu outro eu" em um universo infinito (com as condições explicadas)
- Referência de narrativa: The Evolution of Trust, de Nicky Case
