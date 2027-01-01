// ============================================================================
// DADO DO DESTINO - MOTOR DE PIXEL ART 128x128 (SPRITES.JS)
// Versão expandida (~870 linhas): rostos expressivos, roupas em camadas,
// armas detalhadas, inimigos trabalhados, dithering e contorno de 1px
// ============================================================================

const SPRITE_SIZE = 128;

function criarGrid128() {
  const grid = new Array(SPRITE_SIZE);
  for (let y = 0; y < SPRITE_SIZE; y++) {
    grid[y] = new Array(SPRITE_SIZE).fill(null);
  }
  return grid;
}

function px(g, x, y, cor) {
  const ix = Math.round(x);
  const iy = Math.round(y);
  if (ix >= 0 && ix < SPRITE_SIZE && iy >= 0 && iy < SPRITE_SIZE && cor) {
    g[iy][ix] = cor;
  }
}

function bloco(g, x0, y0, w, h, cor) {
  const xi = Math.round(x0);
  const yi = Math.round(y0);
  const xf = Math.round(x0 + w);
  const yf = Math.round(y0 + h);
  for (let y = yi; y < yf; y++) {
    for (let x = xi; x < xf; x++) {
      px(g, x, y, cor);
    }
  }
}

function bordaBloco(g, x0, y0, w, h, corBorda, esp = 1) {
  bloco(g, x0, y0, w, esp, corBorda);
  bloco(g, x0, y0 + h - esp, w, esp, corBorda);
  bloco(g, x0, y0, esp, h, corBorda);
  bloco(g, x0 + w - esp, y0, esp, h, corBorda);
}

function elipse(g, cx, cy, rx, ry, cor) {
  if (rx <= 0 || ry <= 0) return;
  const minY = Math.floor(cy - ry);
  const maxY = Math.ceil(cy + ry);
  const minX = Math.floor(cx - rx);
  const maxX = Math.ceil(cx + rx);
  for (let y = minY; y <= maxY; y++) {
    for (let x = minX; x <= maxX; x++) {
      const dx = (x - cx) / rx;
      const dy = (y - cy) / ry;
      if (dx * dx + dy * dy <= 1.0) {
        px(g, x, y, cor);
      }
    }
  }
}

function anelElipse(g, cx, cy, rx, ry, esp, cor) {
  if (rx <= 0 || ry <= 0) return;
  const minY = Math.floor(cy - ry - esp);
  const maxY = Math.ceil(cy + ry + esp);
  const minX = Math.floor(cx - rx - esp);
  const maxX = Math.ceil(cx + rx + esp);
  const rInX = Math.max(0.5, rx - esp);
  const rInY = Math.max(0.5, ry - esp);
  for (let y = minY; y <= maxY; y++) {
    for (let x = minX; x <= maxX; x++) {
      const dOut = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2;
      const dIn = ((x - cx) / rInX) ** 2 + ((y - cy) / rInY) ** 2;
      if (dOut <= 1.02 && dIn >= 0.82) {
        px(g, x, y, cor);
      }
    }
  }
}

function poligono(g, pontos, cor) {
  if (!pontos || pontos.length < 3) return;
  let minY = SPRITE_SIZE;
  let maxY = 0;
  for (const [, y] of pontos) {
    if (y < minY) minY = Math.floor(y);
    if (y > maxY) maxY = Math.ceil(y);
  }
  minY = Math.max(0, minY);
  maxY = Math.min(SPRITE_SIZE - 1, maxY);

  for (let y = minY; y <= maxY; y++) {
    const inter = [];
    for (let i = 0; i < pontos.length; i++) {
      const [x1, y1] = pontos[i];
      const [x2, y2] = pontos[(i + 1) % pontos.length];
      if ((y1 <= y && y2 > y) || (y2 <= y && y1 > y)) {
        inter.push(x1 + ((y - y1) * (x2 - x1)) / (y2 - y1));
      }
    }
    inter.sort((a, b) => a - b);
    for (let i = 0; i < inter.length; i += 2) {
      if (inter[i + 1] === undefined) break;
      const xIni = Math.max(0, Math.floor(inter[i]));
      const xFim = Math.min(SPRITE_SIZE - 1, Math.ceil(inter[i + 1]));
      for (let x = xIni; x <= xFim; x++) {
        px(g, x, y, cor);
      }
    }
  }
}

function linha(g, x0, y0, x1, y1, cor, raio = 1.0) {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const passos = Math.max(Math.abs(dx), Math.abs(dy)) * 2;
  if (passos === 0) {
    elipse(g, x0, y0, raio, raio, cor);
    return;
  }
  for (let i = 0; i <= passos; i++) {
    const t = i / passos;
    elipse(g, x0 + dx * t, y0 + dy * t, raio, raio, cor);
  }
}

function dither(g, x0, y0, w, h, corA, corB, grade = 2) {
  const xi = Math.round(x0);
  const yi = Math.round(y0);
  const xf = Math.round(x0 + w);
  const yf = Math.round(y0 + h);
  for (let y = yi; y < yf; y++) {
    for (let x = xi; x < xf; x++) {
      const par = grade === 2 ? ((x + y) % 2 === 0) : ((x % 2 === 0) && (y % 2 === 0));
      if (par) {
        px(g, x, y, corA);
      } else if (corB) {
        px(g, x, y, corB);
      }
    }
  }
}

function gradienteVertical(g, x0, y0, w, h, corTopo, corBase) {
  const xi = Math.round(x0);
  const yi = Math.round(y0);
  const xf = Math.round(x0 + w);
  const yf = Math.round(y0 + h);
  const total = Math.max(1, yf - yi);
  for (let y = yi; y < yf; y++) {
    const ratio = (y - yi) / total;
    for (let x = xi; x < xf; x++) {
      const usarBase = ((x + y) % 3 === 0) ? ratio > 0.35 : ratio > 0.65;
      px(g, x, y, usarBase ? corBase : corTopo);
    }
  }
}

function contornar(g, corContorno = "#140b18") {
  const copia = g.map(r => r.slice());
  const dirs = [
    [1, 0], [-1, 0], [0, 1], [0, -1]
  ];
  for (let y = 1; y < SPRITE_SIZE - 1; y++) {
    for (let x = 1; x < SPRITE_SIZE - 1; x++) {
      if (copia[y][x] === null) {
        for (const [dx, dy] of dirs) {
          if (copia[y + dy][x + dx] !== null) {
            g[y][x] = corContorno;
            break;
          }
        }
      }
    }
  }
}

function sombraChao(g, cx = 64, cy = 121, rx = 30) {
  for (let y = cy - 4; y <= cy + 4; y++) {
    for (let x = cx - rx; x <= cx + rx; x++) {
      const dx = (x - cx) / rx;
      const dy = (y - cy) / 4;
      if (dx * dx + dy * dy <= 1.0 && g[y] && !g[y][x]) {
        px(g, x, y, "rgba(10, 6, 16, 0.55)");
      }
    }
  }
}

// ============================================================================
// MÓDULO AVANÇADO DE CABEÇA, ROSTO E CABELO EM CAMADAS (128x128)
// ============================================================================

function desenharCabeloTraseiro(g, cx, cy, p) {
  // Camada mais profunda do cabelo
  elipse(g, cx - 3, cy + 18, 16.0, 23.5, p.cabEscuro);
  poligono(g, [
    [cx - 16, cy + 1],
    [cx - 33, cy + 25],
    [cx - 20, cy + 30],
    [cx - 8, cy + 35]
  ], p.cabEscuro);
  poligono(g, [
    [cx + 12, cy + 3],
    [cx + 25, cy + 28],
    [cx + 14, cy + 32],
    [cx + 5, cy + 34]
  ], p.cabEscuro);

  // Camada intermediária com mechas destacadas
  poligono(g, [
    [cx - 14, cy + 6],
    [cx - 28, cy + 36],
    [cx - 15, cy + 39],
    [cx - 4, cy + 42]
  ], p.cabSombra);
  poligono(g, [
    [cx - 7, cy + 12],
    [cx - 14, cy + 44],
    [cx - 2, cy + 44],
    [cx + 2, cy + 16]
  ], p.cab);

  // Fios finos de destaque nas pontas
  linha(g, cx - 22, cy + 28, cx - 29, cy + 38, p.cabSombra, 0.9);
  linha(g, cx - 12, cy + 34, cx - 16, cy + 45, p.cab, 0.9);
  linha(g, cx + 16, cy + 22, cx + 22, cy + 33, p.cabSombra, 0.9);
}

function desenharOlhoAnime(g, ex, ey, corIris, corBrilho, invertido = false) {
  const dir = invertido ? -1 : 1;
  // Base escura e esclera
  elipse(g, ex, ey, 2.7, 3.5, "#160d19");
  elipse(g, ex, ey + 0.3, 2.1, 2.8, "#f8f9fa");
  // Íris graduada
  elipse(g, ex + dir * 0.2, ey + 0.5, 1.8, 2.4, corIris);
  elipse(g, ex + dir * 0.2, ey + 1.4, 1.1, 1.2, corBrilho);
  // Pupila central
  elipse(g, ex + dir * 0.2, ey + 0.5, 0.8, 1.0, "#160d19");
  // Pontos de luz duplos
  bloco(g, ex - 1.5, ey - 1.6, 1.5, 1.8, "#ffffff");
  px(g, ex + 0.9, ey + 1.6, "#ffffff");
  // Cílio superior espesso
  linha(g, ex - 2.5, ey - 2.6, ex + 2.5, ey - 2.4, "#160d19", 0.85);
  px(g, ex + dir * 2.6, ey - 2.0, "#160d19");
}

function desenharFranjaDetalhada(g, cx, cy, p) {
  // Volume superior do cabelo
  elipse(g, cx, cy - 6.8, 12.6, 7.2, p.cab);
  dither(g, cx - 9.8, cy - 12.2, 19.6, 4.0, p.cabLuz, p.cab, 2);
  // Faixa de brilho característica de cabelo anime
  bloco(g, cx - 7, cy - 8.8, 14, 1.4, p.cabLuz);
  dither(g, cx - 6, cy - 7.4, 12, 1.2, p.cabLuz, p.cab, 2);

  // Mechas frontais recortadas em ponta
  poligono(g, [
    [cx - 11.8, cy - 4.5],
    [cx - 14.5, cy + 9.5],
    [cx - 9.5, cy + 4.0],
    [cx - 6.5, cy - 2.5]
  ], p.cab);
  poligono(g, [
    [cx - 6.8, cy - 5.2],
    [cx - 4.2, cy + 7.2],
    [cx - 1.5, cy - 4.0]
  ], p.cab);
  poligono(g, [
    [cx - 1.5, cy - 5.2],
    [cx + 1.8, cy + 6.2],
    [cx + 3.8, cy - 4.5]
  ], p.cab);
  poligono(g, [
    [cx + 3.8, cy - 4.5],
    [cx + 9.5, cy + 8.8],
    [cx + 12.0, cy - 3.5]
  ], p.cabSombra);

  // Sombra sutil projetada da franja na testa
  dither(g, cx - 7, cy - 2.5, 14, 2.0, p.peleSombra, null, 2);
}

function desenharRostoEFeicoes(g, cx, cy, p) {
  desenharCabeloTraseiro(g, cx, cy, p);

  // Pescoço com sombreamento sob o queixo
  bloco(g, cx - 3.6, cy + 9, 7.2, 7.5, p.peleSombra);
  bloco(g, cx - 2.6, cy + 9, 4.2, 6.5, p.pele);
  px(g, cx - 1.0, cy + 12, p.peleSombra);

  // Orelhas com detalhe interno
  elipse(g, cx - 10.2, cy + 2, 2.3, 3.6, p.peleSombra);
  px(g, cx - 10.2, cy + 2, p.peleEscuro);
  elipse(g, cx + 10.2, cy + 2, 2.3, 3.6, p.pele);
  px(g, cx + 10.2, cy + 2, p.peleSombra);

  // Base do rosto + sombreamento na parte inferior e lateral
  elipse(g, cx, cy, 10.6, 11.6, p.pele);
  dither(g, cx - 8.8, cy + 4.5, 17.6, 6.8, p.peleSombra, p.pele, 2);
  bloco(g, cx - 4.2, cy + 9.6, 8.4, 2.0, p.peleSombra);

  // Olhos esquerdo e direito
  desenharOlhoAnime(g, cx - 4.6, cy + 1.0, p.olho, p.olhoBrilho, true);
  desenharOlhoAnime(g, cx + 5.2, cy + 1.0, p.olho, p.olhoBrilho, false);

  // Sobrancelhas
  linha(g, cx - 7.8, cy - 3.6, cx - 2.3, cy - 4.7, p.cabSombra, 0.8);
  linha(g, cx + 2.9, cy - 4.7, cx + 8.4, cy - 3.6, p.cabSombra, 0.8);

  // Nariz discreto e bochechas coradas
  px(g, cx + 0.4, cy + 3.6, p.peleSombra);
  px(g, cx + 1.2, cy + 4.0, p.pele);
  dither(g, cx - 8.8, cy + 3.4, 3.8, 2.3, "#ff8fa3", null, 2);
  dither(g, cx + 5.2, cy + 3.4, 3.8, 2.3, "#ff8fa3", null, 2);

  // Boca delicada com brilho labial
  bloco(g, cx + 0.3, cy + 6.8, 2.6, 1.2, "#a85757");
  px(g, cx + 0.8, cy + 6.5, "#e08e8e");
  px(g, cx + 1.8, cy + 6.5, "#e08e8e");

  desenharFranjaDetalhada(g, cx, cy, p);
}

// ============================================================================
// 1. KAGUYA - MAGA ASTRAL (ROUPA EM CAMADAS, ORBE E CHAPÉU ORNADO)
// ============================================================================

function construirKaguya() {
  const g = criarGrid128();
  const p = {
    pele: "#f6ccb0",
    peleSombra: "#d4946e",
    peleEscuro: "#b57450",
    cab: "#b57edc",
    cabSombra: "#76389c",
    cabEscuro: "#4c1d6b",
    cabLuz: "#ebd8fa",
    olho: "#ff4d6d",
    olhoBrilho: "#ffb3c1",
    roupa: "#42336e",
    roupaSombra: "#251b42",
    roupaLuz: "#6954a6",
    detalhe: "#48cae4",
    ouro: "#ffd166",
    ouroEscuro: "#b8861b"
  };

  // Cajado astral com orbe brilhante e anel dourado
  linha(g, 97, 22, 86, 117, "#4a2c18", 2.3);
  linha(g, 97, 22, 86, 117, "#7f4f24", 1.1);
  anelElipse(g, 98, 17, 8.0, 8.0, 2.0, p.ouro);
  elipse(g, 98, 17, 6.2, 6.2, p.detalhe);
  elipse(g, 96, 15, 2.8, 2.8, "#caf0f8");
  bloco(g, 95, 14, 2.2, 2.2, "#ffffff");
  px(g, 101, 20, "#ffffff");

  // Manto e saia longa em múltiplas camadas
  poligono(g, [[49, 55], [77, 55], [90, 115], [47, 115]], p.roupaSombra);
  poligono(g, [[52, 55], [74, 55], [83, 113], [53, 113]], p.roupa);
  gradienteVertical(g, 53, 84, 30, 28, p.roupa, p.roupaSombra);
  poligono(g, [[57, 57], [71, 57], [74, 94], [56, 94]], p.roupaLuz);

  // Gola, faixa na cintura e bordado central
  poligono(g, [[54, 55], [72, 55], [63, 66]], p.detalhe);
  bloco(g, 51, 74, 24, 4.5, p.ouro);
  bordaBloco(g, 51, 74, 24, 4.5, p.ouroEscuro, 1);
  bloco(g, 61, 57, 4, 54, p.detalhe);
  bloco(g, 60, 73.5, 6.5, 6.5, p.ouro);
  px(g, 62, 75.5, "#ffffff");

  // Detalhes de constelação na barra da saia
  px(g, 56, 104, p.ouro);
  px(g, 72, 102, p.detalhe);
  px(g, 78, 108, p.ouro);

  // Mangas bufantes com punhos dourados
  linha(g, 54, 59, 41, 75, p.roupa, 3.5);
  elipse(g, 41, 74, 4.4, 4.4, p.ouro);
  elipse(g, 40, 78, 3.6, 3.6, p.peleSombra);

  linha(g, 74, 59, 89, 65, p.roupa, 3.5);
  elipse(g, 88, 64, 4.4, 4.4, p.ouro);
  elipse(g, 91, 66, 3.6, 3.6, p.pele);

  // Botas com cano e borda
  bloco(g, 52, 109, 9.5, 9, p.roupaSombra);
  bloco(g, 68, 109, 10.5, 9, p.roupaSombra);
  bloco(g, 52, 108, 9.5, 2.2, p.ouro);
  bloco(g, 68, 108, 10.5, 2.2, p.ouro);

  desenharRostoEFeicoes(g, 63, 42, p);

  // Chapéu largo de maga astral
  elipse(g, 63, 31, 26.0, 5.8, p.roupaSombra);
  elipse(g, 63, 30, 24.0, 4.4, p.roupaLuz);
  bloco(g, 44, 29, 38, 2.2, p.ouro);
  poligono(g, [[47, 29], [66, 6], [79, 29]], p.roupa);
  poligono(g, [[49, 29], [66, 6], [64, 29]], p.roupaLuz);
  elipse(g, 66, 6, 2.5, 2.5, p.ouro);

  contornar(g, "#140b18");
  sombraChao(g, 64, 121, 32);
  return g;
}

// ============================================================================
// 2. LYRA - PALADINA (ARMADURA METÁLICA, CAPA, CINTURÃO E LANÇA)
// ============================================================================

function construirLyra() {
  const g = criarGrid128();
  const p = {
    pele: "#f6c9a6",
    peleSombra: "#d4946e",
    peleEscuro: "#b57450",
    cab: "#f6c85f",
    cabSombra: "#b7791f",
    cabEscuro: "#7a4e10",
    cabLuz: "#fff3b0",
    olho: "#2b9348",
    olhoBrilho: "#b7e4c7",
    roupa: "#35588c",
    roupaSombra: "#1b2e4d",
    roupaLuz: "#638ec9",
    detalhe: "#48cae4",
    ouro: "#ffd166",
    ouroEscuro: "#b8861b"
  };

  // Lança longa com ponta metálica
  linha(g, 99, 10, 88, 118, "#5c3a21", 2.1);
  linha(g, 99, 10, 88, 118, "#8d5b34", 0.9);
  poligono(g, [[95, 14], [103, 3], [105, 18]], "#edf2f4");
  poligono(g, [[95, 14], [103, 3], [100, 16]], "#ffffff");
  bloco(g, 94, 15, 8, 3, p.ouro);

  // Capa celeste em camadas
  poligono(g, [[50, 56], [74, 56], [33, 106], [46, 106]], "#184e77");
  poligono(g, [[52, 56], [72, 56], [42, 102], [54, 102]], "#277da1");
  gradienteVertical(g, 36, 82, 26, 22, "#277da1", "#184e77");

  // Peitoral de armadura
  bloco(g, 52, 56, 22, 24, p.roupa);
  gradienteVertical(g, 52, 66, 22, 14, p.roupa, p.roupaSombra);
  bloco(g, 55, 58, 16, 10, p.roupaLuz);
  bloco(g, 61, 58, 4, 18, p.ouro);
  bloco(g, 51, 76, 24, 5, p.ouro);
  bordaBloco(g, 51, 76, 24, 5, p.ouroEscuro, 1);
  bloco(g, 60, 75, 6, 6, p.detalhe);
  px(g, 62, 77, "#ffffff");

  // Pernas e grevas metálicas com detalhes dourados
  bloco(g, 53, 81, 8, 18, p.pele);
  bloco(g, 67, 81, 8, 18, p.pele);
  bloco(g, 52, 98, 10, 20, p.roupa);
  bloco(g, 67, 98, 10, 20, p.roupaLuz);
  bloco(g, 52, 98, 10, 3, p.ouro);
  bloco(g, 67, 98, 10, 3, p.ouro);
  bloco(g, 69, 102, 2, 10, "#ffffff");

  // Ombreiras e braço direito
  elipse(g, 50, 58, 5.6, 4.6, p.ouro);
  elipse(g, 76, 58, 5.6, 4.6, p.ouro);
  linha(g, 76, 62, 91, 68, p.roupa, 3.1);
  elipse(g, 92, 69, 3.5, 3.5, p.pele);

  desenharRostoEFeicoes(g, 63, 42, p);

  // Tiara dourada com gema
  linha(g, 54, 31, 63, 25, p.ouro, 1.5);
  linha(g, 63, 25, 72, 31, p.ouro, 1.5);
  elipse(g, 63, 25, 2.3, 2.3, p.detalhe);
  px(g, 62.5, 24.5, "#ffffff");

  contornar(g, "#140b18");
  sombraChao(g, 64, 121, 30);
  return g;
}

// ============================================================================
// 3. SYLVIA - ARQUEIRA (TÚNICA VERDE, CINTO DE COURO, BOTAS E ARCO)
// ============================================================================

function construirSylvia() {
  const g = criarGrid128();
  const p = {
    pele: "#f6c9a6",
    peleSombra: "#d4946e",
    peleEscuro: "#b57450",
    cab: "#b07d62",
    cabSombra: "#6f4518",
    cabEscuro: "#46290d",
    cabLuz: "#ddb892",
    olho: "#40916c",
    olhoBrilho: "#b7e4c7",
    roupa: "#2d6a4f",
    roupaSombra: "#1b4332",
    roupaLuz: "#52b788",
    detalhe: "#e9d8a6",
    ouro: "#ffd166"
  };

  // Arco curvo e flecha com ponta metálica
  for (let a = -1.1; a <= 1.1; a += 0.04) {
    const ax = 95 + Math.cos(a) * 14;
    const ay = 64 + Math.sin(a) * 32;
    linha(g, ax, ay, ax, ay, "#7f4f24", 1.8);
  }
  linha(g, 104, 34, 104, 94, "#ffffff", 0.7);
  linha(g, 76, 64, 114, 64, p.ouro, 1.2);
  poligono(g, [[112, 61], [118, 64], [112, 67]], "#edf2f4");

  // Túnica da floresta com camadas
  poligono(g, [[52, 56], [74, 56], [80, 86], [48, 86]], p.roupa);
  gradienteVertical(g, 52, 68, 26, 18, p.roupa, p.roupaSombra);
  bloco(g, 56, 58, 16, 12, p.roupaLuz);
  bloco(g, 52, 74, 22, 4, "#7f4f24");
  bloco(g, 61, 74, 4, 18, p.detalhe);
  bloco(g, 61.5, 74.5, 3, 3, p.ouro);

  // Pernas e botas de couro com aba
  bloco(g, 54, 86, 7, 14, p.pele);
  bloco(g, 67, 86, 7, 14, p.pele);
  bloco(g, 53, 98, 9, 20, "#7f4f24");
  bloco(g, 67, 98, 9, 20, "#7f4f24");
  bloco(g, 53, 98, 9, 3, p.roupaLuz);
  bloco(g, 67, 98, 9, 3, p.roupaLuz);

  // Braços
  linha(g, 73, 60, 86, 64, p.roupa, 3.0);
  elipse(g, 87, 65, 3.3, 3.3, p.pele);
  linha(g, 53, 60, 42, 72, p.roupa, 3.0);
  elipse(g, 41, 74, 3.4, 3.4, p.peleSombra);

  desenharRostoEFeicoes(g, 63, 42, p);

  contornar(g, "#140b18");
  sombraChao(g, 64, 121, 28);
  return g;
}

// ============================================================================
// 4. FREYA - VALQUÍRIA (CARMESIM E OURO, COROA E ESPADA LONGA)
// ============================================================================

function construirFreya() {
  const g = criarGrid128();
  const p = {
    pele: "#f6c9a6",
    peleSombra: "#d4946e",
    peleEscuro: "#b57450",
    cab: "#ede0d4",
    cabSombra: "#9c8978",
    cabEscuro: "#6b5b4d",
    cabLuz: "#ffffff",
    olho: "#e63946",
    olhoBrilho: "#ffccd5",
    roupa: "#9b2226",
    roupaSombra: "#590d12",
    roupaLuz: "#d62828",
    detalhe: "#ffb703",
    ouro: "#ffd166"
  };

  // Espada grande de valquíria
  poligono(g, [[84, 68], [98, 12], [104, 18], [90, 70]], "#e0e7ef");
  poligono(g, [[84, 68], [98, 12], [95, 16], [86, 68]], "#ffffff");
  bloco(g, 79, 66, 20, 4, p.ouro);
  linha(g, 87, 70, 82, 82, "#5c3a21", 2.2);

  // Armadura carmesim com detalhes dourados
  bloco(g, 51, 56, 24, 24, p.roupa);
  gradienteVertical(g, 51, 66, 24, 14, p.roupa, p.roupaSombra);
  bloco(g, 54, 58, 18, 10, p.roupaLuz);
  bloco(g, 50, 76, 26, 5, p.ouro);

  // Pernas e botas altas
  bloco(g, 53, 81, 8, 16, p.pele);
  bloco(g, 67, 81, 8, 16, p.pele);
  bloco(g, 52, 94, 10, 24, p.roupaSombra);
  bloco(g, 67, 94, 10, 24, p.roupa);
  bloco(g, 52, 94, 10, 3, p.ouro);
  bloco(g, 67, 94, 10, 3, p.ouro);

  elipse(g, 50, 58, 5, 4, p.ouro);
  elipse(g, 76, 58, 5, 4, p.ouro);
  linha(g, 76, 62, 88, 68, p.roupa, 3.0);

  desenharRostoEFeicoes(g, 63, 42, p);

  // Coroa dourada
  bloco(g, 54, 28, 18, 4, p.ouro);
  poligono(g, [[54, 28], [56, 22], [59, 28]], p.ouro);
  poligono(g, [[61, 28], [63, 20], [65, 28]], p.ouro);
  poligono(g, [[67, 28], [70, 22], [72, 28]], p.ouro);

  contornar(g, "#140b18");
  sombraChao(g, 64, 121, 30);
  return g;
}

// ============================================================================
// 5. NOEMI - SACERDOTISA (VESTE BRANCA/DOURADA, CABELO AZUL GELO, CAJADO)
// ============================================================================

function construirNoemi() {
  const g = criarGrid128();
  const p = {
    pele: "#f6c9a6",
    peleSombra: "#d4946e",
    peleEscuro: "#b57450",
    cab: "#90e0ef",
    cabSombra: "#4895ef",
    cabEscuro: "#2b59c3",
    cabLuz: "#caf0f8",
    olho: "#0077b6",
    olhoBrilho: "#ade8f4",
    roupa: "#edf6f9",
    roupaSombra: "#a8dadc",
    roupaLuz: "#ffffff",
    detalhe: "#48cae4",
    ouro: "#ffd166"
  };

  linha(g, 95, 22, 87, 116, "#c9ada7", 2.0);
  anelElipse(g, 96, 17, 7.2, 7.2, 1.8, p.ouro);
  bloco(g, 95, 16, 2, 2, "#ffffff");

  poligono(g, [[51, 56], [75, 56], [85, 114], [49, 114]], p.roupaSombra);
  poligono(g, [[53, 56], [73, 56], [80, 112], [54, 112]], p.roupa);
  gradienteVertical(g, 54, 86, 24, 24, p.roupa, p.roupaSombra);
  bloco(g, 52, 74, 23, 4, p.ouro);
  bloco(g, 61, 58, 4, 50, p.detalhe);

  linha(g, 53, 60, 42, 74, p.roupa, 3.0);
  elipse(g, 41, 76, 3.4, 3.4, p.peleSombra);
  linha(g, 74, 60, 88, 66, p.roupa, 3.0);
  elipse(g, 89, 67, 3.4, 3.4, p.pele);

  bloco(g, 53, 108, 8, 10, "#457b9d");
  bloco(g, 67, 108, 9, 10, "#457b9d");

  desenharRostoEFeicoes(g, 63, 42, p);

  linha(g, 55, 31, 63, 26, p.ouro, 1.4);
  linha(g, 63, 26, 71, 31, p.ouro, 1.4);
  elipse(g, 63, 26, 2.0, 2.0, p.detalhe);

  contornar(g, "#140b18");
  sombraChao(g, 64, 121, 30);
  return g;
}

// ============================================================================
// 6. ZARA - FEITICEIRA DE FOGO (RUBI/ÂMBAR, CHAPÉU PONTUDO, ORBE DE CHAMA)
// ============================================================================

function construirZara() {
  const g = criarGrid128();
  const p = {
    pele: "#f6c9a6",
    peleSombra: "#d4946e",
    peleEscuro: "#b57450",
    cab: "#e76f51",
    cabSombra: "#9e3b24",
    cabEscuro: "#5c1d10",
    cabLuz: "#f4a261",
    olho: "#ffba08",
    olhoBrilho: "#fff3b0",
    roupa: "#6a040f",
    roupaSombra: "#370617",
    roupaLuz: "#9d0208",
    detalhe: "#ff9f1c",
    ouro: "#ffd166"
  };

  linha(g, 96, 22, 87, 116, "#3d2214", 2.2);
  elipse(g, 97, 17, 7.5, 8.5, p.detalhe);
  elipse(g, 97, 15, 4.5, 5.0, p.ouro);
  bloco(g, 96, 12, 2, 2, "#ffffff");

  poligono(g, [[50, 56], [76, 56], [86, 114], [48, 114]], p.roupaSombra);
  poligono(g, [[52, 56], [74, 56], [81, 112], [53, 112]], p.roupa);
  gradienteVertical(g, 54, 86, 24, 24, p.roupa, p.roupaSombra);
  bloco(g, 52, 74, 22, 4, p.detalhe);

  linha(g, 53, 60, 42, 74, p.roupa, 3.0);
  elipse(g, 41, 76, 3.4, 3.4, p.peleSombra);
  linha(g, 74, 60, 88, 66, p.roupa, 3.0);
  elipse(g, 89, 67, 3.4, 3.4, p.pele);

  bloco(g, 53, 108, 8, 10, p.roupaSombra);
  bloco(g, 67, 108, 9, 10, p.roupaSombra);

  desenharRostoEFeicoes(g, 63, 42, p);

  elipse(g, 63, 31, 24, 5, p.detalhe);
  poligono(g, [[48, 29], [66, 8], [77, 29]], p.roupaLuz);
  bloco(g, 46, 28, 34, 2, p.ouro);

  contornar(g, "#140b18");
  sombraChao(g, 64, 121, 30);
  return g;
}

// ============================================================================
// INIMIGOS DETALHADOS 128x128
// ============================================================================

function construirSlime() {
  const g = criarGrid128();
  elipse(g, 64, 86, 34.5, 26.5, "#0077b6");
  elipse(g, 64, 84, 31.5, 23.5, "#00b4d8");
  gradienteVertical(g, 35, 88, 58, 19, "#00b4d8", "#0077b6");
  elipse(g, 56, 74, 22, 13, "#90e0ef");

  // Brilho duplo cristalino e bolhas internas
  elipse(g, 47, 67, 7.5, 3.8, "#ffffff");
  bloco(g, 39, 75, 3.5, 2.2, "#ffffff");
  elipse(g, 64, 101, 3.0, 1.8, "#caf0f8");
  px(g, 79, 98, "#caf0f8");

  // Olhos brilhantes e boca
  elipse(g, 52, 88, 3.8, 5.2, "#03045e");
  elipse(g, 76, 88, 3.8, 5.2, "#03045e");
  bloco(g, 50, 85, 2.0, 2.2, "#ffffff");
  bloco(g, 74, 85, 2.0, 2.2, "#ffffff");
  linha(g, 59, 97, 64, 100, "#03045e", 1.2);
  linha(g, 64, 100, 69, 97, "#03045e", 1.2);

  contornar(g, "#140b18");
  sombraChao(g, 64, 121, 32);
  return g;
}

function construirLouva() {
  const g = criarGrid128();
  poligono(g, [[54, 116], [64, 68], [76, 116]], "#2d6a4f");
  gradienteVertical(g, 56, 82, 18, 28, "#40916c", "#1b4332");
  bloco(g, 59, 82, 10, 2, "#1b4332");
  bloco(g, 58, 92, 12, 2, "#1b4332");
  bloco(g, 57, 102, 14, 2, "#1b4332");

  // Garras articuladas frontais
  linha(g, 56, 72, 32, 54, "#52b788", 3.6);
  poligono(g, [[32, 54], [14, 76], [24, 88]], "#95d5b2");
  linha(g, 72, 72, 98, 54, "#52b788", 3.6);
  poligono(g, [[98, 54], [116, 76], [106, 88]], "#95d5b2");

  // Cabeça angulosa e olhos âmbar
  poligono(g, [[48, 48], [64, 32], [80, 48]], "#40916c");
  bloco(g, 54, 48, 20, 14, "#52b788");
  elipse(g, 56, 48, 3.8, 3.8, "#ffb703");
  elipse(g, 72, 48, 3.8, 3.8, "#ffb703");
  bloco(g, 55, 47, 2, 2, "#1b4332");
  bloco(g, 71, 47, 2, 2, "#1b4332");

  contornar(g, "#140b18");
  sombraChao(g, 64, 121, 32);
  return g;
}

function construirDragao() {
  const g = criarGrid128();
  // Corpo e armadura de placas
  poligono(g, [[34, 118], [46, 72], [78, 118]], "#7f5539");
  bloco(g, 42, 72, 32, 36, "#b08956");
  gradienteVertical(g, 42, 86, 32, 22, "#b08956", "#7f5539");
  bloco(g, 48, 76, 20, 16, "#ddb892");

  // Cabeça sombria, chifres dourados e olhos vermelhos
  elipse(g, 56, 42, 13, 12, "#1c2d30");
  poligono(g, [[42, 36], [56, 26], [70, 36]], "#2b4147");
  poligono(g, [[44, 30], [38, 18], [49, 28]], "#ffd166");
  poligono(g, [[68, 30], [74, 18], [63, 28]], "#ffd166");
  bloco(g, 50, 43, 3.2, 2.2, "#ff2a2a");
  bloco(g, 58, 43, 3.2, 2.2, "#ff2a2a");

  // Grande martelo/machado rúnico à direita
  linha(g, 26, 68, 92, 64, "#5c3a21", 2.5);
  poligono(g, [[80, 44], [98, 16], [114, 46]], "#c79e65");
  bloco(g, 80, 46, 36, 52, "#b08956");
  gradienteVertical(g, 82, 72, 32, 24, "#b08956", "#7f5539");
  anelElipse(g, 98, 66, 8.2, 8.2, 2.0, "#ffd166");
  elipse(g, 98, 66, 5.2, 5.2, "#48cae4");
  bloco(g, 95, 63, 2.2, 2.2, "#ffffff");

  contornar(g, "#140b18");
  sombraChao(g, 64, 121, 35);
  return g;
}

// ============================================================================
// REGISTRO E RENDERIZAÇÃO NO CANVAS 128x128
// ============================================================================

const GERADORES = {
  kaguya: gerarKaguya,
  lyra: gerarLyra,
  sylvia: gerarSylvia,
  freya: gerarFreya,
  noemi: gerarNoemi,
  zara: gerarZara,
  slime: gerarSlime,
  louva: gerarLouva,
  dragao: gerarDragao
};

const CACHE_SPRITES = {};

function desenharNoCanvas(canvas, chave) {
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (!CACHE_SPRITES[chave]) {
    const fn = GERADORES[chave] || gerarKaguya;
    CACHE_SPRITES[chave] = fn();
  }

  const grid = CACHE_SPRITES[chave];
  for (let y = 0; y < SPRITE_SIZE; y++) {
    for (let x = 0; x < SPRITE_SIZE; x++) {
      const cor = grid[y][x];
      if (cor) {
        ctx.fillStyle = cor;
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }
}