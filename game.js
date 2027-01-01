// ====== ÁUDIO 8-BIT ======
let somAtivo = true;
const AudioCtx = window.AudioContext || window.webkitAudioContext;
let audioCtx = null;

function tocarSom(tipo) {
  if (!somAtivo || !AudioCtx) return;
  try {
    if (!audioCtx) audioCtx = new AudioCtx();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    const t = audioCtx.currentTime;

    if (tipo === "dado") {
      osc.type = "square";
      osc.frequency.setValueAtTime(240, t);
      osc.frequency.exponentialRampToValueAtTime(520, t + 0.12);
      gain.gain.setValueAtTime(0.06, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.13);
      osc.start(t);
      osc.stop(t + 0.13);
    } else if (tipo === "critico") {
      osc.type = "square";
      osc.frequency.setValueAtTime(523, t);
      osc.frequency.setValueAtTime(659, t + 0.07);
      osc.frequency.setValueAtTime(784, t + 0.14);
      gain.gain.setValueAtTime(0.1, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.32);
      osc.start(t);
      osc.stop(t + 0.32);
    } else if (tipo === "acerto") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(190, t);
      osc.frequency.exponentialRampToValueAtTime(65, t + 0.16);
      gain.gain.setValueAtTime(0.14, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
      osc.start(t);
      osc.stop(t + 0.18);
    } else if (tipo === "cura") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(380, t);
      osc.frequency.exponentialRampToValueAtTime(780, t + 0.25);
      gain.gain.setValueAtTime(0.12, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.27);
      osc.start(t);
      osc.stop(t + 0.27);
    } else {
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(170, t);
      osc.frequency.linearRampToValueAtTime(90, t + 0.22);
      gain.gain.setValueAtTime(0.08, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
      osc.start(t);
      osc.stop(t + 0.24);
    }
  } catch (_) {}
}

function toggleSom() {
  somAtivo = !somAtivo;
  const btn = document.getElementById("btn-som");
  if (btn) btn.textContent = somAtivo ? "Som: ON" : "Som: OFF";
}

// ====== CATÁLOGO DE PERSONAGENS (ÁRVORE DE 6 HABILIDADES POR HERÓI) ======
const POOL_HEROIS = [
  {
    id: "kaguya", nome: "Kaguya", classe: "Maga Astral", rar: "SR", hpMax: 32, bonus: 3,
    arvore: [
      { id: "k1", nome: "Bola de Fogo", cd: 8, dmg: 9, tipo: "ataque", reqNv: 1, custoSp: 0, inicial: true },
      { id: "k2", nome: "Escudo de Mana", cd: 9, cura: 10, tipo: "cura", reqNv: 1, custoSp: 0, inicial: true },
      { id: "k3", nome: "Raio Arcano", cd: 11, dmg: 15, tipo: "ataque", reqNv: 2, custoSp: 1 },
      { id: "k4", nome: "Nevasca", cd: 13, dmg: 21, tipo: "ataque", reqNv: 3, custoSp: 1 },
      { id: "k5", nome: "Bênção Lunar", cd: 10, cura: 16, tipo: "cura", reqNv: 4, custoSp: 2 },
      { id: "k6", nome: "Supernova", cd: 15, dmg: 30, tipo: "ataque", reqNv: 5, custoSp: 2 }
    ]
  },
  {
    id: "lyra", nome: "Lyra", classe: "Paladina", rar: "SSR", hpMax: 44, bonus: 4,
    arvore: [
      { id: "l1", nome: "Corte Solar", cd: 8, dmg: 10, tipo: "ataque", reqNv: 1, custoSp: 0, inicial: true },
      { id: "l2", nome: "Cura Divina", cd: 9, cura: 13, tipo: "cura", reqNv: 1, custoSp: 0, inicial: true },
      { id: "l3", nome: "Lança da Luz", cd: 11, dmg: 17, tipo: "ataque", reqNv: 2, custoSp: 1 },
      { id: "l4", nome: "Julgamento", cd: 14, dmg: 25, tipo: "ataque", reqNv: 3, custoSp: 1 },
      { id: "l5", nome: "Égide Real", cd: 10, cura: 19, tipo: "cura", reqNv: 4, custoSp: 2 },
      { id: "l6", nome: "Fúria da Aurora", cd: 15, dmg: 32, tipo: "ataque", reqNv: 5, custoSp: 2 }
    ]
  },
  {
    id: "sylvia", nome: "Sylvia", classe: "Arqueira", rar: "R", hpMax: 28, bonus: 3,
    arvore: [
      { id: "s1", nome: "Flecha Veloz", cd: 7, dmg: 8, tipo: "ataque", reqNv: 1, custoSp: 0, inicial: true },
      { id: "s2", nome: "Erva Curativa", cd: 10, cura: 9, tipo: "cura", reqNv: 1, custoSp: 0, inicial: true },
      { id: "s3", nome: "Chuva de Flechas", cd: 11, dmg: 14, tipo: "ataque", reqNv: 2, custoSp: 1 },
      { id: "s4", nome: "Tiro Preciso", cd: 13, dmg: 19, tipo: "ataque", reqNv: 3, custoSp: 1 },
      { id: "s5", nome: "Orvalho da Mata", cd: 9, cura: 15, tipo: "cura", reqNv: 4, custoSp: 2 },
      { id: "s6", nome: "Tempestade Verde", cd: 14, dmg: 27, tipo: "ataque", reqNv: 5, custoSp: 2 }
    ]
  },
  {
    id: "freya", nome: "Freya", classe: "Valquíria", rar: "SSR", hpMax: 42, bonus: 4,
    arvore: [
      { id: "f1", nome: "Investida", cd: 8, dmg: 11, tipo: "ataque", reqNv: 1, custoSp: 0, inicial: true },
      { id: "f2", nome: "Brilho Vital", cd: 10, cura: 11, tipo: "cura", reqNv: 1, custoSp: 0, inicial: true },
      { id: "f3", nome: "Fúria Nórdica", cd: 12, dmg: 20, tipo: "ataque", reqNv: 2, custoSp: 1 },
      { id: "f4", nome: "Asas de Guerra", cd: 14, dmg: 26, tipo: "ataque", reqNv: 3, custoSp: 1 },
      { id: "f5", nome: "Vigor de Valhala", cd: 10, cura: 18, tipo: "cura", reqNv: 4, custoSp: 2 },
      { id: "f6", nome: "Lâmina do Céu", cd: 15, dmg: 33, tipo: "ataque", reqNv: 5, custoSp: 2 }
    ]
  },
  {
    id: "noemi", nome: "Noemi", classe: "Sacerdotisa", rar: "R", hpMax: 30, bonus: 2,
    arvore: [
      { id: "n1", nome: "Centelha", cd: 8, dmg: 7, tipo: "ataque", reqNv: 1, custoSp: 0, inicial: true },
      { id: "n2", nome: "Prece Menor", cd: 8, cura: 11, tipo: "cura", reqNv: 1, custoSp: 0, inicial: true },
      { id: "n3", nome: "Luz Sagrada", cd: 11, dmg: 13, tipo: "ataque", reqNv: 2, custoSp: 1 },
      { id: "n4", nome: "Milagre", cd: 12, cura: 20, tipo: "cura", reqNv: 3, custoSp: 1 },
      { id: "n5", nome: "Pilar de Fé", cd: 12, dmg: 19, tipo: "ataque", reqNv: 4, custoSp: 2 },
      { id: "n6", nome: "Redenção", cd: 11, cura: 28, tipo: "cura", reqNv: 5, custoSp: 2 }
    ]
  },
  {
    id: "zara", nome: "Zara", classe: "Feiticeira", rar: "SR", hpMax: 31, bonus: 3,
    arvore: [
      { id: "z1", nome: "Chama Negra", cd: 8, dmg: 10, tipo: "ataque", reqNv: 1, custoSp: 0, inicial: true },
      { id: "z2", nome: "Sifão de Vida", cd: 10, cura: 10, tipo: "cura", reqNv: 1, custoSp: 0, inicial: true },
      { id: "z3", nome: "Explosão", cd: 11, dmg: 16, tipo: "ataque", reqNv: 2, custoSp: 1 },
      { id: "z4", nome: "Meteoro", cd: 14, dmg: 24, tipo: "ataque", reqNv: 3, custoSp: 1 },
      { id: "z5", nome: "Brasa Eterna", cd: 10, cura: 16, tipo: "cura", reqNv: 4, custoSp: 2 },
      { id: "z6", nome: "Inferno Astral", cd: 15, dmg: 31, tipo: "ataque", reqNv: 5, custoSp: 2 }
    ]
  }
];

function instanciarHeroi(base) {
  const desbloqueadas = base.arvore.filter(s => s.inicial).map(s => s.id);
  const equipadas = base.arvore.filter(s => s.inicial).slice(0, 4).map(s => s.id);
  return {
    id: base.id,
    nome: base.nome,
    classe: base.classe,
    rar: base.rar,
    nv: 1,
    xp: 0,
    xpProx: 30,
    sp: 1,
    hpMax: base.hpMax,
    hp: base.hpMax,
    bonus: base.bonus,
    arvore: base.arvore.map(s => ({ ...s })),
    desbloqueadas,
    equipadas
  };
}

function getSkillsEquipadas(heroi) {
  const lista = heroi.equipadas
    .map(idSkill => heroi.arvore.find(s => s.id === idSkill))
    .filter(Boolean);
  if (lista.length > 0) return lista;
  return heroi.arvore.slice(0, 2);
}

const INIMIGOS = [
  { nome: "Slime Celeste", tipo: "slime", hp: 28, atk: 5, ouro: 45, xp: 18 },
  { nome: "Louva-a-Deus Sombrio", tipo: "louva", hp: 38, atk: 7, ouro: 65, xp: 26 },
  { nome: "Dragão Carmesim", tipo: "dragao", hp: 62, atk: 10, ouro: 120, xp: 45, boss: true }
];

let estado = {
  ouro: 300,
  nivel: 1,
  equipe: [
    instanciarHeroi(POOL_HEROIS[0]),
    instanciarHeroi(POOL_HEROIS[2])
  ],
  idx: 0,
  inimigo: null,
  turno: true
};

const heroiAtual = () => estado.equipe[estado.idx];
const log = (t) => {
  const el = document.getElementById("log");
  if (el) el.textContent = t;
};

// Render seguro com fallback caso o sprites.js não tenha carregado a função
function renderSpriteSeguro(canvas, chave) {
  if (!canvas) return;
  if (typeof desenharNoCanvas === "function") {
    try {
      desenharNoCanvas(canvas, chave);
      return;
    } catch (_) {}
  }
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = false;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = chave === "slime" ? "#00b4d8" : "#b57edc";
  ctx.fillRect(36, 36, 56, 68);
}

function gerarInimigo() {
  const boss = estado.nivel % 3 === 0;
  const base = boss ? INIMIGOS[2] : INIMIGOS[Math.floor(Math.random() * 2)];
  const esc = 1 + (estado.nivel - 1) * 0.16;
  estado.inimigo = {
    nome: `${base.nome} Nv.${estado.nivel}`,
    tipo: base.tipo,
    hpMax: Math.round(base.hp * esc),
    hp: Math.round(base.hp * esc),
    atk: Math.round(base.atk * esc),
    ouro: Math.round(base.ouro * esc),
    xp: Math.round(base.xp * (1 + (estado.nivel - 1) * 0.2)),
    boss
  };
  estado.turno = true;
}

function travar(v) {
  document.querySelectorAll("#skills-grid button").forEach(b => b.disabled = v);
}

function impacto(canvasId, tremer) {
  const el = document.getElementById(canvasId);
  if (el) {
    el.classList.remove("hit-flash");
    void el.offsetWidth;
    el.classList.add("hit-flash");
  }
  if (tremer) {
    const box = document.getElementById("game-box");
    if (box) {
      box.classList.remove("shake");
      void box.offsetWidth;
      box.classList.add("shake");
    }
  }
}

function rolarDadoAnimado(val, total, cd, status, cb) {
  const svg = document.getElementById("dado-svg");
  const num = document.getElementById("dado-numero");
  const info = document.getElementById("dado-info");
  if (!svg || !num || !info) return cb();

  svg.classList.remove("girando", "critico", "falha");
  void svg.offsetWidth;
  svg.classList.add("girando");
  tocarSom("dado");
  let i = 0;
  const int = setInterval(() => {
    num.textContent = Math.floor(Math.random() * 20) + 1;
    if (++i >= 9) {
      clearInterval(int);
      num.textContent = val;
      if (val === 20) svg.classList.add("critico");
      if (val === 1) svg.classList.add("falha");
      info.textContent = `D20: ${val} | TOT: ${total} (CD ${cd}) ${status}`;
      cb();
    }
  }, 60);
}

function rolarDadoInimigoAnimado(val, cb) {
  const svg = document.getElementById("dado-inimigo-svg");
  const num = document.getElementById("dado-inimigo-numero");
  const info = document.getElementById("dado-info");
  if (!svg || !num || !info) return cb();

  svg.classList.remove("girando", "critico", "falha");
  void svg.offsetWidth;
  svg.classList.add("girando");
  tocarSom("dado");
  let i = 0;
  const int = setInterval(() => {
    num.textContent = Math.floor(Math.random() * 20) + 1;
    if (++i >= 9) {
      clearInterval(int);
      num.textContent = val;
      if (val === 20) svg.classList.add("critico");
      if (val === 1) svg.classList.add("falha");
      info.textContent = `INIMIGO D20 PRETO: ${val} ${val >= 10 ? "ACERTO!" : "ERROU"}`;
      cb();
    }
  }, 60);
}

function ganharXp(heroi, qtdXp) {
  heroi.xp += qtdXp;
  let subiu = false;
  while (heroi.xp >= heroi.xpProx) {
    heroi.xp -= heroi.xpProx;
    heroi.nv += 1;
    heroi.xpProx = Math.round(heroi.xpProx * 1.35);
    heroi.sp += 1;
    heroi.hpMax += 6;
    heroi.hp = heroi.hpMax;
    if (heroi.nv % 2 === 0) heroi.bonus += 1;
    subiu = true;
  }
  return subiu;
}

function usarSkill(i) {
  if (!estado.turno) return;
  const h = heroiAtual();
  const equipadas = getSkillsEquipadas(h);
  const s = equipadas[i];
  if (!s) return;

  const d = Math.floor(Math.random() * 20) + 1;
  const tot = d + h.bonus;
  estado.turno = false;
  travar(true);

  const ok = d === 20 || (d !== 1 && tot >= s.cd);
  const st = d === 20 ? "CRÍTICO!" : d === 1 ? "FALHA!" : ok ? "ACERTO!" : "ERROU";

  rolarDadoAnimado(d, tot, s.cd, st, () => {
    if (ok) {
      if (s.tipo === "cura") {
        const val = d === 20 ? s.cura * 2 : s.cura;
        h.hp = Math.min(h.hpMax, h.hp + val);
        tocarSom("cura");
        log(`${h.nome} usou ${s.nome} e recuperou ${val} de HP!`);
      } else {
        const val = d === 20 ? s.dmg * 2 : s.dmg;
        estado.inimigo.hp = Math.max(0, estado.inimigo.hp - val);
        impacto("canvas-inimigo", d === 20 || val >= 16);
        tocarSom(d === 20 ? "critico" : "acerto");
        log(`${h.nome} usou ${s.nome} e causou ${val} de dano!`);
      }
    } else {
      tocarSom("falha");
      log(`${h.nome} falhou em ${s.nome} (tirou ${tot}, precisava de CD ${s.cd}).`);
    }
    atualizarUI();

    if (estado.inimigo.hp <= 0) {
      const ouroGanho = estado.inimigo.ouro;
      const xpGanho = estado.inimigo.xp;
      estado.ouro += ouroGanho;
      estado.nivel++;
      const subiu = ganharXp(h, xpGanho);
      log(
        subiu
          ? `Vitória! +${ouroGanho}G e +${xpGanho} XP! ${h.nome} subiu para o Nv.${h.nv} (+1 SP)!`
          : `Vitória! +${ouroGanho}G e +${xpGanho} XP! Próximo andar: ${estado.nivel}...`
      );
      atualizarUI();
      setTimeout(() => { gerarInimigo(); atualizarUI(); travar(false); }, 1500);
    } else {
      setTimeout(turnoInimigo, 950);
    }
  });
}

function tentarFugir() {
  if (!estado.turno) return;
  const h = heroiAtual();
  const d = Math.floor(Math.random() * 20) + 1;
  const tot = d + h.bonus;
  estado.turno = false;
  travar(true);
  rolarDadoAnimado(d, tot, 13, tot >= 13 || d === 20 ? "FUGIU!" : "PRESO!", () => {
    if (tot >= 13 || d === 20) {
      log(`${h.nome} escapou! Novo inimigo à frente.`);
      gerarInimigo();
      atualizarUI();
      travar(false);
    } else {
      tocarSom("falha");
      log(`A fuga falhou!`);
      setTimeout(turnoInimigo, 900);
    }
  });
}

function turnoInimigo() {
  const h = heroiAtual();
  const d = Math.floor(Math.random() * 20) + 1;
  rolarDadoInimigoAnimado(d, () => {
    if (d >= 10) {
      const mult = d === 20 ? 1.5 : 1;
      const dano = Math.max(1, Math.round(estado.inimigo.atk * mult));
      h.hp = Math.max(0, h.hp - dano);
      impacto("canvas-heroi", true);
      tocarSom(d === 20 ? "critico" : "acerto");
      log(`${estado.inimigo.nome} tirou ${d} no D20 preto e causou ${dano} de dano!`);
    } else {
      tocarSom("falha");
      log(`${estado.inimigo.nome} tirou ${d} no D20 preto e errou o ataque!`);
    }
    atualizarUI();
    if (h.hp <= 0) {
      log(`${h.nome} caiu! Equipe restaurada no Andar 1.`);
      estado.nivel = 1;
      estado.equipe.forEach(p => p.hp = p.hpMax);
      gerarInimigo();
      atualizarUI();
    }
    estado.turno = true;
    travar(false);
  });
}

// ====== ÁRVORE DE HABILIDADES E EQUIPAR ======
function abrirArvore() {
  const h = heroiAtual();
  const lista = document.getElementById("arvore-lista");
  document.getElementById("arvore-titulo").textContent = `Árvore de Habilidades • ${h.nome}`;
  document.getElementById("arvore-sub").textContent =
    `NV. ${h.nv} • SP DISPONÍVEIS: ${h.sp} • EQUIPADAS: ${h.equipadas.length}/4`;
  lista.innerHTML = "";

  h.arvore.forEach(sk => {
    const desbloq = h.desbloqueadas.includes(sk.id);
    const equip = h.equipadas.includes(sk.id);
    const podeAprender = !desbloq && h.nv >= sk.reqNv && h.sp >= sk.custoSp;

    const card = document.createElement("div");
    card.className = `node-card ${equip ? "equipada" : desbloq ? "desbloqueada" : "bloqueada"}`;

    const poderTxt = sk.tipo === "cura" ? `CURA ${sk.cura}` : `DANO ${sk.dmg}`;
    const statusTxt = !desbloq
      ? `Req: Nv.${sk.reqNv} &bull; Custo: ${sk.custoSp} SP`
      : equip
      ? `EQUIPADA NA BATALHA`
      : `DESBLOQUEADA (Não equipada)`;

    const btn = document.createElement("button");
    btn.className = "btn node-btn";

    if (!desbloq) {
      btn.textContent = podeAprender ? `Aprender (${sk.custoSp} SP)` : `Bloqueada (Nv.${sk.reqNv})`;
      btn.disabled = !podeAprender;
      btn.onclick = () => {
        h.sp -= sk.custoSp;
        h.desbloqueadas.push(sk.id);
        if (h.equipadas.length < 4) h.equipadas.push(sk.id);
        tocarSom("critico");
        log(`${h.nome} aprendeu ${sk.nome}!`);
        atualizarUI();
        abrirArvore();
      };
    } else if (equip) {
      btn.textContent = "Desequipar";
      btn.disabled = h.equipadas.length <= 1;
      btn.onclick = () => {
        h.equipadas = h.equipadas.filter(id => id !== sk.id);
        tocarSom("dado");
        atualizarUI();
        abrirArvore();
      };
    } else {
      btn.textContent = "Equipar";
      btn.disabled = h.equipadas.length >= 4;
      btn.onclick = () => {
        h.equipadas.push(sk.id);
        tocarSom("cura");
        atualizarUI();
        abrirArvore();
      };
    }

    card.innerHTML = `
      <div>
        <div class="node-topo">
          <span class="node-nome">${sk.nome}</span>
          <span class="skill-badge">CD ${sk.cd}</span>
        </div>
        <div class="node-req">${poderTxt} &bull; ${statusTxt}</div>
      </div>
    `;
    card.appendChild(btn);
    lista.appendChild(card);
  });

  document.getElementById("modal-arvore").classList.remove("oculto");
}

// ====== GACHA ======
function abrirGacha() { document.getElementById("modal-gacha").classList.remove("oculto"); }
function fecharModal(id) { document.getElementById(id).classList.add("oculto"); }

function invocar(qtd) {
  const custo = qtd === 5 ? 220 : 50;
  if (estado.ouro < custo) {
    log(`Ouro insuficiente! Precisa de ${custo}G.`);
    tocarSom("falha");
    return;
  }
  estado.ouro -= custo;
  const box = document.getElementById("gacha-resultados");
  box.innerHTML = "";
  let temSSR = false;

  for (let i = 0; i < qtd; i++) {
    const r = Math.random();
    const rar = r < 0.12 ? "SSR" : r < 0.45 ? "SR" : "R";
    const pool = POOL_HEROIS.filter(p => p.rar === rar);
    const baseEscolhido = pool[Math.floor(Math.random() * pool.length)];
    const novoHeroi = instanciarHeroi(baseEscolhido);
    if (rar === "SSR") temSSR = true;
    estado.equipe.push(novoHeroi);

    const card = document.createElement("div");
    card.className = `char-card ${rar.toLowerCase()}`;
    const cv = document.createElement("canvas");
    cv.width = 128;
    cv.height = 128;
    card.appendChild(cv);
    card.insertAdjacentHTML("beforeend", `
      <div class="rar-tag rar-${rar}">${rar}</div>
      <div class="c-nome">${novoHeroi.nome}</div>
      <div class="c-sub">${novoHeroi.classe}</div>`);
    box.appendChild(card);
    renderSpriteSeguro(cv, novoHeroi.id);
  }

  tocarSom(temSSR ? "critico" : "cura");
  atualizarUI();
}

function abrirEquipe() {
  const lista = document.getElementById("lista-equipe");
  lista.innerHTML = "";
  estado.equipe.forEach((p, i) => {
    const card = document.createElement("div");
    card.className = `char-card ${p.rar.toLowerCase()} ${i === estado.idx ? "ativo" : ""}`;
    const cv = document.createElement("canvas");
    cv.width = 128;
    cv.height = 128;
    card.appendChild(cv);
    card.insertAdjacentHTML("beforeend", `
      <div class="rar-tag rar-${p.rar}">${p.rar}</div>
      <div class="c-nome">${p.nome}</div>
      <div class="c-sub">NV.${p.nv} &bull; ${p.classe}<br>HP ${p.hp}/${p.hpMax}</div>`);
    card.onclick = () => {
      estado.idx = i;
      fecharModal("modal-equipe");
      atualizarUI();
      log(`${p.nome} (Nv.${p.nv} • ${p.classe}) entrou em campo!`);
    };
    lista.appendChild(card);
    renderSpriteSeguro(cv, p.id);
  });
  document.getElementById("modal-equipe").classList.remove("oculto");
}

function atualizarUI() {
  const h = heroiAtual();
  const ini = estado.inimigo;
  if (!h || !ini) return;

  document.getElementById("ouro").textContent = estado.ouro;
  document.getElementById("nivel").textContent = estado.nivel;
  document.getElementById("qtd-herois").textContent = estado.equipe.length;
  document.getElementById("sp-badge").textContent = `${h.sp} SP`;

  renderSpriteSeguro(document.getElementById("canvas-heroi"), h.id);
  document.getElementById("heroi-nome").textContent = `${h.nome} • ${h.classe}`;
  document.getElementById("heroi-lvl-xp").textContent = `NV. ${h.nv} • XP ${h.xp}/${h.xpProx} • SP: ${h.sp}`;
  const hr = document.getElementById("heroi-rar");
  hr.textContent = h.rar;
  hr.className = `rar-tag rar-${h.rar}`;
  document.getElementById("heroi-hp-text").textContent = `${h.hp}/${h.hpMax}`;
  document.getElementById("heroi-hp-fill").style.width = `${Math.max(0, Math.min(100, (h.hp / h.hpMax) * 100))}%`;

  renderSpriteSeguro(document.getElementById("canvas-inimigo"), ini.tipo);
  document.getElementById("inimigo-nome").textContent = ini.nome;
  document.getElementById("inimigo-hp-text").textContent = `${ini.hp}/${ini.hpMax}`;
  document.getElementById("inimigo-hp-fill").style.width = `${Math.max(0, Math.min(100, (ini.hp / ini.hpMax) * 100))}%`;
  const ti = document.getElementById("inimigo-tag");
  ti.textContent = ini.boss ? "CHEFE" : "INIMIGO";
  ti.className = ini.boss ? "rar-tag rar-SSR" : "rar-tag rar-R";

  const grid = document.getElementById("skills-grid");
  if (grid) {
    grid.innerHTML = "";
    const equipadas = getSkillsEquipadas(h);
    equipadas.forEach((s, i) => {
      const b = document.createElement("button");
      b.className = "btn";
      b.disabled = !estado.turno;
      b.onclick = () => usarSkill(i);
      const eff = s.tipo === "cura" ? `CURA ${s.cura}` : `DANO ${s.dmg}`;
      b.innerHTML = `<div>${s.nome}<small>${eff} • Bônus D20 +${h.bonus}</small></div><span class="skill-badge">CD ${s.cd}</span>`;
      grid.appendChild(b);
    });
  }
}

window.addEventListener("DOMContentLoaded", () => {
  gerarInimigo();
  atualizarUI();
});
if (document.readyState !== "loading") {
  gerarInimigo();
  atualizarUI();
}