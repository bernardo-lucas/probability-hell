/** Para trocar o visual: copie a pasta `padrao`, edite os SVGs e mude os caminhos abaixo. */
import dado1 from './padrao/dado/1.svg';
import dado2 from './padrao/dado/2.svg';
import dado3 from './padrao/dado/3.svg';
import dado4 from './padrao/dado/4.svg';
import dado5 from './padrao/dado/5.svg';
import dado6 from './padrao/dado/6.svg';
import cara from './padrao/moeda/cara.svg';
import coroa from './padrao/moeda/coroa.svg';

import logo from './padrao/logo.svg';

export const skin = {
  logo,
  moeda: { cara, coroa },
  dado: [dado1, dado2, dado3, dado4, dado5, dado6],
};
