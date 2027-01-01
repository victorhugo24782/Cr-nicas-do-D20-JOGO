// ============================================================================
// DADO DO DESTINO - MOTOR DE PIXEL ART 128x128 DETALHADO (SPRITES.JS)
// Desenho por camadas de pixels, paletas de múltiplos tons e contorno nítido
// ============================================================================

const SPRITE_SIZE = 128;

function criarMatriz128() {
  return Array.from({ length: SPRITE_SIZE }, () =>
    Array.from({ length: SPRITE_SIZE }, () => null)
  );
}

function setPx(mat, x, y, cor) {
  const ix = Math.round(x);
  const iy = Math.round(y);
  if (ix >= 0 && ix < SPRITE_SIZE && iy >= 0 && iy < SPRITE_SIZE && cor) {
    mat[iy][ix] = cor;
  }
}

function pintarBloco(mat, x0, y0, largura, altura, cor) {
  const xi = Math.round(x0);
  const yi = Math.round(y0);
  const xf = Math.round(x0 + largura);
  const yf = Math.round(y0 + altura);
  for (let y = yi; y < yf; y++) {
    for (let x = xi; x < xf; x++) {
      setPx(mat, x, y, cor);
    }
  }
}

function pintarElipse(mat, cx, cy, rx, ry, cor) {
  const minY = Math.floor(cy - ry);
  const maxY = Math.ceil(cy + ry);
  const minX = Math.floor(cx - rx);
  const maxX = Math.ceil(cx + rx);
  for (let y = minY; y <= maxY; y++) {
    for (let x = minX; x <= maxX; x++) {
      const nx = (x - cx) / rx;
      const ny = (y - cy) / ry;
      if (nx * nx + ny * ny <= 1.0) {
        setPx(mat, x, y, cor);
      }
    }
  }
}

function pintarAnelElipse(mat, cx, cy, rx, ry, espessura, cor) {
  const minY = Math.floor(cy - ry - espessura);
  const maxY = Math.ceil(cy + ry + espessura);
  const minX = Math.floor(cx - rx - espessura);
  const maxX = Math.ceil(cx + rx + espessura);
  for (let y = minY; y <= maxY; y++) {
    for (let x = minX; x <= maxX; x++) {
      const nx = (x - cx) / rx;
      const ny = (y - cy) / ry;
      const dist = nx * nx + ny * ny;
      const rxIn = Math.max(0.5, rx - espessura);
      const ryIn = Math.max(0.5, ry - espessura);
      const nxIn = (x - cx) / rxIn;
      const nyIn = (y - cy) / ryIn;
      const distIn = nxIn * nxIn + nyIn * nyIn;
      if (dist <= 1.0 && distIn >= 0.85) {
        setPx(mat, x, y, cor);
      }
    }
  }
}

function pintarLinha(mat, x0, y0, x1, y1, cor, raio = 1) {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const passos = Math.max(Math.abs(dx), Math.abs(dy)) * 2;
  if (passos === 0) {
    pintarElipse(mat, x0, y0, raio, raio, cor);
    return;
  }
  for (let i = 0; i <= passos; i++) {
    const t = i / passos;
    pintarElipse(mat, x0 + dx * t, y0 + dy * t, raio, raio, cor);
  }
}

function pintarTriangulo(mat, p0, p1, p2, cor) {
  const pts = [p0, p1, p2];
  let minY = SPRITE_SIZE;
  let maxY = 0;
  for (const [, y] of pts) {
    if (y < minY) minY = Math.floor(y);
    if (y > maxY) maxY = Math.ceil(y);
  }
  minY = Math.max(0, minY);
  maxY = Math.min(SPRITE_SIZE - 1, maxY);

  for (let y = minY; y <= maxY; y++) {
    const inter = [];
    for (let i = 0; i < 3; i++) {
      const [ax, ay] = pts[i];
      const [bx, by] = pts[(i + 1) % 3];
      if ((ay <= y && by > y) || (by <= y && ay > y)) {
        const x = ax + ((y - ay) * (bx - ax)) / (by - ay);
        inter.push(x);
      }
    }
    inter.sort((a, b) => a - b);
    if (inter.length >= 2) {
      const xIni = Math.max(0, Math.floor(inter[0]));
      const xFim = Math.min(SPRITE_SIZE - 1, Math.ceil(inter[1]));
      for (let x = xIni; x <= xFim; x++) {
        setPx(mat, x, y, cor);
      }
    }
  }
}

function aplicarDithering(mat, x0, y0, largura, altura, corA, corB, modo = 2) {
  const xi = Math.round(x0);
  const yi = Math.round(y0);
  const xf = Math.round(x0 + largura);
  const yf = Math.round(y0 + altura);
  for (let y = yi; y < yf; y++) {
    for (let x = xi; x < xf; x++) {
      const ativa = modo === 2 ? ((x + y) % 2 === 0) : ((x % 2 === 0) && (y % 2 === 0));
      if (ativa && mat[y] && mat[y][x] !== undefined) {
        setPx(mat, x, y, corA);
      } else if (corB) {
        setPx(mat, x, y, corB);
      }
    }
  }
}

function aplicarContornoPixelArt(mat, corContorno = "#140b18") {
  const snap = mat.map(linha => linha.slice());
  const direcoes = [
    [1, 0], [-1, 0], [0, 1], [0, -1]
  ];
  for (let y = 1; y < SPRITE_SIZE - 1; y++) {
    for (let x = 1; x < SPRITE_SIZE - 1; x++) {
      if (snap[y][x] === null) {
        for (const [dx, dy] of direcoes) {
          if (snap[y + dy][x + dx] !== null) {
            mat[y][x] = corContorno;
            break;
          }
        }
      }
    }
  }
}

function desenharSombraBase(mat, cx = 64, cy = 121, rx = 30) {
  for (let y = cy - 4; y <= cy + 4; y++) {
    for (let x = cx - rx; x <= cx + rx; x++) {
      const dx = (x - cx) / rx;
      const dy = (y - cy) / 4;
      if (dx * dx + dy * dy <= 1.0 && mat[y] && !mat[y][x]) {
        setPx(mat, x, y, "rgba(10, 6, 16, 0.55)");
      }
    }
  }
}

// ============================================================================
// CABEÇA E ROSTO DETALHADO (ESTILO ANIME / PIXEL ART 128x128)
// ============================================================================

function pintarCabecaDetalhada(mat, cx, cy, pal) {
  // Cabelo longo / esvoaçante atrás
  pintarElipse(mat, cx - 3, cy + 18, 15, 23, pal.cabSombraFundo);
  pintarTriangulo(mat, [cx - 16, cy + 2], [cx - 31, cy + 26], [cx - 8, cy + 34], pal.cabSombraFundo);
  pintarTriangulo(mat, [cx - 12, cy + 8], [cx - 25, cy + 38], [cx - 4, cy + 40], pal.cabSombra);
  pintarTriangulo(mat, [cx + 12, cy + 4], [cx + 23, cy + 28], [cx + 5, cy + 32], pal.cabSombraFundo);

  // Orelhas discretas
  pintarElipse(mat, cx - 10, cy + 2, 2.2, 3.5, pal.peleSombra);
  pintarElipse(mat, cx + 10, cy + 2, 2.2, 3.5, pal.pele);

  // Rosto com sombreamento na mandíbula
  pintarElipse(mat, cx, cy, 10.5, 11.5, pal.pele);
  aplicarDithering(mat, cx - 8, cy + 5, 16, 5.5, pal.peleSombra, pal.pele, 2);
  pintarBloco(mat, cx - 4, cy + 9.5, 8, 2, pal.peleSombra);

  // Olho esquerdo (levemente mais distante)
  pintarElipse(mat, cx - 4.5, cy + 1, 2.3, 3.1, "#180f1c");
  pintarElipse(mat, cx - 4.5, cy + 0.5, 1.7, 2.3, pal.olho);
  pintarElipse(mat, cx - 4.5, cy + 1.4, 1.0, 1.1, pal.olhoLuz);
  setPx(mat, cx - 5.4, cy - 0.8, "#ffffff");
  setPx(mat, cx - 5.4, cy + 0.2, "#ffffff");

  // Olho direito (em destaque com brilho duplo)
  pintarElipse(mat, cx + 5.2, cy + 1, 2.5, 3.3, "#180f1c");
  pintarElipse(mat, cx + 5.2, cy + 0.5, 1.9, 2.5, pal.olho);
  pintarElipse(mat, cx + 5.2, cy + 1.5, 1.1, 1.2, pal.olhoLuz);
  setPx(mat, cx + 4.2, cy - 0.9, "#ffffff");
  setPx(mat, cx + 4.2, cy + 0.1, "#ffffff");
  setPx(mat, cx + 6.1, cy + 1.8, "#ffffff");

  // Sobrancelhas finas e expressão
  pintarLinha(mat, cx - 7.5, cy - 3.5, cx - 2.5, cy - 4.5, pal.cabSombra, 0.8);
  pintarLinha(mat, cx + 3.2, cy - 4.5, cx + 8.2, cy - 3.5, pal.cabSombra, 0.8);

  // Bochechas coradas sutis e boca
  aplicarDithering(mat, cx - 8.5, cy + 3.5, 3.5, 2, "#ff8fa3", null, 2);
  aplicarDithering(mat, cx + 5.5, cy + 3.5, 3.5, 2, "#ff8fa3", null, 2);
  pintarBloco(mat, cx + 0.5, cy + 6.8, 2.2, 1.1, "#a85757");

  // Topo do cabelo e franja em mechas
  pintarElipse(mat, cx, cy - 6.5, 12.2, 6.8, pal.cab);
  aplicarDithering(mat, cx - 9, cy - 11.5, 18, 3.5, pal.cabLuz, pal.cab, 2);
  pintarTriangulo(mat, [cx - 11.5, cy - 4.5], [cx - 13.5, cy + 8.5], [cx - 6.5, cy - 2.5], pal.cab);
  pintarTriangulo(mat, [cx - 6.5, cy - 5.0], [cx - 4.5, cy + 6.5], [cx - 1.5, cy - 4.0], pal.cab);
  pintarTriangulo(mat, [cx - 1.5, cy - 5.0], [cx + 1.5, cy + 5.5], [cx + 3.5, cy - 4.5], pal.cab);
  pintarTriangulo(mat, [cx + 3.5, cy - 4.5], [cx + 8.5, cy + 8.0], [cx + 11.5, cy - 3.5], pal.cabSombra);
}

// ============================================================================
// 1. KAGUYA - MAGA ASTRAL (CHAPÉU LARGO, VESTE ROXA, CAJADO DE CRISTAL CIANO)
// ============================================================================

function construirKaguya() {
  const mat = criarMatriz128();
  const pal = {
    pele: "#f6ccb0",
    peleSombra: "#d4946e",
    cab: "#b57edc",
    cabSombra: "#76389c",
    cabSombraFundo: "#4c1d6b",
    cabLuz: "#ebd8fa",
    olho: "#ff4d6d",
    olhoLuz: "#ffb3c1",
    veste: "#42336e",
    vesteSombra: "#251b42",
    vesteLuz: "#6954a6",
    detalhe: "#48cae4",
    ouro: "#ffd166"
  };

  // Cajado longo com orbe astral brilhante
  pintarLinha(mat, 97, 22, 86, 117, "#4a2c18", 2.2);
  pintarLinha(mat, 97, 22, 86, 117, "#7f4f24", 1.0);
  pintarAnelElipse(mat, 98, 17, 7.5, 7.5, 2.0, pal.ouro);
  pintarElipse(mat, 98, 17, 6.0, 6.0, pal.detalhe);
  pintarElipse(mat, 96, 15, 2.5, 2.5, "#caf0f8");
  pintarBloco(mat, 95, 14, 2, 2, "#ffffff");

  // Manto e saia longa em camadas
  pintarTriangulo(mat, [49, 55], [77, 55], [89, 115], pal.vesteSombra);
  pintarTriangulo(mat, [52, 55], [74, 55], [83, 113], pal.veste);
  aplicarDithering(mat, 53, 86, 30, 25, pal.vesteSombra, pal.veste, 2);
  pintarBloco(mat, 57, 57, 15, 36, pal.vesteLuz);

  // Faixa dourada e ornamento ciano
  pintarBloco(mat, 51, 74, 24, 4, pal.ouro);
  pintarBloco(mat, 61, 57, 4, 52, pal.detalhe);
  pintarBloco(mat, 60, 74, 6, 6, pal.ouro);

  // Mangas e mãos
  pintarLinha(mat, 54, 59, 41, 75, pal.veste, 3.2);
  pintarElipse(mat, 40, 77, 3.6, 3.6, pal.peleSombra);
  pintarLinha(mat, 74, 59, 89, 65, pal.veste, 3.2);
  pintarElipse(mat, 91, 66, 3.6, 3.6, pal.pele);

  // Botas
  pintarBloco(mat, 52, 109, 9, 9, pal.vesteSombra);
  pintarBloco(mat, 68, 109, 10, 9, pal.vesteSombra);
  pintarBloco(mat, 52, 108, 9, 2, pal.ouro);
  pintarBloco(mat, 68, 108, 10, 2, pal.ouro);

  pintarCabecaDetalhada(mat, 63, 42, pal);

  // Chapéu largo de maga
  pintarElipse(mat, 63, 31, 25, 5.5, pal.vesteSombra);
  pintarElipse(mat, 63, 30, 23, 4.2, pal.vesteLuz);
  pintarBloco(mat, 44, 29, 38, 2, pal.ouro);
  pintarTriangulo(mat, [47, 29], [66, 7], [79, 29], pal.veste);
  pintarTriangulo(mat, [49, 29], [66, 7], [64, 29], pal.vesteLuz);

  aplicarContornoPixelArt(mat, "#140b18");
  desenharSombraBase(mat, 64, 121, 32);
  return mat;
}

// ============================================================================
// 2. LYRA - PALADINA (ARMADURA AZUL/DOURADA, CAPA CELESTE, LANÇA)
// ============================================================================

function construirLyra() {
  const mat = criarMatriz128();
  const pal = {
    pele: "#f6c9a6",
    peleSombra: "#d4946e",
    cab: "#f6c85f",
    cabSombra: "#b7791f",
    cabSombraFundo: "#7a4e10",
    cabLuz: "#fff3b0",
    olho: "#2b9348",
    olhoLuz: "#b7e4c7",
    veste: "#35588c",
    vesteSombra: "#1b2e4d",
    vesteLuz: "#638ec9",
    detalhe: "#48cae4",
    ouro: "#ffd166"
  };

  // Lança de cavaleira
  pintarLinha(mat, 99, 10, 88, 118, "#5c3a21", 2.0);
  pintarTriangulo(mat, [95, 14], [103, 3], [105, 18], "#edf2f4");
  pintarBloco(mat, 94, 15, 8, 3, pal.ouro);

  // Capa azul esvoaçante
  pintarTriangulo(mat, [50, 56], [74, 56], [33, 106], "#184e77");
  pintarTriangulo(mat, [52, 56], [72, 56], [42, 102], "#277da1");
  aplicarDithering(mat, 38, 84, 24, 18, "#184e77", "#277da1", 2);

  // Peitoral de armadura
  pintarBloco(mat, 52, 56, 22, 24, pal.veste);
  aplicarDithering(mat, 52, 66, 22, 14, pal.vesteSombra, pal.veste, 2);
  pintarBloco(mat, 55, 58, 16, 10, pal.vesteLuz);
  pintarBloco(mat, 51, 76, 24, 5, pal.ouro);

  // Pernas e grevas
  pintarBloco(mat, 53, 81, 8, 18, pal.pele);
  pintarBloco(mat, 67, 81, 8, 18, pal.pele);
  pintarBloco(mat, 52, 98, 10, 20, pal.veste);
  pintarBloco(mat, 67, 98, 10, 20, pal.vesteLuz);
  pintarBloco(mat, 52, 98, 10, 3, pal.ouro);
  pintarBloco(mat, 67, 98, 10, 3, pal.ouro);

  // Ombreiras e braço
  pintarElipse(mat, 50, 58, 5.5, 4.5, pal.ouro);
  pintarElipse(mat, 76, 58, 5.5, 4.5, pal.ouro);
  pintarLinha(mat, 76, 62, 91, 68, pal.veste, 3.0);
  pintarElipse(mat, 92, 69, 3.4, 3.4, pal.pele);

  pintarCabecaDetalhada(mat, 63, 42, pal);

  // Tiara dourada
  pintarLinha(mat, 54, 31, 63, 25, pal.ouro, 1.5);
  pintarLinha(mat, 63, 25, 72, 31, pal.ouro, 1.5);
  pintarElipse(mat, 63, 25, 2.2, 2.2, pal.detalhe);

  aplicarContornoPixelArt(mat, "#140b18");
  desenharSombraBase(mat, 64, 121, 30);
  return mat;
}

// ============================================================================
// 3. SYLVIA - ARQUEIRA (TÚNICA VERDE FLORESTA, COURO, ARCO E FLECHA)
// ============================================================================

function construirSylvia() {
  const mat = criarMatriz128();
  const pal = {
    pele: "#f6c9a6",
    peleSombra: "#d4946e",
    cab: "#b07d62",
    cabSombra: "#6f4518",
    cabSombraFundo: "#46290d",
    cabLuz: "#ddb892",
    olho: "#40916c",
    olhoLuz: "#b7e4c7",
    veste: "#2d6a4f",
    vesteSombra: "#1b4332",
    vesteLuz: "#52b788",
    detalhe: "#e9d8a6",
    ouro: "#ffd166"
  };

  // Arco curvo e flecha
  for (let a = -1.1; a <= 1.1; a += 0.04) {
    const ax = 95 + Math.cos(a) * 14;
    const ay = 64 + Math.sin(a) * 32;
    pintarLinha(mat, ax, ay, ax, ay, "#7f4f24", 1.8);
  }
  pintarLinha(mat, 104, 34, 104, 94, "#ffffff", 0.7);
  pintarLinha(mat, 76, 64, 114, 64, pal.ouro, 1.2);
  pintarTriangulo(mat, [112, 61], [118, 64], [112, 67], "#edf2f4");

  // Túnica da floresta
  pintarTriangulo(mat, [52, 56], [74, 56], [80, 86], pal.veste);
  aplicarDithering(mat, 54, 70, 22, 16, pal.vesteSombra, pal.veste, 2);
  pintarBloco(mat, 56, 58, 16, 12, pal.vesteLuz);
  pintarBloco(mat, 52, 74, 22, 4, "#7f4f24");
  pintarBloco(mat, 61, 74, 4, 18, pal.detalhe);

  // Pernas e botas de couro
  pintarBloco(mat, 54, 86, 7, 14, pal.pele);
  pintarBloco(mat, 67, 86, 7, 14, pal.pele);
  pintarBloco(mat, 53, 98, 9, 20, "#7f4f24");
  pintarBloco(mat, 67, 98, 9, 20, "#7f4f24");
  pintarBloco(mat, 53, 98, 9, 3, pal.vesteLuz);
  pintarBloco(mat, 67, 98, 9, 3, pal.vesteLuz);

  pintarLinha(mat, 73, 60, 86, 64, pal.veste, 3.0);
  pintarLinha(mat, 53, 60, 42, 72, pal.veste, 3.0);
  pintarElipse(mat, 41, 74, 3.4, 3.4, pal.peleSombra);

  pintarCabecaDetalhada(mat, 63, 42, pal);

  aplicarContornoPixelArt(mat, "#140b18");
  desenharSombraBase(mat, 64, 121, 28);
  return mat;
}

// ============================================================================
// 4. FREYA - VALQUÍRIA (CARMESIM E OURO, CABELO PRATEADO/CREME, ESPADA)
// ============================================================================

function construirFreya() {
  const mat = criarMatriz128();
  const pal = {
    pele: "#f6c9a6",
    peleSombra: "#d4946e",
    cab: "#ede0d4",
    cabSombra: "#9c8978",
    cabSombraFundo: "#6b5b4d",
    cabLuz: "#ffffff",
    olho: "#e63946",
    olhoLuz: "#ffccd5",
    veste: "#9b2226",
    vesteSombra: "#590d12",
    vesteLuz: "#d62828",
    detalhe: "#ffb703",
    ouro: "#ffd166"
  };

  // Espada larga heroica
  pintarTriangulo(mat, [84, 68], [98, 12], [104, 18], "#e0e7ef");
  pintarTriangulo(mat, [84, 68], [98, 12], [95, 16], "#ffffff");
  pintarBloco(mat, 79, 66, 20, 4, pal.ouro);
  pintarLinha(mat, 87, 70, 82, 82, "#5c3a21", 2.2);

  // Peitoral valquíria
  pintarBloco(mat, 51, 56, 24, 24, pal.veste);
  aplicarDithering(mat, 51, 66, 24, 14, pal.vesteSombra, pal.veste, 2);
  pintarBloco(mat, 54, 58, 18, 10, pal.vesteLuz);
  pintarBloco(mat, 50, 76, 26, 5, pal.ouro);

  // Pernas e botas altas
  pintarBloco(mat, 53, 81, 8, 16, pal.pele);
  pintarBloco(mat, 67, 81, 8, 16, pal.pele);
  pintarBloco(mat, 52, 94, 10, 24, pal.vesteSombra);
  pintarBloco(mat, 67, 94, 10, 24, pal.veste);
  pintarBloco(mat, 52, 94, 10, 3, pal.ouro);
  pintarBloco(mat, 67, 94, 10, 3, pal.ouro);

  pintarElipse(mat, 50, 58, 5, 4, pal.ouro);
  pintarElipse(mat, 76, 58, 5, 4, pal.ouro);
  pintarLinha(mat, 76, 62, 88, 68, pal.veste, 3.0);

  pintarCabecaDetalhada(mat, 63, 42, pal);

  // Coroa dourada
  pintarBloco(mat, 54, 28, 18, 4, pal.ouro);
  pintarTriangulo(mat, [54, 28], [56, 22], [59, 28], pal.ouro);
  pintarTriangulo(mat, [61, 28], [63, 20], [65, 28], pal.ouro);
  pintarTriangulo(mat, [67, 28], [70, 22], [72, 28], pal.ouro);

  aplicarContornoPixelArt(mat, "#140b18");
  desenharSombraBase(mat, 64, 121, 30);
  return mat;
}

// ============================================================================
// 5. NOEMI - SACERDOTISA (VESTE BRANCA/DOURADA, CABELO AZUL GELO, CAJADO)
// ============================================================================

function construirNoemi() {
  const mat = criarMatriz128();
  const pal = {
    pele: "#f6c9a6",
    peleSombra: "#d4946e",
    cab: "#90e0ef",
    cabSombra: "#4895ef",
    cabSombraFundo: "#2b59c3",
    cabLuz: "#caf0f8",
    olho: "#0077b6",
    olhoLuz: "#ade8f4",
    veste: "#edf6f9",
    vesteSombra: "#a8dadc",
    vesteLuz: "#ffffff",
    detalhe: "#48cae4",
    ouro: "#ffd166"
  };

  pintarLinha(mat, 95, 22, 87, 116, "#c9ada7", 2.0);
  pintarElipse(mat, 96, 17, 7, 7, pal.ouro);
  pintarBloco(mat, 95, 16, 2, 2, "#ffffff");

  pintarTriangulo(mat, [51, 56], [75, 56], [85, 114], pal.vesteSombra);
  pintarTriangulo(mat, [53, 56], [73, 56], [80, 112], pal.veste);
  aplicarDithering(mat, 54, 88, 24, 22, pal.vesteSombra, pal.veste, 2);
  pintarBloco(mat, 52, 74, 23, 4, pal.ouro);
  pintarBloco(mat, 61, 58, 4, 50, pal.detalhe);

  pintarLinha(mat, 53, 60, 42, 74, pal.veste, 3.0);
  pintarElipse(mat, 41, 76, 3.4, 3.4, pal.peleSombra);
  pintarLinha(mat, 74, 60, 88, 66, pal.veste, 3.0);
  pintarElipse(mat, 89, 67, 3.4, 3.4, pal.pele);

  pintarBloco(mat, 53, 108, 8, 10, "#457b9d");
  pintarBloco(mat, 67, 108, 9, 10, "#457b9d");

  pintarCabecaDetalhada(mat, 63, 42, pal);

  pintarLinha(mat, 55, 31, 63, 26, pal.ouro, 1.4);
  pintarLinha(mat, 63, 26, 71, 31, pal.ouro, 1.4);
  pintarElipse(mat, 63, 26, 2.0, 2.0, pal.detalhe);

  aplicarContornoPixelArt(mat, "#140b18");
  desenharSombraBase(mat, 64, 121, 30);
  return mat;
}

// ============================================================================
// 6. ZARA - FEITICEIRA DE FOGO (RUBI/ÂMBAR, CHAPÉU PONTUDO, ORBE DE CHAMA)
// ============================================================================

function construirZara() {
  const mat = criarMatriz128();
  const pal = {
    pele: "#f6c9a6",
    peleSombra: "#d4946e",
    cab: "#e76f51",
    cabSombra: "#9e3b24",
    cabSombraFundo: "#5c1d10",
    cabLuz: "#f4a261",
    olho: "#ffba08",
    olhoLuz: "#fff3b0",
    veste: "#6a040f",
    vesteSombra: "#370617",
    vesteLuz: "#9d0208",
    detalhe: "#ff9f1c",
    ouro: "#ffd166"
  };

  pintarLinha(mat, 96, 22, 87, 116, "#3d2214", 2.2);
  pintarElipse(mat, 97, 17, 7.5, 8.5, pal.detalhe);
  pintarElipse(mat, 97, 15, 4.5, 5.0, pal.ouro);
  pintarBloco(mat, 96, 12, 2, 2, "#ffffff");

  pintarTriangulo(mat, [50, 56], [76, 56], [86, 114], pal.vesteSombra);
  pintarTriangulo(mat, [52, 56], [74, 56], [81, 112], pal.veste);
  aplicarDithering(mat, 54, 86, 24, 24, pal.vesteSombra, pal.veste, 2);
  pintarBloco(mat, 52, 74, 22, 4, pal.detalhe);

  pintarLinha(mat, 53, 60, 42, 74, pal.veste, 3.0);
  pintarElipse(mat, 41, 76, 3.4, 3.4, pal.peleSombra);
  pintarLinha(mat, 74, 60, 88, 66, pal.veste, 3.0);
  pintarElipse(mat, 89, 67, 3.4, 3.4, pal.pele);

  pintarBloco(mat, 53, 108, 8, 10, pal.vesteSombra);
  pintarBloco(mat, 67, 108, 9, 10, pal.vesteSombra);

  pintarCabecaDetalhada(mat, 63, 42, pal);

  pintarElipse(mat, 63, 31, 24, 5, pal.detalhe);
  pintarTriangulo(mat, [48, 29], [66, 8], [77, 29], pal.vesteLuz);
  pintarBloco(mat, 46, 28, 34, 2, pal.ouro);

  aplicarContornoPixelArt(mat, "#140b18");
  desenharSombraBase(mat, 64, 121, 30);
  return mat;
}

// ============================================================================
// INIMIGOS 128x128 (SLIME CELESTE, LOUVA-A-DEUS SOMBRIO, COLOSSO/DRAGÃO)
// ============================================================================

function construirSlime() {
  const mat = criarMatriz128();
  pintarElipse(mat, 64, 86, 34, 26, "#0077b6");
  pintarElipse(mat, 64, 84, 31, 23, "#00b4d8");
  aplicarDithering(mat, 36, 92, 56, 14, "#0077b6", "#00b4d8", 2);
  pintarElipse(mat, 56, 74, 22, 13, "#90e0ef");
  pintarElipse(mat, 48, 68, 7, 3.5, "#ffffff");
  pintarBloco(mat, 40, 75, 3, 2, "#ffffff");

  pintarElipse(mat, 52, 88, 3.5, 4.8, "#03045e");
  pintarElipse(mat, 76, 88, 3.5, 4.8, "#03045e");
  pintarBloco(mat, 50, 85, 2, 2, "#ffffff");
  pintarBloco(mat, 74, 85, 2, 2, "#ffffff");
  pintarLinha(mat, 59, 97, 64, 100, "#03045e", 1.2);
  pintarLinha(mat, 64, 100, 69, 97, "#03045e", 1.2);

  aplicarContornoPixelArt(mat, "#140b18");
  desenharSombraBase(mat, 64, 121, 32);
  return mat;
}

function construirLouva() {
  const mat = criarMatriz128();
  pintarTriangulo(mat, [54, 116], [64, 68], [76, 116], "#2d6a4f");
  aplicarDithering(mat, 56, 84, 18, 24, "#1b4332", "#2d6a4f", 2);

  pintarLinha(mat, 56, 72, 32, 54, "#52b788", 3.5);
  pintarTriangulo(mat, [32, 54], [14, 76], [24, 88], "#95d5b2");
  pintarLinha(mat, 72, 72, 98, 54, "#52b788", 3.5);
  pintarTriangulo(mat, [98, 54], [116, 76], [106, 88], "#95d5b2");

  pintarTriangulo(mat, [48, 48], [64, 32], [80, 48], "#40916c");
  pintarBloco(mat, 54, 48, 20, 14, "#52b788");
  pintarElipse(mat, 56, 48, 3.5, 3.5, "#ffb703");
  pintarElipse(mat, 72, 48, 3.5, 3.5, "#ffb703");
  pintarBloco(mat, 55, 47, 2, 2, "#1b4332");
  pintarBloco(mat, 71, 47, 2, 2, "#1b4332");

  aplicarContornoPixelArt(mat, "#140b18");
  desenharSombraBase(mat, 64, 121, 32);
  return mat;
}

function construirDragao() {
  const mat = criarMatriz128();
  pintarTriangulo(mat, [34, 118], [46, 72], [78, 118], "#7f5539");
  pintarBloco(mat, 42, 72, 32, 36, "#b08956");
  aplicarDithering(mat, 42, 88, 32, 18, "#7f5539", "#b08956", 2);
  pintarBloco(mat, 48, 76, 20, 16, "#ddb892");

  pintarElipse(mat, 56, 42, 13, 12, "#1c2d30");
  pintarTriangulo(mat, [42, 36], [56, 26], [70, 36], "#2b4147");
  pintarBloco(mat, 50, 43, 3, 2, "#ff2a2a");
  pintarBloco(mat, 58, 43, 3, 2, "#ff2a2a");

  pintarLinha(mat, 26, 68, 92, 64, "#5c3a21", 2.5);
  pintarTriangulo(mat, [80, 44], [98, 16], [114, 46], "#c79e65");
  pintarBloco(mat, 80, 46, 36, 52, "#b08956");
  aplicarDithering(mat, 82, 72, 32, 24, "#7f5539", "#b08956", 2);
  pintarElipse(mat, 98, 66, 8, 8, "#14213d");
  pintarElipse(mat, 98, 66, 5, 5, "#48cae4");
  pintarBloco(mat, 95, 63, 2, 2, "#ffffff");

  aplicarContornoPixelArt(mat, "#140b18");
  desenharSombraBase(mat, 64, 121, 35);
  return mat;
}

// ============================================================================
// REGISTRO E RENDERIZAÇÃO NO CANVAS 128x128
// ============================================================================

const GERADORES_SPRITE = {
  kaguya: construirKaguya,
  lyra: construirLyra,
  sylvia: construirSylvia,
  freya: construirFreya,
  noemi: construirNoemi,
  zara: construirZara,
  slime: construirSlime,
  louva: construirLouva,
  dragao: construirDragao
};

const CACHE_MATRIZES = {};

function desenharNoCanvas(canvas, chave) {
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (!CACHE_MATRIZES[chave]) {
    const fn = GERADORES_SPRITE[chave] || construirKaguya;
    CACHE_MATRIZES[chave] = fn();
  }

  const mat = CACHE_MATRIZES[chave];
  for (let y = 0; y < SPRITE_SIZE; y++) {
    for (let x = 0; x < SPRITE_SIZE; x++) {
      const cor = mat[y][x];
      if (cor) {
        ctx.fillStyle = cor;
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }
}