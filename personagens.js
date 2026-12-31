const PALETA = {
  ".": null,
  "K": "#1a1c2c", // Contorno / Preto
  "W": "#f4f4f4", // Branco
  "S": "#ffcd75", // Ouro / Pele / Luz
  "R": "#b13e53", // Vermelho
  "B": "#3b5dc9", // Azul
  "C": "#41a6f6", // Ciano
  "G": "#38b764", // Verde
  "P": "#5d275d", // Roxo
  "O": "#ef7d57", // Laranja
  "M": "#94b0c2"  // Cinza / Metal
};

// Sprites 16x16 (16 caracteres por linha, 16 linhas)
const SPRITES = {
  guerreiro: [
    "................",
    ".....MMMMMM.....",
    "....MMWWWWMM....",
    "....MKKKKKKM....",
    "....MKSKSKSM....",
    "....MSSSSSSM....",
    ".....MMMMMM...M.",
    "...MMBBBBBBMM.M.",
    "..MBBBRRRRBBMMM.",
    "..MBBBBBBBBBM...",
    "..M.BSSSSSSB....",
    "....BBBBBBBB....",
    "....BBB..BBB....",
    "....MMM..MMM....",
    "...KKKK..KKKK...",
    "................"
  ],
  mago: [
    ".......BB.......",
    "......BBBB......",
    ".....BBBBBB.....",
    "...BBBBSSBBBB...",
    "..BBBBBBBBBBBB..",
    "....KSSSSSSK....",
    "....KSKSKSKK....",
    "....KWWWWWWK..S.",
    "....PPPPPPPP..O.",
    "...PPPPSSPPPP.K.",
    "...PPBBBBBBPP.K.",
    "...PPPPPPPPPP.K.",
    "....PPPPPPPP..K.",
    "....PPP..PPP..K.",
    "....KKK..KKK..K.",
    "................"
  ],
  ladino: [
    "................",
    ".....GGGGGG.....",
    "....GGGGGGGG....",
    "....GKKKKKKG....",
    "....GKSKSKSG....",
    "....GKKKKKKG....",
    ".....GGGGGG.....",
    "...GGGGGGGGGG...",
    "..M.GGSSSSGG.M..",
    "..M.GGGGGGGG.M..",
    "....KKKKKKKK....",
    "....GGG..GGG....",
    "....GGG..GGG....",
    "....KKK..KKK....",
    "...KKKK..KKKK...",
    "................"
  ],
  clerigo: [
    "................",
    ".....SSSSSS.....",
    "....SWWWWWWWS...",
    "....WSSSSSSSW...",
    "....WSKSKSKSW...",
    "....WSSSSSSSW...",
    ".....WWWWWW.....",
    "...WWWWSSWWWW.S.",
    "..WWWWSSSSWWWWS.",
    "..WWWWWWWWWWW.K.",
    "....WWSSSSWW..K.",
    "....WWWWWWWW..K.",
    "....WWW..WWW..K.",
    "....SSS..SSS..K.",
    "...KKKK..KKKK.K.",
    "................"
  ],
  slime: [
    "................",
    "................",
    "................",
    "................",
    "................",
    "......GGGG......",
    "....GGGGGGGG....",
    "...GGWWGGGGGG...",
    "..GGWGGGGGGGGG..",
    "..GGKGGGGGGKGG..",
    "..GGGGGGGGGGGG..",
    "..GGGGKKKKGGGG..",
    "...GGGGGGGGGG...",
    "....GGGGGGGG....",
    "................",
    "................"
  ],
  goblin: [
    "................",
    "..G..GGGGGG..G..",
    "..GGGGGGGGGGGG..",
    "...GGKGGGGKGG...",
    "...GGGGGGGGGG...",
    "....GWWWWWWG....",
    ".....OOOOOO.....",
    "...OOORRRROOO...",
    "..O..OOOOOO..M..",
    "..M..OOOOOO..M..",
    ".....GGGGGG.....",
    "....GGG..GGG....",
    "....OOO..OOO....",
    "....KKK..KKK....",
    "................",
    "................"
  ]
};

const POOL_HEROIS = [
  { id: "guerreiro", nome: "Cavaleiro", hpMax: 28, atk: 6, bonus: 2, especial: "Golpe Forte", cdEsp: 11, dmgEsp: 12, sprite: "guerreiro" },
  { id: "mago", nome: "Mago Arcano", hpMax: 20, atk: 4, bonus: 4, especial: "Bola de Fogo", cdEsp: 12, dmgEsp: 16, sprite: "mago" },
  { id: "ladino", nome: "Ladino", hpMax: 22, atk: 7, bonus: 3, especial: "Ataque Furtivo", cdEsp: 10, dmgEsp: 11, sprite: "ladino" },
  { id: "clerigo", nome: "Clérigo", hpMax: 24, atk: 5, bonus: 3, especial: "Luz Divina", cdEsp: 10, dmgEsp: 10, sprite: "clerigo" }
];

const POOL_INIMIGOS = [
  { nome: "Slime Verde", hpMax: 16, atk: 4, ouro: 25, sprite: "slime" },
  { nome: "Goblin Saqueador", hpMax: 24, atk: 6, ouro: 40, sprite: "goblin" }
];

function desenharSprite(canvasId, nomeSprite) {
  const canvas = document.getElementById(canvasId);
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const matriz = SPRITES[nomeSprite];
  for (let y = 0; y < matriz.length; y++) {
    for (let x = 0; x < matriz[y].length; x++) {
      const cor = PALETA[matriz[y][x]];
      if (cor) {
        ctx.fillStyle = cor;
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }
}
