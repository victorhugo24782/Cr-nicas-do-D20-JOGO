// ====== ÁUDIO 8-BIT ======
let somAtivo = true;
const AudioCtx = window.AudioContext || window.webkitAudioContext;
let audioCtx = null;

function tocarSom(tipo) {
  if (!somAtivo) return;
  if (!audioCtx) audioCtx = new AudioCtx();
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
}

function toggleSom() {
  somAtivo = !somAtivo;
  document.getElementById("btn-som").textContent = somAtivo ? "Som: ON" : "Som: OFF";
}

// ====== CATÁLOGO DE PERSONAGENS ======
const POOL_HEROIS = [
  {
    id: "kaguya", nome: "Kaguya", classe: "Maga Astral", rar: "SR", hpMax: 32, bonus: 3,
    skills: [
      { nome: "Bola de Fogo", cd: 8, dmg: 9, tipo: "ataque" },
      { nome: "Raio Arcano", cd: 11, dmg: 15, tipo: "ataque" },
      { nome: "Nevasca", cd: 13, dmg: 21, tipo: "ataque" },
      { nome: "Escudo de Mana", cd: 9, cura: 10, tipo: "cura" }
    ]
  },
  {
    id: "lyra", nome: "Lyra", classe: "Paladina", rar: "SSR", hpMax: 44, bonus: 4,
    skills: [
      { nome: "Corte Solar", cd: 8, dmg: 10, tipo: "ataque" },
      { nome: "Lança da Luz", cd: 11, dmg: 17, tipo: "ataque" },
      { nome: "Julgamento", cd: 14, dmg: 25, tipo: "ataque" },
      { nome: "Cura Divina", cd: 9, cura: 13, tipo: "cura" }
    ]
  },
  {
    id: "sylvia", nome: "Sylvia", classe: "Arqueira", rar: "R", hpMax: 28, bonus: 3,
    skills: [
      { nome: "Flecha Veloz", cd: 7, dmg: 8, tipo: "ataque" },
      { nome: "Chuva de Flechas", cd: 11, dmg: 14, tipo: "ataque" },
      { nome: "Tiro Preciso", cd: 13, dmg: 19, tipo: "ataque" },
      { nome: "Erva Curativa", cd: 10, cura: 9, tipo: "cura" }
    ]
  },
  {
    id: "freya", nome: "Freya", classe: "Valquíria", rar: "SSR", hpMax: 42, bonus: 4,
    skills: [
      { nome: "Investida", cd: 8, dmg: 11, tipo: "ataque" },
      { nome: "Fúria Nórdica", cd: 12, dmg: 20, tipo: "ataque" },
      { nome: "Asas de Guerra", cd: 14, dmg: 26, tipo: "ataque" },
      { nome: "Brilho Vital", cd: 10, cura: 11, tipo: "cura" }
    ]
  },
  {
    id: "noemi", nome: "Noemi", classe: "Sacerdotisa", rar: "R", hpMax: 30, bonus: 2,
    skills: [
      { nome: "Centelha", cd: 8, dmg: 7, tipo: "ataque" },
      { nome: "Luz Sagrada", cd: 11, dmg: 13, tipo: "ataque" },
      { nome: "Prece Menor", cd: 8, cura: 11, tipo: "cura" },
      { nome: "Milagre", cd: 12, cura: 20, tipo: "cura" }
    ]
  },
  {
    id: "zara", nome: "Zara", classe: "Feiticeira", rar: "SR", hpMax: 31, bonus: 3,
    skills: [
      { nome: "Chama Negra", cd: 8, dmg: 10, tipo: "ataque" },
      { nome: "Explosão", cd: 11, dmg: 16, tipo: "ataque" },
      { nome: "Meteoro", cd: 14, dmg: 24, tipo: "ataque" },
      { nome: "Sifão de Vida", cd: 10, cura: 10, tipo: "cura" }
    ]
  }
];

const INIMIGOS = [
  { nome: "Slime Celeste", tipo: "slime", hp: 28, atk: 5, ouro: 45 },
  { nome: "Louva-a-Deus Sombrio", tipo: "louva", hp: 38, atk: 7, ouro: 65 },
  { nome: "Dragão Carmesim", tipo: "dragao", hp: 62, atk: 10, ouro: 120, boss: true }
];

let estado = {
  ouro: 300,
  nivel: 1,
  equipe: [
    { ...POOL_HEROIS[0], hp: POOL_HEROIS[0].hpMax },
    { ...POOL_HEROIS[2], hp: POOL_HEROIS[2].hpMax }
  ],
  idx: 0,
  inimigo: null,
  turno: true
};

const heroiAtual = () => estado.equipe[estado.idx];
const log = (t) => document.getElementById("log").textContent = t;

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
    boss
  };
  estado.turno = true;
}

function travar(v) {
  document.querySelectorAll("#skills-grid button").forEach(b => b.disabled = v);
}

function impacto(canvasId, tremer) {
  const el = document.getElementById(canvasId);
  el.classList.remove("hit-flash");
  void el.offsetWidth;
  el.classList.add("hit-flash");
  if (tremer) {
    const box = document.getElementById("game-box");
    box.classList.remove("shake");
    void box.offsetWidth;
    box.classList.add("shake");
  }
}

function rolarDadoAnimado(val, total, cd, status, cb) {
  const svg = document.getElementById("dado-svg");
  const num = document.getElementById("dado-numero");
  const info = document.getElementById("dado-info");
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

function usarSkill(i) {
  if (!estado.turno) return;
  const h = heroiAtual();
  const s = h.skills[i];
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
      estado.ouro += estado.inimigo.ouro;
      estado.nivel++;
      log(`Vitória! +${estado.inimigo.ouro}G! Próximo andar: ${estado.nivel}...`);
      setTimeout(() => { gerarInimigo(); atualizarUI(); travar(false); }, 1400);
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
  if (d >= 10) {
    h.hp = Math.max(0, h.hp - estado.inimigo.atk);
    impacto("canvas-heroi", true);
    tocarSom("acerto");
    log(`${estado.inimigo.nome} rolou ${d} e causou ${estado.inimigo.atk} de dano!`);
  } else {
    tocarSom("falha");
    log(`${estado.inimigo.nome} rolou ${d} e errou o ataque!`);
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
    const escolhido = pool[Math.floor(Math.random() * pool.length)];
    if (rar === "SSR") temSSR = true;
    estado.equipe.push({ ...escolhido, hp: escolhido.hpMax });

    const card = document.createElement("div");
    card.className = `char-card ${rar.toLowerCase()}`;
    const cv = document.createElement("canvas");
    cv.width = 128;
    cv.height = 128;
    card.appendChild(cv);
    card.insertAdjacentHTML("beforeend", `
      <div class="rar-tag rar-${rar}">${rar}</div>
      <div class="c-nome">${escolhido.nome}</div>
      <div class="c-sub">${escolhido.classe}</div>`);
    box.appendChild(card);
    desenharNoCanvas(cv, escolhido.id, false);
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
      <div class="c-sub">${p.classe}<br>HP ${p.hp}/${p.hpMax}</div>`);
    card.onclick = () => {
      estado.idx = i;
      fecharModal("modal-equipe");
      atualizarUI();
      log(`${p.nome} (${p.classe}) entrou em campo!`);
    };
    lista.appendChild(card);
    desenharNoCanvas(cv, p.id, false);
  });
  document.getElementById("modal-equipe").classList.remove("oculto");
}

function atualizarUI() {
  const h = heroiAtual();
  const ini = estado.inimigo;
  document.getElementById("ouro").textContent = estado.ouro;
  document.getElementById("nivel").textContent = estado.nivel;
  document.getElementById("qtd-herois").textContent = estado.equipe.length;

  desenharNoCanvas(document.getElementById("canvas-heroi"), h.id, false);
  document.getElementById("heroi-nome").textContent = `${h.nome} • ${h.classe}`;
  const hr = document.getElementById("heroi-rar");
  hr.textContent = h.rar;
  hr.className = `rar-tag rar-${h.rar}`;
  document.getElementById("heroi-hp-text").textContent = `${h.hp}/${h.hpMax}`;
  document.getElementById("heroi-hp-fill").style.width = `${(h.hp / h.hpMax) * 100}%`;

  desenharNoCanvas(document.getElementById("canvas-inimigo"), ini.tipo, true);
  document.getElementById("inimigo-nome").textContent = ini.nome;
  document.getElementById("inimigo-hp-text").textContent = `${ini.hp}/${ini.hpMax}`;
  document.getElementById("inimigo-hp-fill").style.width = `${(ini.hp / ini.hpMax) * 100}%`;
  const ti = document.getElementById("inimigo-tag");
  ti.textContent = ini.boss ? "CHEFE" : "INIMIGO";
  ti.className = ini.boss ? "rar-tag rar-SSR" : "rar-tag rar-R";

  const grid = document.getElementById("skills-grid");
  grid.innerHTML = "";
  h.skills.forEach((s, i) => {
    const b = document.createElement("button");
    b.className = "btn";
    b.onclick = () => usarSkill(i);
    const eff = s.tipo === "cura" ? `CURA ${s.cura}` : `DANO ${s.dmg}`;
    b.innerHTML = `<div>${s.nome}<small>${eff} • Bônus D20 +${h.bonus}</small></div><span class="skill-badge">CD ${s.cd}</span>`;
    grid.appendChild(b);
  });
}

gerarInimigo();
atualizarUI();