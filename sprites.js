// Motor de Pixel Art 128x128 - Estilo Heroico / Anime com Contorno Automático
const SPRITE_SIZE = 128;

function criarBuffer128() {
  return Array.from({ length: SPRITE_SIZE }, () => Array(SPRITE_SIZE).fill(null));
}

function px(buf, x, y, cor) {
  const ix = Math.round(x);
  const iy = Math.round(y);
  if (ix >= 0 && ix < SPRITE_SIZE && iy >= 0 && iy < SPRITE_SIZE && cor) {
    buf[iy][ix] = cor;
  }
}

function elipse(buf, cx, cy, rx, ry, cor) {
  for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) {
    for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
      const dx = (x - cx) / rx;
      const dy = (y - cy) / ry;
      if (dx * dx + dy * dy <= 1) px(buf, x, y, cor);
    }
  }
}

function poligono(buf, pontos, cor) {
  let minY = SPRITE_SIZE, maxY = 0;
  for (const [, y] of pontos) {
    if (y < minY) minY = Math.floor(y);
    if (y > maxY) maxY = Math.ceil(y);
  }
  minY = Math.max(0, minY);
  maxY = Math.min(SPRITE_SIZE - 1, maxY);

  for (let y = minY; y <= maxY; y++) {
    const xs = [];
    for (let i = 0; i < pontos.length; i++) {
      const [x1, y1] = pontos[i];
      const [x2, y2] = pontos[(i + 1) % pontos.length];
      if ((y1 <= y && y2 > y) || (y2 <= y && y1 > y)) {
        const x = x1 + ((y - y1) * (x2 - x1)) / (y2 - y1);
        xs.push(x);
      }
    }
    xs.sort((a, b) => a - b);
    for (let i = 0; i < xs.length; i += 2) {
      if (xs[i + 1] === undefined) break;
      const xIni = Math.max(0, Math.floor(xs[i]));
      const xFim = Math.min(SPRITE_SIZE - 1, Math.ceil(xs[i + 1]));
      for (let x = xIni; x <= xFim; x++) px(buf, x, y, cor);
    }
  }
}

function linha(buf, x0, y0, x1, y1, cor, esp = 1.5) {
  const passos = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2;
  for (let i = 0; i <= passos; i++) {
    const t = passos === 0 ? 0 : i / passos;
    elipse(buf, x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, esp, esp, cor);
  }
}

// Contorno nítido de 1px em toda a silhueta (estilo pixel art profissional)
function aplicarContorno(buf, corContorno = "#1a1118") {
  const copia = buf.map(row => row.slice());
  const dirs = [[1,0],[-1,0],[0,1],[0,-1]];
  for (let y = 1; y < SPRITE_SIZE - 1; y++) {
    for (let x = 1; x < SPRITE_SIZE - 1; x++) {
      if (copia[y][x] === null) {
        for (const [dx, dy] of dirs) {
          if (copia[y + dy][x + dx] !== null) {
            buf[y][x] = corContorno;
            break;
          }
        }
      }
    }
  }
}

function escurecer(hex, fator = 0.72) {
  const n = parseInt(hex.replace("#", ""), 16);
  const r = Math.max(0, Math.min(255, Math.round(((n >> 16) & 255) * fator)));
  const g = Math.max(0, Math.min(255, Math.round(((n >> 8) & 255) * fator)));
  const b = Math.max(0, Math.min(255, Math.round((n & 255) * fator)));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

function clarear(hex, fator = 1.24) {
  const n = parseInt(hex.replace("#", ""), 16);
  const r = Math.max(0, Math.min(255, Math.round(((n >> 16) & 255) * fator)));
  const g = Math.max(0, Math.min(255, Math.round(((n >> 8) & 255) * fator)));
  const b = Math.max(0, Math.min(255, Math.round((n & 255) * fator)));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

const RECEITAS_HEROIS = {
  kaguya: {
    cabelo: "#b777ff", olhos: "#ff4d6d", roupa: "#3a325c", detalhe: "#64dfdf",
    bota: "#241d3b", arma: "cajado", magia: "#56cfe1", chapeu: true, tiara: false
  },
  lyra: {
    cabelo: "#f4c95d", olhos: "#3a86ff", roupa: "#2b4570", detalhe: "#e0e6ed",
    bota: "#415a77", arma: "espada", magia: "#ffd166", chapeu: false, tiara: true
  },
  sylvia: {
    cabelo: "#b07d62", olhos: "#52b788", roupa: "#2d6a4f", detalhe: "#e9d8a6",
    bota: "#582f0e", arma: "arco", magia: "#95d5b2", chapeu: false, tiara: false
  },
  freya: {
    cabelo: "#ede0d4", olhos: "#e63946", roupa: "#780000", detalhe: "#ffb703",
    bota: "#370617", arma: "espada", magia: "#ff6b6b", chapeu: false, tiara: true
  },
  noemi: {
    cabelo: "#90e0ef", olhos: "#0077b6", roupa: "#e8f1f2", detalhe: "#ffd166",
    bota: "#457b9d", arma: "cajado", magia: "#ffd166", chapeu: false, tiara: true
  },
  zara: {
    cabelo: "#e76f51", olhos: "#ffba08", roupa: "#4a0e1b", detalhe: "#f4a261",
    bota: "#240008", arma: "cajado", magia: "#ff9f1c", chapeu: true, tiara: false
  }
};

function gerarBufferHeroi(id) {
  const cfg = RECEITAS_HEROIS[id] || RECEITAS_HEROIS.kaguya;
  const buf = criarBuffer128();
  const pele = "#f5caa7";
  const peleSombra = "#d99b72";
  const cabeloSombra = escurecer(cfg.cabelo, 0.65);
  const cabeloLuz = clarear(cfg.cabelo, 1.25);
  const roupaSombra = escurecer(cfg.roupa, 0.68);
  const roupaLuz = clarear(cfg.roupa, 1.22);
  const botaLuz = clarear(cfg.bota, 1.3);

  // Sombra no chão (adicionada depois do contorno para não ficar com borda dura)
  // Cabelo traseiro esvoaçante para a esquerda (pose dinâmica)
  poligono(buf, [[52,28],[38,34],[20,46],[12,62],[24,58],[18,74],[34,64],[44,52]], cabeloSombra);
  poligono(buf, [[54,28],[40,36],[24,48],[34,46],[46,44]], cfg.cabelo);

  // Braço esquerdo (atrás)
  linha(buf, 54, 48, 38, 66, roupaSombra, 4);
  elipse(buf, 36, 68, 4.5, 4.5, peleSombra);

  // Pernas longas em postura firme (estilo heroico 128x128)
  // Perna esquerda (atrás)
  poligono(buf, [[50,74],[60,74],[52,102],[42,102]], peleSombra);
  // Bota esquerda
  poligono(buf, [[43,96],[53,96],[49,120],[36,120],[36,114]], cfg.bota);
  poligono(buf, [[43,95],[54,95],[54,99],[42,99]], cfg.detalhe);

  // Perna direita (frente)
  poligono(buf, [[61,74],[73,74],[79,102],[67,102]], pele);
  poligono(buf, [[69,74],[73,74],[79,102],[74,102]], peleSombra);
  // Bota direita
  poligono(buf, [[67,96],[79,96],[84,114],[84,120],[68,120]], cfg.bota);
  poligono(buf, [[70,98],[74,98],[75,116],[71,116]], botaLuz);
  poligono(buf, [[66,95],[80,95],[80,99],[66,99]], cfg.detalhe);

  // Saia / Túnica curta em camadas
  poligono(buf, [[47,65],[75,65],[82,82],[41,82]], roupaSombra);
  poligono(buf, [[50,65],[72,65],[76,79],[46,79]], cfg.roupa);
  // Cinto e pingente
  poligono(buf, [[48,62],[74,62],[74,66],[48,66]], cfg.detalhe);
  elipse(buf, 62, 64, 3, 3, "#ffd166");
  // Fita caindo
  poligono(buf, [[60,66],[64,66],[65,86],[59,86]], cfg.detalhe);

  // Tronco (cintura fina, ombros definidos)
  poligono(buf, [[50,43],[72,43],[70,63],[52,63]], cfg.roupa);
  poligono(buf, [[50,43],[58,43],[56,63],[52,63]], roupaSombra);
  poligono(buf, [[58,44],[68,44],[65,55],[58,55]], roupaLuz);
  // Decote / Gola com detalhe
  poligono(buf, [[56,43],[66,43],[61,51]], pele);
  linha(buf, 55, 44, 61, 52, cfg.detalhe, 1.3);
  linha(buf, 67, 44, 61, 52, cfg.detalhe, 1.3);

  // Arma grande e estilizada (lado direito)
  if (cfg.arma === "cajado") {
    linha(buf, 96, 18, 86, 118, "#4a2c18", 2.6);
    linha(buf, 96, 18, 86, 118, "#7f4f24", 1.2);
    // Suporte metálico do orbe
    poligono(buf, [[88,24],[96,8],[106,22],[97,32]], "#ffd166");
    elipse(buf, 97, 21, 7, 7, cfg.magia);
    elipse(buf, 95, 19, 2.5, 2.5, "#ffffff");
  } else if (cfg.arma === "arco") {
    linha(buf, 90, 26, 102, 62, "#6f4518", 2.5);
    linha(buf, 102, 62, 88, 100, "#6f4518", 2.5);
    linha(buf, 90, 26, 88, 100, "#f8f9fa", 0.8);
    // Flecha mágica pronta
    linha(buf, 70, 62, 108, 62, cfg.magia, 1.2);
  } else {
    // Espada grande heroica
    poligono(buf, [[84,66],[96,12],[102,16],[90,68]], "#d8e2ec");
    poligono(buf, [[84,66],[96,12],[93,14],[86,66]], "#ffffff");
    poligono(buf, [[78,66],[96,62],[98,68],[80,72]], "#ffd166");
    linha(buf, 86, 68, 82, 80, "#4a2c18", 2.2);
  }

  // Braço direito (frente, segurando a arma)
  linha(buf, 70, 46, 82, 60, cfg.roupa, 3.8);
  elipse(buf, 84, 62, 4.5, 4.5, pele);

  // Pescoço e Cabeça (proporção anime)
  poligono(buf, [[58,38],[64,38],[64,45],[58,45]], peleSombra);
  elipse(buf, 62, 31, 9.5, 10.5, pele);
  elipse(buf, 57, 34, 4, 6, peleSombra);

  // Olhos anime expressivos
  elipse(buf, 59, 31, 1.6, 2.2, "#1a1118");
  px(buf, 58, 30, "#fff");
  elipse(buf, 66, 31, 1.8, 2.4, cfg.olhos);
  px(buf, 65, 30, "#fff");
  // Boca discreta
  px(buf, 62, 37, "#a65c5c"); px(buf, 63, 37, "#a65c5c");

  // Cabelo da frente / franja em mechas
  poligono(buf, [[51,28],[58,18],[69,19],[73,28],[67,26],[62,30],[56,27]], cfg.cabelo);
  poligono(buf, [[54,22],[62,19],[66,22],[58,24]], cabeloLuz);
  // Mechas laterais
  poligono(buf, [[50,26],[54,26],[50,44],[46,42]], cfg.cabelo);
  poligono(buf, [[70,26],[74,26],[76,42],[72,40]], cabeloSombra);

  // Chapéu ou tiara
  if (cfg.chapeu) {
    elipse(buf, 62, 22, 20, 4.5, cfg.detalhe);
    elipse(buf, 62, 21, 18, 3.5, roupaSombra);
    poligono(buf, [[49,21],[64,3],[76,21]], cfg.roupa);
    poligono(buf, [[51,21],[64,3],[62,21]], roupaLuz);
  }
  if (cfg.tiara) {
    linha(buf, 53, 21, 62, 16, "#ffd166", 1.8);
    linha(buf, 62, 16, 71, 21, "#ffd166", 1.8);
    elipse(buf, 62, 16, 2.2, 2.2, cfg.magia);
  }

  aplicarContorno(buf, "#18101a");

  // Sombra suave no chão
  elipse(buf, 62, 121, 28, 4.5, "rgba(12, 8, 18, 0.5)");
  return buf;
}

function gerarBufferInimigo(tipo) {
  const buf = criarBuffer128();

  if (tipo === "slime") {
    // Slime Celeste estilizado com brilho cristalino
    poligono(buf, [[30,104],[28,74],[44,54],[64,48],[84,54],[100,74],[98,104],[64,114]], "#2ec4b6");
    poligono(buf, [[36,96],[34,74],[48,58],[64,52],[78,58],[88,76],[86,98]], "#4cc9f0");
    elipse(buf, 50, 68, 8, 4.5, "#caf0f8");
    px(buf, 43, 76, "#fff"); px(buf, 44, 76, "#fff");
    elipse(buf, 52, 86, 3.5, 5, "#14213d");
    elipse(buf, 76, 86, 3.5, 5, "#14213d");
    px(buf, 51, 84, "#fff"); px(buf, 75, 84, "#fff");
    linha(buf, 59, 95, 64, 98, "#14213d", 1.4);
    linha(buf, 64, 98, 69, 95, "#14213d", 1.4);
  } else if (tipo === "louva") {
    // Guerreiro Louva-a-Deus Sombrio
    poligono(buf, [[54,116],[62,72],[72,72],[80,116]], "#2d6a4f");
    poligono(buf, [[58,74],[68,74],[72,110],[62,110]], "#40916c");
    // Lâminas frontais grandes
    linha(buf, 56, 70, 32, 54, "#52b788", 4.5);
    poligono(buf, [[32,54],[16,74],[24,86],[40,62]], "#95d5b2");
    linha(buf, 72, 70, 96, 54, "#52b788", 4.5);
    poligono(buf, [[96,54],[112,74],[104,86],[88,62]], "#95d5b2");
    // Cabeça
    poligono(buf, [[50,48],[64,34],[78,48],[70,62],[58,62]], "#40916c");
    elipse(buf, 57, 48, 3.5, 3.5, "#ffb703");
    elipse(buf, 71, 48, 3.5, 3.5, "#ffb703");
  } else {
    // Chefe: Colosso / Dragão Carmesim com machado/núcleo brilhante
    // Armadura / Corpo robusto
    poligono(buf, [[36,118],[44,74],[68,68],[80,118]], "#7a5c3a");
    poligono(buf, [[40,74],[64,44],[80,68],[72,82],[46,82]], "#b08956");
    // Cabeça e elmo escuro com olhos vermelhos
    elipse(buf, 56, 38, 13, 12, "#1c2d30");
    px(buf, 52, 40, "#ff2a2a"); px(buf, 53, 40, "#ff2a2a");
    px(buf, 59, 40, "#ff2a2a"); px(buf, 60, 40, "#ff2a2a");
    // Grande martelo/machado rúnico à direita
    linha(buf, 28, 66, 92, 62, "#4a2c18", 3);
    poligono(buf, [[78,42],[98,18],[114,44],[118,98],[80,104]], "#c79e65");
    poligono(buf, [[78,52],[98,42],[118,54],[98,74]], "#162129");
    elipse(buf, 98, 58, 7, 7, "#64dfdf");
    elipse(buf, 98, 58, 3.5, 3.5, "#ffffff");
  }

  aplicarContorno(buf, "#160f1a");
  elipse(buf, 64, 120, 34, 5, "rgba(12, 8, 18, 0.5)");
  return buf;
}

const CACHE_SPRITES = {};

function desenharNoCanvas(canvas, chave, ehInimigo = false) {
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (!CACHE_SPRITES[chave]) {
    CACHE_SPRITES[chave] = ehInimigo
      ? gerarBufferInimigo(chave)
      : gerarBufferHeroi(chave);
  }

  const buf = CACHE_SPRITES[chave];
  for (let y = 0; y < SPRITE_SIZE; y++) {
    for (let x = 0; x < SPRITE_SIZE; x++) {
      const cor = buf[y][x];
      if (cor) {
        ctx.fillStyle = cor;
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }
}