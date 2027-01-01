// Motor de Pixel Art 128x128 com sombreamento, brilho, contorno e detalhes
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

function elipseCheia(buf, cx, cy, rx, ry, cor) {
  for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) {
    for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
      const dx = (x - cx) / rx;
      const dy = (y - cy) / ry;
      if (dx * dx + dy * dy <= 1) px(buf, x, y, cor);
    }
  }
}

function elipseContorno(buf, cx, cy, rx, ry, cor, espessura = 2) {
  for (let y = Math.floor(cy - ry - espessura); y <= Math.ceil(cy + ry + espessura); y++) {
    for (let x = Math.floor(cx - rx - espessura); x <= Math.ceil(cx + rx + espessura); x++) {
      const dx = (x - cx) / rx;
      const dy = (y - cy) / ry;
      const d = dx * dx + dy * dy;
      const dInner = (x - cx) / Math.max(1, rx - espessura);
      const dInnerY = (y - cy) / Math.max(1, ry - espessura);
      if (d <= 1.04 && (dInner * dInner + dInnerY * dInnerY) >= 0.78) {
        px(buf, x, y, cor);
      }
    }
  }
}

function linhaGrossa(buf, x0, y0, x1, y1, cor, espessura = 2) {
  const passos = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2;
  for (let i = 0; i <= passos; i++) {
    const t = passos === 0 ? 0 : i / passos;
    const x = x0 + (x1 - x0) * t;
    const y = y0 + (y1 - y0) * t;
    elipseCheia(buf, x, y, espessura, espessura, cor);
  }
}

function escurecer(hex, fator = 0.72) {
  const n = parseInt(hex.replace("#", ""), 16);
  const r = Math.max(0, Math.min(255, Math.round(((n >> 16) & 255) * fator)));
  const g = Math.max(0, Math.min(255, Math.round(((n >> 8) & 255) * fator)));
  const b = Math.max(0, Math.min(255, Math.round((n & 255) * fator)));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

function clarear(hex, fator = 1.25) {
  const n = parseInt(hex.replace("#", ""), 16);
  const r = Math.max(0, Math.min(255, Math.round(((n >> 16) & 255) * fator)));
  const g = Math.max(0, Math.min(255, Math.round(((n >> 8) & 255) * fator)));
  const b = Math.max(0, Math.min(255, Math.round((n & 255) * fator)));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

const RECEITAS_HEROIS = {
  kaguya: {
    cabelo: "#c77dff", olhos: "#4c1d95", roupa: "#5b4b8a", detalhe: "#e0aaff",
    arma: "cajado", magia: "#56cfe1", chapeu: true, tiara: false
  },
  lyra: {
    cabelo: "#ffd166", olhos: "#1d3557", roupa: "#3b5998", detalhe: "#f1faee",
    arma: "espada", magia: "#ffd166", chapeu: false, tiara: true
  },
  sylvia: {
    cabelo: "#d4a373", olhos: "#1b4332", roupa: "#2d6a4f", detalhe: "#fefae0",
    arma: "arco", magia: "#74c69d", chapeu: false, tiara: false
  },
  freya: {
    cabelo: "#f4f1de", olhos: "#b5179e", roupa: "#9b2226", detalhe: "#ffd166",
    arma: "espada", magia: "#ff6b6b", chapeu: false, tiara: true
  },
  noemi: {
    cabelo: "#90e0ef", olhos: "#023e8a", roupa: "#e6f4f1", detalhe: "#ffd166",
    arma: "cajado", magia: "#ffd166", chapeu: false, tiara: true
  },
  zara: {
    cabelo: "#e76f51", olhos: "#6a040f", roupa: "#6a040f", detalhe: "#ffba08",
    arma: "cajado", magia: "#ff9f1c", chapeu: true, tiara: false
  }
};

function gerarBufferHeroi(id) {
  const cfg = RECEITAS_HEROIS[id] || RECEITAS_HEROIS.kaguya;
  const buf = criarBuffer128();
  const contorno = "#1b1224";
  const pele = "#ffe0c4";
  const peleSombra = escurecer(pele, 0.85);
  const cabeloSombra = escurecer(cfg.cabelo, 0.72);
  const cabeloLuz = clarear(cfg.cabelo, 1.18);
  const roupaSombra = escurecer(cfg.roupa, 0.72);
  const roupaLuz = clarear(cfg.roupa, 1.18);

  // Sombra no chão
  elipseCheia(buf, 64, 118, 34, 7, "rgba(10, 6, 16, 0.55)");

  // Cabelo longo atrás
  elipseCheia(buf, 64, 68, 30, 36, contorno);
  elipseCheia(buf, 64, 68, 27, 33, cabeloSombra);
  elipseCheia(buf, 64, 64, 24, 28, cfg.cabelo);

  // Arma à direita
  if (cfg.arma === "cajado") {
    linhaGrossa(buf, 98, 26, 92, 114, contorno, 4);
    linhaGrossa(buf, 98, 26, 92, 114, "#7f4f24", 2.5);
    elipseCheia(buf, 99, 23, 9, 9, contorno);
    elipseCheia(buf, 99, 23, 6.5, 6.5, cfg.magia);
    elipseCheia(buf, 97, 21, 2.5, 2.5, "#ffffff");
  } else if (cfg.arma === "arco") {
    elipseContorno(buf, 94, 68, 12, 32, contorno, 4);
    elipseContorno(buf, 94, 68, 12, 32, "#8d5b4c", 2.2);
    linhaGrossa(buf, 95, 38, 95, 98, "#f8f9fa", 0.8);
  } else {
    linhaGrossa(buf, 96, 28, 92, 86, contorno, 4);
    linhaGrossa(buf, 96, 28, 92, 86, "#dce3ea", 2.2);
    linhaGrossa(buf, 85, 84, 100, 86, contorno, 3.5);
    linhaGrossa(buf, 85, 84, 100, 86, "#ffd166", 2);
  }

  // Corpo / Vestido / Armadura
  elipseCheia(buf, 64, 96, 23, 20, contorno);
  elipseCheia(buf, 64, 96, 20, 17, roupaSombra);
  elipseCheia(buf, 62, 94, 17, 14, cfg.roupa);
  elipseCheia(buf, 58, 90, 6, 5, roupaLuz);

  // Faixa / Detalhe central
  for (let y = 80; y <= 110; y++) {
    const largura = Math.max(2, 10 - Math.floor((y - 80) * 0.22));
    for (let x = 64 - largura; x <= 64 + largura; x++) {
      px(buf, x, y, cfg.detalhe);
    }
  }
  elipseCheia(buf, 64, 86, 4, 4, "#ffd166");

  // Braços e mãos
  elipseCheia(buf, 42, 92, 7, 11, contorno);
  elipseCheia(buf, 42, 92, 4.5, 8.5, cfg.roupa);
  elipseCheia(buf, 42, 102, 5, 5, contorno);
  elipseCheia(buf, 42, 102, 3.2, 3.2, pele);

  elipseCheia(buf, 86, 90, 7, 10, contorno);
  elipseCheia(buf, 86, 90, 4.5, 7.5, cfg.roupa);
  elipseCheia(buf, 88, 98, 5, 5, contorno);
  elipseCheia(buf, 88, 98, 3.2, 3.2, pele);

  // Pernas / Botas
  elipseCheia(buf, 54, 112, 6, 6, contorno);
  elipseCheia(buf, 54, 112, 4, 4, escurecer(cfg.detalhe, 0.8));
  elipseCheia(buf, 74, 112, 6, 6, contorno);
  elipseCheia(buf, 74, 112, 4, 4, escurecer(cfg.detalhe, 0.8));

  // Cabeça chibi
  elipseCheia(buf, 64, 54, 24, 22, contorno);
  elipseCheia(buf, 64, 54, 21.5, 19.5, pele);
  elipseCheia(buf, 66, 66, 17, 6, peleSombra);

  // Olhos expressivos com brilho
  [-9, 9].forEach(dx => {
    const ox = 64 + dx;
    const oy = 56;
    elipseCheia(buf, ox, oy, 4.2, 5.5, contorno);
    elipseCheia(buf, ox, oy, 3.2, 4.5, cfg.olhos);
    elipseCheia(buf, ox, oy + 1.5, 2.2, 2.2, clarear(cfg.olhos, 1.3));
    elipseCheia(buf, ox - 1.2, oy - 1.8, 1.6, 1.6, "#ffffff");
    elipseCheia(buf, ox + 1.2, oy + 1.2, 0.9, 0.9, "#ffffff");
  });

  // Bochechas e sorriso
  elipseCheia(buf, 50, 62, 3.5, 1.8, "#ff8fa3");
  elipseCheia(buf, 78, 62, 3.5, 1.8, "#ff8fa3");
  linhaGrossa(buf, 61, 66, 64, 68, "#9e4747", 1.1);
  linhaGrossa(buf, 64, 68, 67, 66, "#9e4747", 1.1);

  // Franja em mechas
  elipseCheia(buf, 64, 38, 23, 10, contorno);
  elipseCheia(buf, 64, 38, 20.5, 8, cfg.cabelo);
  [-14, -5, 4, 13].forEach(dx => {
    linhaGrossa(buf, 64 + dx, 38, 64 + dx * 1.1, 47, contorno, 2.6);
    linhaGrossa(buf, 64 + dx, 38, 64 + dx * 1.1, 46, cfg.cabelo, 1.6);
  });
  elipseCheia(buf, 58, 35, 7, 2, cabeloLuz);

  // Chapéu de bruxa/maga ou tiara
  if (cfg.chapeu) {
    elipseCheia(buf, 64, 36, 36, 9, contorno);
    elipseCheia(buf, 64, 36, 33, 6.5, cfg.detalhe);
    elipseCheia(buf, 64, 35, 31, 5, roupaSombra);
    for (let y = 10; y <= 35; y++) {
      const w = Math.max(3, Math.round((y - 10) * 0.72));
      for (let x = 64 - w; x <= 64 + w; x++) {
        if (Math.abs(x - 64) >= w - 2) px(buf, x, y, contorno);
        else px(buf, x, y, x < 64 ? roupaLuz : cfg.roupa);
      }
    }
    elipseCheia(buf, 64, 10, 4, 4, "#ffd166");
  }

  if (cfg.tiara) {
    linhaGrossa(buf, 46, 36, 64, 27, contorno, 3.5);
    linhaGrossa(buf, 64, 27, 82, 36, contorno, 3.5);
    linhaGrossa(buf, 46, 36, 64, 27, "#ffd166", 2);
    linhaGrossa(buf, 64, 27, 82, 36, "#ffd166", 2);
    elipseCheia(buf, 64, 27, 3.5, 3.5, cfg.magia);
  }

  return buf;
}

function gerarBufferInimigo(tipo) {
  const buf = criarBuffer128();
  const contorno = "#140d1c";
  elipseCheia(buf, 64, 118, 38, 8, "rgba(10, 6, 16, 0.55)");

  if (tipo === "slime") {
    elipseCheia(buf, 64, 84, 36, 30, contorno);
    elipseCheia(buf, 64, 84, 33, 27, "#2ec4b6");
    elipseCheia(buf, 64, 78, 29, 22, "#4cc9f0");
    elipseCheia(buf, 48, 66, 9, 5, "#caf0f8");
    elipseCheia(buf, 42, 74, 4, 3, "#ffffff");
    elipseCheia(buf, 52, 88, 4.5, 5.5, contorno);
    elipseCheia(buf, 76, 88, 4.5, 5.5, contorno);
    elipseCheia(buf, 51, 86.5, 1.5, 1.5, "#ffffff");
    elipseCheia(buf, 75, 86.5, 1.5, 1.5, "#ffffff");
    linhaGrossa(buf, 59, 97, 64, 100, contorno, 1.5);
    linhaGrossa(buf, 64, 100, 69, 97, contorno, 1.5);
  } else if (tipo === "louva") {
    elipseCheia(buf, 64, 96, 14, 20, contorno);
    elipseCheia(buf, 64, 96, 11, 17, "#40916c");
    linhaGrossa(buf, 54, 76, 30, 56, contorno, 4.5);
    linhaGrossa(buf, 54, 76, 30, 56, "#74c69d", 2.5);
    linhaGrossa(buf, 30, 56, 22, 82, contorno, 4);
    linhaGrossa(buf, 30, 56, 22, 82, "#52b788", 2.2);
    linhaGrossa(buf, 74, 76, 98, 56, contorno, 4.5);
    linhaGrossa(buf, 74, 76, 98, 56, "#74c69d", 2.5);
    linhaGrossa(buf, 98, 56, 106, 82, contorno, 4);
    linhaGrossa(buf, 98, 56, 106, 82, "#52b788", 2.2);
    elipseCheia(buf, 64, 52, 18, 15, contorno);
    elipseCheia(buf, 64, 52, 15, 12, "#52b788");
    elipseCheia(buf, 54, 50, 5, 5, "#ffb703");
    elipseCheia(buf, 74, 50, 5, 5, "#ffb703");
    elipseCheia(buf, 54, 50, 2, 2, contorno);
    elipseCheia(buf, 74, 50, 2, 2, contorno);
  } else {
    // Dragão Carmesim
    elipseCheia(buf, 34, 58, 18, 26, contorno);
    elipseCheia(buf, 34, 58, 14, 22, "#9b2226");
    elipseCheia(buf, 94, 58, 18, 26, contorno);
    elipseCheia(buf, 94, 58, 14, 22, "#9b2226");
    elipseCheia(buf, 64, 86, 24, 28, contorno);
    elipseCheia(buf, 64, 86, 21, 25, "#ae2012");
    elipseCheia(buf, 64, 90, 13, 18, "#ee9b00");
    elipseCheia(buf, 64, 50, 20, 17, contorno);
    elipseCheia(buf, 64, 50, 17, 14, "#bb3e03");
    elipseCheia(buf, 48, 32, 5, 9, "#ffd166");
    elipseCheia(buf, 80, 32, 5, 9, "#ffd166");
    elipseCheia(buf, 56, 48, 4, 4, "#fff100");
    elipseCheia(buf, 72, 48, 4, 4, "#fff100");
  }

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