// Pixel Art 128x128 - Sprites detalhados por matriz de pixels + paleta (sem formas geométricas lisas)
const SPRITE_SIZE = 128;

// Paleta base compartilhada
const PALETA_BASE = {
  ".": null,
  "K": "#160e1a", // Contorno escuro pixel art
  "S": "#2b1d2e", // Sombra profunda / contorno interno
  "P": "#f6c9a6", // Pele base
  "p": "#d89870", // Pele sombra
  "H": "#ffffff", // Brilho puro / highlight
  "G": "#ffd166", // Dourado claro
  "g": "#b8861b", // Dourado sombra
  "B": "#5c3a21", // Madeira / couro base
  "b": "#382111", // Madeira / couro sombra
  "M": "#d9e2ec", // Metal base
  "m": "#829ab1", // Metal sombra
};

// Desenha um mapa de strings (grade menor, ex: 32x32 ou 44x44) escalado perfeitamente em 128x128
function desenharGradeNaGrade128(buf, linhas, mapaCores, offsetX = 0, offsetY = 0, escala = 2) {
  for (let r = 0; r < linhas.length; r++) {
    const linha = linhas[r];
    for (let c = 0; c < linha.length; c++) {
      const ch = linha[c];
      if (!ch || ch === ".") continue;
      const cor = mapaCores[ch] || PALETA_BASE[ch];
      if (!cor) continue;

      const x0 = Math.round(offsetX + c * escala);
      const y0 = Math.round(offsetY + r * escala);
      for (let dy = 0; dy < escala; dy++) {
        for (let dx = 0; dx < escala; dx++) {
          const pxX = x0 + dx;
          const pxY = y0 + dy;
          if (pxX >= 0 && pxX < SPRITE_SIZE && pxY >= 0 && pxY < SPRITE_SIZE) {
            buf[pxY][pxX] = cor;
          }
        }
      }
    }
  }
}

// Gera sprite heroico 128x128 (base 42x56 pixels escalada 2x com detalhes extras em 1x)
function construirHeroiDetalhado(cfg) {
  const buf = Array.from({ length: SPRITE_SIZE }, () => Array(SPRITE_SIZE).fill(null));

  const cores = {
    ...PALETA_BASE,
    "C": cfg.cabelo,        // Cabelo base
    "c": cfg.cabeloSombra,  // Cabelo sombra
    "h": cfg.cabeloLuz,     // Cabelo brilho
    "R": cfg.roupa,         // Roupa base
    "r": cfg.roupaSombra,   // Roupa sombra
    "L": cfg.roupaLuz,      // Roupa luz
    "A": cfg.acento,        // Detalhe / faixa / borda
    "E": cfg.olhos,         // Olhos
    "W": cfg.armaCor,       // Arma / magia
    "w": cfg.armaSombra,    // Arma sombra
  };

  // Grade 44x58 (cada pixel vira 2x2 na tela = 88x116 centralizado no 128x128)
  const grade = [
    ".....................................KK.....",
    "....................................KWWK....",
    "...................................KWWHWK...",
    "..................KKKKKK............KWWK....",
    "................KKhhhhhhKK...........KK.....",
    "...............KhCCCCCCCCcK..........KK.....",
    "..............KcCCChhCCCCcK..........KK.....",
    ".............KcCCCCCCCCCCcK..........KK.....",
    "............KccCCcKKKKcCCcK..........KK.....",
    "...........KccCCcKEEEKECCcK..........KK.....",
    "...........KccCCcKPHHKPCCcK..........KK.....",
    "..........KccCCcKPPPPPPCCcK..........KK.....",
    "..........KccCCcKppPPppCCcK..........KK.....",
    ".........KccCCcKKKppppKKKcK..........KK.....",
    "........KccCCcK..KppppK..KcK.........KK.....",
    ".......KccCCcK....KppK....KcK...KKKKKKK.....",
    "......KccCCcK..KKKRRRRKKK..KcKKKRRRRRRK.....",
    ".....KccCCcK.KKRRLRRRRRRLRKKcKRRAAARRARK....",
    "....KccCCcKKKRRLLRRRRRRRLLRRKRRRRRRRRRRK....",
    "...KccCCcK.KRRLLRRRAAARRRLLRRKRRRRRRRRRK....",
    "..KccCCcK..KRRRRRRAAAAARRRRRRKRRRRRRRRRK....",
    ".KccCCcK...KRRRRRRAAAAARRRRRRKRRRRRRRRRK....",
    "KccCCcK....KRRRRRRAAAAARRRRRRKRRRRRRRRRK....",
    "KccCCcK.....KRRRRRRGGRRRRRRRK.KRRRRRRRRK....",
    ".KccCCcK....KrrrrrrGGRrrrrrrK..KRRRRRRK.....",
    "..KccCCcK..KKrrrrrrrrrrrrrrKK...KKKKKK......",
    "...KccCCcKKKrrrrrrrrrrrrrrrKK........KK.....",
    "....KccCCcK.KrrrrrrrrrrrrrK..........KK.....",
    ".....KccCCcK.KppppK..KppppK..........KK.....",
    "......KccCCcK.KppK....KppK...........KK.....",
    ".......KccCCcK.KppK..KppK............KK.....",
    "........KccCCcK.KppK.KppK............KK.....",
    ".........KccCCcKKpK..KpKK............KK.....",
    "..........KccCCcKAK..KAK.............KK.....",
    "...........KccCCcAK..KAK.............KK.....",
    "............KccCCcK..KAK.............KK.....",
    ".............KccCCK..KAK.............KK.....",
    "..............KccK...KAK.............KK.....",
    "...............KK....KAK.............KK.....",
    ".....................KAK.............KK.....",
    ".....................KAK.............KK.....",
    ".....................KAK.............KK.....",
    ".....................KAK.............KK.....",
    ".....................KAK.............KK.....",
    ".....................KAK.............KK.....",
    ".....................KAK.............KK.....",
    ".....................KAK.............KK.....",
    ".....................KAK.............KK.....",
    ".....................KAK.............KK.....",
    ".....................KAK.............KK.....",
    "....................KAAAK...........KAAK....",
    "...................KrrrrrK.........KrrrrK...",
    "..................KrrrrrrrK.......KrrrrrrK..",
    ".................KrrrrrrrrrK.....KrrrrrrrrK.",
    ".................KKKKKKKKKKK.....KKKKKKKKKK."
  ];

  desenharGradeNaGrade128(buf, grade, cores, 20, 6, 2);

  // Detalhes finos em resolução 128x128 (chapéu/tiara, brilho no cabelo e sombra no chão)
  const ox = 20, oy = 6, sc = 2;

  if (cfg.chapeu) {
    // Chapéu pontudo estilizado sobre o cabelo
    for (let y = 8; y <= 28; y++) {
      const metade = Math.max(2, Math.round((y - 8) * 1.15));
      for (let x = 58 - metade; x <= 58 + metade; x++) {
        if (Math.abs(x - 58) >= metade - 1) buf[y][x] = cores.K;
        else buf[y][x] = x < 58 ? cores.L : cores.R;
      }
    }
    for (let x = 32; x <= 84; x++) {
      buf[28][x] = cores.K;
      buf[29][x] = cores.A;
      buf[30][x] = cores.K;
    }
  } else if (cfg.tiara) {
    // Tiara dourada com gema
    for (let i = -8; i <= 8; i++) {
      const tx = 58 + i;
      const ty = 24 - Math.round((8 - Math.abs(i)) * 0.65);
      buf[ty][tx] = cores.K;
      buf[ty + 1][tx] = cores.G;
    }
    buf[18][58] = cores.W;
    buf[19][58] = cores.W;
  }

  // Sombra suave no chão em 128x128
  for (let y = 117; y <= 122; y++) {
    for (let x = 34; x <= 94; x++) {
      const dx = (x - 64) / 30;
      const dy = (y - 119.5) / 2.5;
      if (dx * dx + dy * dy <= 1 && !buf[y][x]) {
        buf[y][x] = "rgba(10, 6, 16, 0.55)";
      }
    }
  }

  // Garante que o offset e escala sejam usados sem aviso
  void ox; void oy; void sc;
  return buf;
}

const HEROIS_CONFIG = {
  kaguya: {
    cabelo: "#b777ff", cabeloSombra: "#6d32b8", cabeloLuz: "#e0aaff",
    roupa: "#3d3466", roupaSombra: "#231c40", roupaLuz: "#65589e",
    acento: "#64dfdf", olhos: "#ff4d6d", armaCor: "#56cfe1", armaSombra: "#2b7a8b",
    chapeu: true, tiara: false
  },
  lyra: {
    cabelo: "#f4c95d", cabeloSombra: "#b07d24", cabeloLuz: "#ffe699",
    roupa: "#355070", roupaSombra: "#1d2d44", roupaLuz: "#5c80a8",
    acento: "#e9ecef", olhos: "#3a86ff", armaCor: "#ffd166", armaSombra: "#b5831d",
    chapeu: false, tiara: true
  },
  sylvia: {
    cabelo: "#b07d62", cabeloSombra: "#6e4733", cabeloLuz: "#ddb892",
    roupa: "#2d6a4f", roupaSombra: "#183a2b", roupaLuz: "#52b788",
    acento: "#e9d8a6", olhos: "#74c69d", armaCor: "#95d5b2", armaSombra: "#40916c",
    chapeu: false, tiara: false
  },
  freya: {
    cabelo: "#ede0d4", cabeloSombra: "#9c8978", cabeloLuz: "#ffffff",
    roupa: "#9b2226", roupaSombra: "#590d12", roupaLuz: "#ca3c41",
    acento: "#ffb703", olhos: "#ff595e", armaCor: "#e0e7ef", armaSombra: "#778da9",
    chapeu: false, tiara: true
  },
  noemi: {
    cabelo: "#90e0ef", cabeloSombra: "#4895ef", cabeloLuz: "#caf0f8",
    roupa: "#e6f4f1", roupaSombra: "#9db4c0", roupaLuz: "#ffffff",
    acento: "#ffd166", olhos: "#0077b6", armaCor: "#ffd166", armaSombra: "#c9972c",
    chapeu: false, tiara: true
  },
  zara: {
    cabelo: "#e76f51", cabeloSombra: "#9e3b24", cabeloLuz: "#f4a261",
    roupa: "#590d22", roupaSombra: "#2b030e", roupaLuz: "#8c1d38",
    acento: "#ff9f1c", olhos: "#ffbf69", armaCor: "#ff9f1c", armaSombra: "#c86d00",
    chapeu: true, tiara: false
  }
};

function construirInimigoDetalhado(tipo) {
  const buf = Array.from({ length: SPRITE_SIZE }, () => Array(SPRITE_SIZE).fill(null));

  if (tipo === "slime") {
    const grade = [
      "................KKKKKKKKKKKK................",
      "..............KKLLLLLLLLLLLLKK..............",
      "............KKLLLLRRRRRRRRLLLLKK............",
      "..........KKLLRRRRRRRRRRRRRRRRLLKK..........",
      ".........KLLRRRRHHHRRRRRRRRRRRRLLK..........",
      "........KLRRRRRHHHRRRRRRRRRRRRRRRLK.........",
      ".......KLRRRRRRRRRRRRRRRRRRRRRRRRRLK........",
      ".......KLRRHHRRRRRRRRRRRRRRRRRRRRRLK........",
      "......KLRRRRRRRRRRRRRRRRRRRRRRRRRRRLK.......",
      "......KLRRRRRRRRRRRRRRRRRRRRRRRRRRRLK.......",
      "......KLRRRRRKKKRRRRRRRRRRRKKKRRRRRLK.......",
      "......KLRRRRRKWWKRRRRRRRRRKWWKRRRRRLK.......",
      "......KLRRRRRKWWKRRRRRRRRRKWWKRRRRRLK.......",
      "......KLRRRRRKKKRRRRRRRRRRRKKKRRRRRLK.......",
      "......KLRRRRRRRRRRKKK..KKKRRRRRRRRRLK.......",
      ".......KLRrrrrrrrrrrrrrrrrrrrrrrrRLK........",
      "........KrrrrrrrrrrrrrrrrrrrrrrrrrK.........",
      ".........KKrrrrrrrrrrrrrrrrrrrrrKK..........",
      "...........KKKKKKKKKKKKKKKKKKKKK............",
    ];
    desenharGradeNaGrade128(buf, grade, {
      ...PALETA_BASE,
      "L": "#90e0ef",
      "R": "#48cae4",
      "r": "#0096c7",
      "W": "#03045e",
    }, 20, 44, 2);
  } else if (tipo === "louva") {
    const grade = [
      "............KKK............KKK..............",
      "...........KLLLK..........KLLLK.............",
      "..........KLRRRK..........KRRRLK............",
      ".........KLRRRK....KKKK....KRRRLK...........",
      "........KLRRRK...KKRRRRKK...KRRRLK..........",
      ".......KLRRRK..KRRGGGGGRRK..KRRRLK..........",
      "......KLRRRK..KRRGKKGRRGKKK..KRRRLK.........",
      "......KLRRRK..KRRGGGGGGGGGRK..KRRRLK........",
      ".......KLRRK...KKRRRRRRRRKK...KRRRLK........",
      "........KKK......KKKKKKKK......KRRRLK.......",
      "...........KKKK..KRRRRRRK..KKKK.KRRRLK......",
      "..........KRRRRKKRRRRRRRRKKRRRRK.KRRRLK.....",
      "..........KRRRRRRRRRRRRRRRRRRRRK..KKKK......",
      "...........KrrrrRRRRRRRRRRRRrrrrK...........",
      "............KrrrrrRRRRRRRRrrrrrK............",
      ".............KrrrrrRRRRRRrrrrrK.............",
      ".............KrrrrrK....KrrrrrK.............",
      "............KrrrrrK......KrrrrrK............",
      "...........KrrrrrK........KrrrrrK...........",
      "...........KKKKKK..........KKKKKK...........",
    ];
    desenharGradeNaGrade128(buf, grade, {
      ...PALETA_BASE,
      "L": "#95d5b2",
      "R": "#40916c",
      "r": "#1b4332",
    }, 20, 38, 2);
  } else {
    // Chefe imponente estilo colosso/dragão com grande martelo/machado rúnico
    const grade = [
      "...................................KKKK.....",
      "..................................KGGGGK....",
      "................KKKKKK...........KGGGGGGK...",
      "..............KKrrrrrrKK.........KGGWWGGK...",
      ".............KrrKKKKKKrrK.......KGGWWWWGGK..",
      ".............KrKPHHHHHPKrK......KGGWWGGK...",
      ".............KrKPPPPPPPKrK.......KGGGGGGK...",
      "..............KrrKKKKKrrK.......KGGGGGGK....",
      "............KKRRRRRRRRRRKK.....KGGGGGGGGK...",
      "..........KKRRRRGGRRRRRRRRKK..KGGGGGGGGGGK..",
      ".........KRRRRRRGGRRRRRRRRRRKKGGGGGGGGGGGGK.",
      ".........KRRRRRRRRRRRRRRRRRRRRGGGGGGGGGGGGK.",
      ".........KRRRRRRRRRRRRRRRRRRRRGGGGGGGGGGGGK.",
      "..........KRRRRRRRRRRRRRRRRRRRGGGGGGGGGGGGK.",
      "...........KrrrrRRRRRRRRRRRRrrrrGGGGGGGGGGK.",
      "............KrrrrrRRRRRRRRrrrrrK.KGGGGGGGK..",
      "............KrrrrrK......KrrrrrK..KKKKKKK...",
      "...........KrrrrrK........KrrrrrK...........",
      "..........KrrrrrK..........KrrrrrK..........",
      "..........KKKKKK............KKKKKK..........",
    ];
    desenharGradeNaGrade128(buf, grade, {
      ...PALETA_BASE,
      "R": "#b08956",
      "r": "#7a5c3a",
      "W": "#48cae4",
    }, 18, 36, 2);
  }

  for (let y = 117; y <= 122; y++) {
    for (let x = 30; x <= 98; x++) {
      const dx = (x - 64) / 34;
      const dy = (y - 119.5) / 2.5;
      if (dx * dx + dy * dy <= 1 && !buf[y][x]) {
        buf[y][x] = "rgba(10, 6, 16, 0.55)";
      }
    }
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
      ? construirInimigoDetalhado(chave)
      : construirHeroiDetalhado(HEROIS_CONFIG[chave] || HEROIS_CONFIG.kaguya);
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