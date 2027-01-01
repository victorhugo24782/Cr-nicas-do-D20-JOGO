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

// ====== ATRIBUTOS E ÁRVORE RAMIFICADA (12 PODERES POR HERÓI) ======
const LISTA_ATRIBUTOS = ["FOR", "CON", "AGI", "DES", "INT", "FdV", "PER", "SOC"];

function criarArvorePadrao(prefixo, atkBase, attrAtk, curaAttr) {
  return [
    // Ramo 1: Ofensivo (x: 18%, y: 74 -> 52 -> 30 -> 12)
    { id: `${prefixo}1`, ramo: "OFENSIVO", x: 18, y: 74, nome: "Golpe Inicial", desc: "Ataque direto rápido para abrir a guarda do inimigo.", cd: 8, dmg: atkBase, tipo: "ataque", atributoDado: attrAtk, reqNv: 1, custoSp: 0, inicial: true },
    { id: `${prefixo}2`, ramo: "OFENSIVO", x: 14, y: 52, nome: "Corte Duplo", desc: "Sequência ágil que pressiona o alvo com força.", cd: 10, dmg: atkBase + 5, tipo: "ataque", atributoDado: attrAtk, reqNv: 1, custoSp: 1, reqId: `${prefixo}1` },
    { id: `${prefixo}3`, ramo: "OFENSIVO", x: 24, y: 31, nome: "Impacto Brutal", desc: "Golpe pesado que exige firmeza e precisão.", cd: 12, dmg: atkBase + 11, tipo: "ataque", atributoDado: attrAtk, reqNv: 2, custoSp: 1, reqId: `${prefixo}2` },
    { id: `${prefixo}4`, ramo: "OFENSIVO", x: 18, y: 12, nome: "Execução Suprema", desc: "Técnica máxima do ramo ofensivo com alto impacto.", cd: 14, dmg: atkBase + 18, tipo: "ataque", atributoDado: attrAtk, reqNv: 4, custoSp: 2, reqId: `${prefixo}3` },

    // Ramo 2: Místico / Cura (x: 50%, y: 76 -> 54 -> 32 -> 12)
    { id: `${prefixo}5`, ramo: "MÍSTICO", x: 50, y: 76, nome: "Pulso Restaurador", desc: "Canaliza energia vital rolando D6 + bônus para curar.", cd: 9, curaD6: 1, tipo: "cura", atributoDado: curaAttr, reqNv: 1, custoSp: 0, inicial: true },
    { id: `${prefixo}6`, ramo: "MÍSTICO", x: 44, y: 54, nome: "Chama Arcana", desc: "Descarga concentrada guiada pela mente do conjurador.", cd: 10, dmg: atkBase + 4, tipo: "ataque", atributoDado: "INT", reqNv: 1, custoSp: 1, reqId: `${prefixo}5` },
    { id: `${prefixo}7`, ramo: "MÍSTICO", x: 56, y: 33, nome: "Maré de Luz", desc: "Rola 2 dados D6 de cura para recuperar fôlego em apuros.", cd: 11, curaD6: 2, tipo: "cura", atributoDado: curaAttr, reqNv: 2, custoSp: 1, reqId: `${prefixo}6` },
    { id: `${prefixo}8`, ramo: "MÍSTICO", x: 50, y: 12, nome: "Cataclisma Astral", desc: "Libera uma explosão arcana devastadora.", cd: 15, dmg: atkBase + 19, tipo: "ataque", atributoDado: "INT", reqNv: 4, custoSp: 2, reqId: `${prefixo}7` },

    // Ramo 3: Tático / Agilidade (x: 82%, y: 74 -> 52 -> 30 -> 12)
    { id: `${prefixo}9`, ramo: "TÁTICO", x: 82, y: 74, nome: "Estocada Ágil", desc: "Golpe preciso mirando aberturas do oponente.", cd: 8, dmg: atkBase + 1, tipo: "ataque", atributoDado: "DES", reqNv: 1, custoSp: 1 },
    { id: `${prefixo}10`, ramo: "TÁTICO", x: 86, y: 52, nome: "Fôlego Renovado", desc: "Recupera vitalidade rolando D6 com apoio de percepção.", cd: 10, curaD6: 1, tipo: "cura", atributoDado: "PER", reqNv: 2, custoSp: 1, reqId: `${prefixo}9` },
    { id: `${prefixo}11`, ramo: "TÁTICO", x: 76, y: 31, nome: "Rajada Certeira", desc: "Série rápida de golpes com alta chance de acerto técnico.", cd: 12, dmg: atkBase + 10, tipo: "ataque", atributoDado: "AGI", reqNv: 3, custoSp: 1, reqId: `${prefixo}10` },
    { id: `${prefixo}12`, ramo: "TÁTICO", x: 82, y: 12, nome: "Tempestade Final", desc: "Golpe fulminante que encerra sequências táticas.", cd: 14, dmg: atkBase + 17, tipo: "ataque", atributoDado: "DES", reqNv: 4, custoSp: 2, reqId: `${prefixo}11` }
  ];
}

const POOL_HEROIS = [
  {
    id: "kaguya", nome: "Kaguya", raca: "Astral", tipoHeroi: "Arcanista", sexo: "Fem.", idade: 19,
    busca: "Estrelas Perdidas", comportamento: "Serena", virtudesDefeitos: "Virtude: Clarividência • Defeito: Distração",
    classe: "Maga Astral", rar: "SR", hpMax: 32,
    atributos: { FOR: 1, CON: 2, AGI: 3, DES: 2, INT: 5, FdV: 4, PER: 3, SOC: 2 },
    arvore: criarArvorePadrao("k", 9, "INT", "FdV")
  },
  {
    id: "lyra", nome: "Lyra", raca: "Humana", tipoHeroi: "Guardiã", sexo: "Fem.", idade: 22,
    busca: "Juramento da Luz", comportamento: "Protetora", virtudesDefeitos: "Virtude: Coragem • Defeito: Teimosia",
    classe: "Paladina", rar: "SSR", hpMax: 44,
    atributos: { FOR: 4, CON: 4, AGI: 2, DES: 2, INT: 2, FdV: 5, PER: 3, SOC: 4 },
    arvore: criarArvorePadrao("l", 10, "FOR", "FdV")
  },
  {
    id: "sylvia", nome: "Sylvia", raca: "Elfa", tipoHeroi: "Batedora", sexo: "Fem.", idade: 24,
    busca: "Trilha das Folhas", comportamento: "Cautelosa", virtudesDefeitos: "Virtude: Precisão • Defeito: Impaciência",
    classe: "Arqueira", rar: "R", hpMax: 28,
    atributos: { FOR: 2, CON: 2, AGI: 5, DES: 5, INT: 2, FdV: 3, PER: 4, SOC: 2 },
    arvore: criarArvorePadrao("s", 8, "DES", "PER")
  },
  {
    id: "freya", nome: "Freya", raca: "Nórdica", tipoHeroi: "Vanguarda", sexo: "Fem.", idade: 25,
    busca: "Glória de Valhala", comportamento: "Impulsiva", virtudesDefeitos: "Virtude: Bravura • Defeito: Orgulho",
    classe: "Valquíria", rar: "SSR", hpMax: 42,
    atributos: { FOR: 5, CON: 4, AGI: 4, DES: 3, INT: 1, FdV: 4, PER: 3, SOC: 2 },
    arvore: criarArvorePadrao("f", 11, "FOR", "FdV")
  },
  {
    id: "noemi", nome: "Noemi", raca: "Humana", tipoHeroi: "Clériga", sexo: "Fem.", idade: 21,
    busca: "Cura da Névoa", comportamento: "Compassiva", virtudesDefeitos: "Virtude: Empatia • Defeito: Ingenuidade",
    classe: "Sacerdotisa", rar: "R", hpMax: 30,
    atributos: { FOR: 1, CON: 3, AGI: 2, DES: 2, INT: 3, FdV: 5, PER: 5, SOC: 4 },
    arvore: criarArvorePadrao("n", 7, "FdV", "FdV")
  },
  {
    id: "zara", nome: "Zara", raca: "Dracônica", tipoHeroi: "Conjuradora", sexo: "Fem.", idade: 23,
    busca: "Brasa Ancestral", comportamento: "Ousada", virtudesDefeitos: "Virtude: Determinação • Defeito: Temperamento",
    classe: "Feiticeira", rar: "SR", hpMax: 31,
    atributos: { FOR: 2, CON: 3, AGI: 3, DES: 3, INT: 5, FdV: 3, PER: 3, SOC: 3 },
    arvore: criarArvorePadrao("z", 10, "INT", "FdV")
  }
];

function modAtributo(heroi, attr) {
  const val = (heroi.atributos && heroi.atributos[attr]) || 1;
  return Math.max(0, val - 1);
}

function bonusSkill(heroi, skill) {
  const attr = skill.atributoDado || "FOR";
  return modAtributo(heroi, attr) + (heroi.bonusExtra || 0);
}

function estadoSaudeRotulo(heroi) {
  const pct = heroi.hp / Math.max(1, heroi.hpMax);
  if (pct <= 0) return "MORRIBUNDO (-3)";
  if (pct <= 0.25) return "FERRIDO (-2)";
  if (pct <= 0.55) return "MACHUCADO (-1)";
  if (pct < 1) return "ESCORIADO (0)";
  return "SAUDÁVEL (0)";
}

function rolarD6(qtd = 1) {
  const rolagens = [];
  let soma = 0;
  for (let i = 0; i < qtd; i++) {
    const r = Math.floor(Math.random() * 6) + 1;
    rolagens.push(r);
    soma += r;
  }
  return { soma, rolagens };
}

function instanciarHeroi(base) {
  const desbloqueadas = base.arvore.filter(s => s.inicial).map(s => s.id);
  const equipadas = base.arvore.filter(s => s.inicial).slice(0, 4).map(s => s.id);
  return {
    id: base.id,
    nome: base.nome,
    raca: base.raca,
    tipoHeroi: base.tipoHeroi,
    sexo: base.sexo,
    idade: base.idade,
    busca: base.busca,
    comportamento: base.comportamento,
    virtudesDefeitos: base.virtudesDefeitos,
    classe: base.classe,
    rar: base.rar,
    nv: 1,
    xp: 0,
    xpProx: 30,
    pe: 10,
    sp: 2,
    hpMax: base.hpMax,
    hp: base.hpMax,
    atributos: { ...base.atributos },
    bonusExtra: 0,
    arvore: base.arvore.map(s => ({ ...s })),
    desbloqueadas,
    equipadas,
    noSelecionadoId: base.arvore[0]?.id || null
  };
}

function getSkillsEquipadas(heroi) {
  const lista = heroi.equipadas
    .map(idSkill => heroi.arvore.find(s => s.id === idSkill))
    .filter(Boolean);
  return lista.length > 0 ? lista : heroi.arvore.slice(0, 2);
}

// ====== 20 EVENTOS VARIADOS ======
const CATALOGO_EVENTOS = [
  {
    id: "loja_viajante",
    titulo: "Loja do Viajante",
    desc: "Um mercador ambulante acende uma lanterna no corredor. Ele vende suprimentos para a sua jornada.",
    opcoes: [
      { texto: "Poção de Vida (+15 HP • 45G)", acao: (st) => {
        if (st.ouro < 45) return "Ouro insuficiente (precisa de 45G).";
        st.ouro -= 45;
        const h = heroiAtual();
        h.hp = Math.min(h.hpMax, h.hp + 15);
        return `${h.nome} recuperou 15 HP!`;
      }},
      { texto: "Amuleto de Sorte (+1 Bônus Dados • 70G)", acao: (st) => {
        if (st.ouro < 70) return "Ouro insuficiente (precisa de 70G).";
        st.ouro -= 70;
        const h = heroiAtual();
        h.bonusExtra = (h.bonusExtra || 0) + 1;
        return `${h.nome} ganhou +1 de bônus permanente nos dados!`;
      }},
      { texto: "Apenas agradecer e seguir", acao: () => "Você seguiu viagem sem gastar ouro." }
    ]
  },
  {
    id: "santuario_cura",
    titulo: "Santuário da Aurora",
    desc: "Uma fonte cristalina emana luz suave e restaura o fôlego de quem se aproxima.",
    opcoes: [
      { texto: "Beber da fonte (Rola D6 + FdV de cura)", acao: (st, done) => {
        const h = heroiAtual();
        const d6 = rolarD6(1);
        const cura = d6.soma + modAtributo(h, "FdV");
        rolarD6Animado(d6.rolagens, cura, () => {
          h.hp = Math.min(h.hpMax, h.hp + cura);
          done(`${h.nome} rolou D6 [${d6.soma}] + FdV e curou ${cura} HP!`);
        });
        return null;
      }},
      { texto: "Deixar 20G de oferenda (+25 XP)", acao: (st) => {
        if (st.ouro < 20) return "Sem 20G para oferenda.";
        st.ouro -= 20;
        const h = heroiAtual();
        ganharXp(h, 25);
        return `${h.nome} recebeu +25 XP da bênção do santuário!`;
      }}
    ]
  },
  {
    id: "bau_armadilha",
    titulo: "Baú Trancado com Runas",
    desc: "Um baú reforçado guarda tesouros, mas runas antigas podem disparar se você errar o teste.",
    atributoTeste: "FOR",
    cdTeste: 11,
    opcoes: [
      { texto: "Forçar fechadura (D20 + FOR, CD 11)", acao: (st) => {
        const h = heroiAtual();
        const d20 = Math.floor(Math.random() * 20) + 1;
        const tot = d20 + modAtributo(h, "FOR") + (h.bonusExtra || 0);
        if (d20 === 20 || (d20 !== 1 && tot >= 11)) {
          st.ouro += 75;
          return `Sucesso (${tot} vs CD 11)! Você abriu o baú e achou +75G!`;
        }
        h.hp = Math.max(1, h.hp - 6);
        return `Falhou (${tot} vs CD 11)! Uma agulha venenosa causou 6 de dano.`;
      }},
      { texto: "Decifrar runas (D20 + INT, CD 11)", acao: (st) => {
        const h = heroiAtual();
        const d20 = Math.floor(Math.random() * 20) + 1;
        const tot = d20 + modAtributo(h, "INT") + (h.bonusExtra || 0);
        if (d20 === 20 || (d20 !== 1 && tot >= 11)) {
          ganharXp(h, 30);
          st.ouro += 40;
          return `Runas desativadas (${tot})! +40G e +30 XP para ${h.nome}!`;
        }
        h.hp = Math.max(1, h.hp - 5);
        return `A runa estalou (${tot}) e causou 5 de dano.`;
      }},
      { texto: "Ignorar o baú", acao: () => "Você passou direto pelo baú." }
    ]
  },
  {
    id: "fuga_beco",
    titulo: "Atalho Após a Fuga",
    desc: "Ao fugir do combate, você encontrou um desvio estreito com uma escolha rápida.",
    atributoTeste: "DES",
    cdTeste: 10,
    opcoes: [
      { texto: "Vasculhar destroços (D20 + DES, CD 10)", acao: (st) => {
        const h = heroiAtual();
        const d20 = Math.floor(Math.random() * 20) + 1;
        const tot = d20 + modAtributo(h, "DES");
        if (tot >= 10 || d20 === 20) {
          st.ouro += 50;
          return `Ágil (${tot})! Você pegou +50G no atalho.`;
        }
        return `Nada encontrado (${tot}) antes de sair do atalho.`;
      }},
      { texto: "Recuperar fôlego (Rola D6 de cura)", acao: (st, done) => {
        const h = heroiAtual();
        const d6 = rolarD6(1);
        rolarD6Animado(d6.rolagens, d6.soma, () => {
          h.hp = Math.min(h.hpMax, h.hp + d6.soma);
          done(`${h.nome} descansou no atalho e recuperou ${d6.soma} HP (D6: ${d6.soma}).`);
        });
        return null;
      }}
    ]
  },
  {
    id: "pedra_sabedoria",
    titulo: "Monólito das Estrelas",
    desc: "Símbolos brilhantes gravados na pedra reagem à sua mente.",
    atributoTeste: "PER",
    cdTeste: 12,
    opcoes: [
      { texto: "Tocar o monólito (D20 + PER, CD 12)", acao: () => {
        const h = heroiAtual();
        const d20 = Math.floor(Math.random() * 20) + 1;
        const tot = d20 + modAtributo(h, "PER");
        if (tot >= 12 || d20 === 20) {
          h.sp += 1;
          return `Iluminação (${tot})! ${h.nome} ganhou +1 SP!`;
        }
        ganharXp(h, 15);
        return `A pedra vibrou (${tot}) e concedeu +15 XP.`;
      }},
      { texto: "Seguir em frente", acao: () => "Você deixou o monólito para trás." }
    ]
  },
  {
    id: "ferreiro_errante",
    titulo: "Bigorna Abandonada",
    desc: "Há uma forja ainda morna ao lado do caminho.",
    opcoes: [
      { texto: "Afiar arma (35G -> +1 FOR permanente)", acao: (st) => {
        if (st.ouro < 35) return "Ouro insuficiente (precisa de 35G).";
        st.ouro -= 35;
        const h = heroiAtual();
        h.atributos.FOR += 1;
        return `${h.nome} aumentou FOR para ${h.atributos.FOR}!`;
      }},
      { texto: "Ajustar passos (35G -> +1 DES permanente)", acao: (st) => {
        if (st.ouro < 35) return "Ouro insuficiente (precisa de 35G).";
        st.ouro -= 35;
        const h = heroiAtual();
        h.atributos.DES += 1;
        return `${h.nome} aumentou DES para ${h.atributos.DES}!`;
      }},
      { texto: "Não mexer na forja", acao: () => "Você seguiu em frente." }
    ]
  },
  {
    id: "cogumelo_brilhante",
    titulo: "Bosque de Cogumelos",
    desc: "Cogumelos azulados crescem em círculo no chão úmido.",
    opcoes: [
      { texto: "Comer um cogumelo (Rola D6: 1-2 dano, 3-6 cura)", acao: (st, done) => {
        const h = heroiAtual();
        const d6 = rolarD6(1);
        const cura = d6.soma <= 2 ? 0 : d6.soma * 2;
        rolarD6Animado(d6.rolagens, cura, () => {
          if (d6.soma <= 2) {
            h.hp = Math.max(1, h.hp - 5);
            done(`D6 [${d6.soma}]: O cogumelo era amargo! -5 HP.`);
          } else {
            h.hp = Math.min(h.hpMax, h.hp + cura);
            done(`D6 [${d6.soma}]: Delicioso! ${h.nome} recuperou ${cura} HP!`);
          }
        });
        return null;
      }},
      { texto: "Colher esporos (Ganha +30G)", acao: (st) => {
        st.ouro += 30;
        return "Você colheu esporos raros e vendeu por +30G!";
      }}
    ]
  },
  {
    id: "espiritos_travessos",
    titulo: "Espíritos do Andar",
    desc: "Pequenas luzes flutuantes propõem um jogo rápido de sorte.",
    atributoTeste: "SOC",
    cdTeste: 11,
    opcoes: [
      { texto: "Negociar/apostar 30G (D20 + SOC, CD 11)", acao: (st) => {
        if (st.ouro < 30) return "Precisa de 30G para apostar.";
        st.ouro -= 30;
        const h = heroiAtual();
        const d20 = Math.floor(Math.random() * 20) + 1;
        const tot = d20 + modAtributo(h, "SOC");
        if (tot >= 11) {
          st.ouro += 75;
          return `Total ${tot} (D20 ${d20})! Você ganhou 75G dos espíritos!`;
        }
        return `Total ${tot} (D20 ${d20})! Os espíritos riram e ficaram com os 30G.`;
      }},
      { texto: "Recusar a aposta", acao: () => "Os espíritos desapareceram no ar." }
    ]
  },
  {
    id: "ponte_estreita",
    titulo: "Ponte Sobre o Abismo",
    desc: "Tábuas antigas rangem sobre uma fenda profunda.",
    atributoTeste: "AGI",
    cdTeste: 10,
    opcoes: [
      { texto: "Atravessar correndo (D20 + AGI, CD 10)", acao: () => {
        const h = heroiAtual();
        const d20 = Math.floor(Math.random() * 20) + 1;
        const tot = d20 + modAtributo(h, "AGI");
        if (tot >= 10) {
          ganharXp(h, 20);
          return `Atravessou com segurança (${tot})! +20 XP.`;
        }
        h.hp = Math.max(1, h.hp - 7);
        return `Escorregou (${tot}) e sofreu 7 de dano!`;
      }},
      { texto: "Seguir com calma (+10 HP)", acao: () => {
        const h = heroiAtual();
        h.hp = Math.min(h.hpMax, h.hp + 10);
        return `${h.nome} descansou antes de cruzar (+10 HP).`;
      }}
    ]
  },
  {
    id: "grimorio_caido",
    titulo: "Grimório Esquecido",
    desc: "Um livro de capa roxa está aberto sobre um pedestal.",
    opcoes: [
      { texto: "Ler o capítulo arcano (+1 INT permanente)", acao: () => {
        const h = heroiAtual();
        h.atributos.INT += 1;
        return `${h.nome} absorveu conhecimento (+1 INT)!`;
      }},
      { texto: "Ler a prece serena (+1 FdV permanente)", acao: () => {
        const h = heroiAtual();
        h.atributos.FdV += 1;
        return `${h.nome} ganhou força de vontade (+1 FdV)!`;
      }}
    ]
  },
  {
    id: "acampamento_rapido",
    titulo: "Fogueira de Descanso",
    desc: "Alguém deixou lenha seca e uma panela quente.",
    opcoes: [
      { texto: "Fazer refeição (+30% HP máx)", acao: () => {
        const h = heroiAtual();
        const cura = Math.max(8, Math.round(h.hpMax * 0.3));
        h.hp = Math.min(h.hpMax, h.hp + cura);
        return `${h.nome} recuperou ${cura} HP na fogueira!`;
      }},
      { texto: "Treinar golpes (+25 XP)", acao: () => {
        const h = heroiAtual();
        ganharXp(h, 25);
        return `${h.nome} treinou junto à fogueira (+25 XP)!`;
      }}
    ]
  },
  {
    id: "espelho_sombras",
    titulo: "Espelho das Sombras",
    desc: "Seu reflexo no espelho sorri por conta própria.",
    atributoTeste: "INT",
    cdTeste: 12,
    opcoes: [
      { texto: "Encarar o reflexo (D20 + INT, CD 12)", acao: (st) => {
        const h = heroiAtual();
        const d20 = Math.floor(Math.random() * 20) + 1;
        const tot = d20 + modAtributo(h, "INT");
        if (tot >= 12) {
          st.ouro += 65;
          return `Reflexo domado (${tot})! Ganhou +65G.`;
        }
        h.hp = Math.max(1, h.hp - 6);
        return `O reflexo atacou (${tot}) e causou 6 de dano.`;
      }},
      { texto: "Cobrir o espelho", acao: () => "Você cobriu o espelho e seguiu viagem." }
    ]
  },
  {
    id: "caravana_perdida",
    titulo: "Baú de Suprimentos",
    desc: "Restos de uma caravana mostram caixas com moedas e ervas.",
    opcoes: [
      { texto: "Pegar moedas (+55G)", acao: (st) => {
        st.ouro += 55;
        return "Você recolheu +55G entre os suprimentos.";
      }},
      { texto: "Pegar ervas medicinais (Rola D6 + 4 de cura)", acao: (st, done) => {
        const h = heroiAtual();
        const d6 = rolarD6(1);
        const cura = d6.soma + 4;
        rolarD6Animado(d6.rolagens, cura, () => {
          h.hp = Math.min(h.hpMax, h.hp + cura);
          done(`D6 [${d6.soma}] + 4: ${h.nome} recuperou ${cura} HP!`);
        });
        return null;
      }}
    ]
  },
  {
    id: "vento_encantado",
    titulo: "Corrente de Vento",
    desc: "Uma brisa leve sopra pelas paredes carregando energia.",
    opcoes: [
      { texto: "Aproveitar o impulso (+20 XP e +20G)", acao: (st) => {
        st.ouro += 20;
        const h = heroiAtual();
        ganharXp(h, 20);
        return `${h.nome} ganhou +20G e +20 XP com o vento favorável!`;
      }},
      { texto: "Seguir em frente", acao: () => "O vento soprou e você seguiu." }
    ]
  },
  {
    id: "estatuas_gemeas",
    titulo: "Estátuas Gêmeas",
    desc: "Duas estátuas seguram uma lâmina e um cálice.",
    opcoes: [
      { texto: "Tocar a lâmina (+22 XP)", acao: () => {
        const h = heroiAtual();
        ganharXp(h, 22);
        return `A lâmina brilhou! ${h.nome} ganhou +22 XP.`;
      }},
      { texto: "Tocar o cálice (Cura 12 HP)", acao: () => {
        const h = heroiAtual();
        h.hp = Math.min(h.hpMax, h.hp + 12);
        return `O cálice verteu água pura: +12 HP para ${h.nome}!`;
      }}
    ]
  },
  {
    id: "armadilha_piso",
    titulo: "Lajota Suspeita",
    desc: "Uma lajota no chão parece afundar levemente.",
    atributoTeste: "DES",
    cdTeste: 9,
    opcoes: [
      { texto: "Saltar por cima (D20 + DES, CD 9)", acao: () => {
        const h = heroiAtual();
        const d20 = Math.floor(Math.random() * 20) + 1;
        const tot = d20 + modAtributo(h, "DES");
        if (tot >= 9) return `Salto limpo (${tot})! Nenhuma armadilha disparou.`;
        h.hp = Math.max(1, h.hp - 5);
        return `Dardos atingiram ${h.nome} (${tot}) por 5 de dano!`;
      }},
      { texto: "Desarmar com cuidado (D20 + INT, CD 10)", acao: (st) => {
        const h = heroiAtual();
        const d20 = Math.floor(Math.random() * 20) + 1;
        const tot = d20 + modAtributo(h, "INT");
        if (tot >= 10) {
          st.ouro += 35;
          return `Armadilha desarmada (${tot})! Você tirou +35G do mecanismo.`;
        }
        h.hp = Math.max(1, h.hp - 4);
        return `Falhou (${tot}) e levou 4 de dano.`;
      }}
    ]
  },
  {
    id: "mercador_sombras",
    titulo: "Troca Arriscada",
    desc: "Uma figura encapuzada oferece poder em troca de ouro.",
    opcoes: [
      { texto: "Pagar 60G por +1 SP", acao: (st) => {
        if (st.ouro < 60) return "Precisa de 60G para essa troca.";
        st.ouro -= 60;
        const h = heroiAtual();
        h.sp += 1;
        return `${h.nome} ganhou +1 SP!`;
      }},
      { texto: "Afastar-se", acao: () => "Você recusou a oferta." }
    ]
  },
  {
    id: "cristal_ressonante",
    titulo: "Cristal Ressonante",
    desc: "Um cristal flutua emitindo um som calmo.",
    opcoes: [
      { texto: "Sintonizar energia (Rola D6 + FdV de cura)", acao: (st, done) => {
        const h = heroiAtual();
        const d6 = rolarD6(1);
        const cura = d6.soma + modAtributo(h, "FdV");
        rolarD6Animado(d6.rolagens, cura, () => {
          h.hp = Math.min(h.hpMax, h.hp + cura);
          done(`Cristal ressoou (D6 ${d6.soma} + FdV): +${cura} HP!`);
        });
        return null;
      }},
      { texto: "Coletar lasca brilhante (+45G)", acao: (st) => {
        st.ouro += 45;
        return "Você guardou uma lasca valiosa (+45G).";
      }}
    ]
  },
  {
    id: "eco_antigo",
    titulo: "Eco do Calabouço",
    desc: "Uma voz distante parece guiar quem ouve com atenção.",
    atributoTeste: "PER",
    cdTeste: 10,
    opcoes: [
      { texto: "Ouvir o eco (D20 + PER, CD 10)", acao: () => {
        const h = heroiAtual();
        const d20 = Math.floor(Math.random() * 20) + 1;
        const tot = d20 + modAtributo(h, "PER");
        if (tot >= 10) {
          ganharXp(h, 28);
          return `Eco claro (${tot})! ${h.nome} ganhou +28 XP.`;
        }
        return `O eco se perdeu no vento (${tot}).`;
      }},
      { texto: "Continuar andando", acao: () => "Você seguiu em frente." }
    ]
  },
  {
    id: "tesouro_escondido",
    titulo: "Fenda Secreta",
    desc: "Atrás de uma pedra solta há um pequeno esconderijo.",
    opcoes: [
      { texto: "Pegar o tesouro (+60G)", acao: (st) => {
        st.ouro += 60;
        return "Você encontrou +60G escondidos na fenda!";
      }},
      { texto: "Descansar um pouco (+8 HP e +15 XP)", acao: () => {
        const h = heroiAtual();
        h.hp = Math.min(h.hpMax, h.hp + 8);
        ganharXp(h, 15);
        return `${h.nome} recuperou 8 HP e ganhou +15 XP!`;
      }}
    ]
  }
];

const INIMIGOS = [
  { nome: "Slime Celeste", tipo: "slime", hp: 28, atk: 5, ouro: 45, xp: 18 },
  { nome: "Louva-a-Deus Sombrio", tipo: "louva", hp: 38, atk: 7, ouro: 65, xp: 26 },
  { nome: "Dragão Carmesim", tipo: "dragao", hp: 62, atk: 10, ouro: 120, xp: 45, boss: true }
];

let estado = {
  jogoIniciado: false,
  ouro: 300,
  nivel: 1,
  equipe: [],
  idx: 0,
  inimigo: null,
  turno: true,
  filaEventos: []
};

const heroiAtual = () => estado.equipe[estado.idx];
const log = (t) => {
  const el = document.getElementById("log");
  if (el) el.textContent = t;
};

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

// ====== ESTILOS DA FICHA RPG, ÁRVORE RAMIFICADA E DADO D6 ======
function garantirEstilosRPG() {
  if (document.getElementById("estilo-ficha-rpg")) return;
  const style = document.createElement("style");
  style.id = "estilo-ficha-rpg";
  style.textContent = `
    @keyframes giroD6Cura {
      0% { transform: rotate(0deg) scale(1); }
      25% { transform: rotate(-18deg) scale(1.12); }
      50% { transform: rotate(18deg) scale(1.16); }
      75% { transform: rotate(-10deg) scale(1.08); }
      100% { transform: rotate(0deg) scale(1); }
    }
    .d6-animando {
      animation: giroD6Cura 0.55s ease-in-out infinite;
    }
    .ficha-rpg-folha {
      background: linear-gradient(180deg, #f3ead3 0%, #e4d4b0 100%);
      color: #241911;
      border: 2px solid #5c3d24;
      border-radius: 10px;
      padding: 12px;
      box-shadow: 0 6px 18px rgba(0,0,0,0.45), inset 0 0 0 1px rgba(92,61,36,0.25);
      display: flex;
      flex-direction: column;
      gap: 10px;
      min-width: 0;
      overflow: hidden;
      font-family: Georgia, "Times New Roman", serif;
    }
    .ficha-rpg-folha * {
      box-sizing: border-box;
      min-width: 0;
    }
    .ficha-rpg-topo {
      display: grid;
      grid-template-columns: 74px minmax(0, 1fr);
      gap: 10px;
      align-items: center;
      border-bottom: 1.5px solid #6e4a2c;
      padding-bottom: 8px;
    }
    .ficha-rpg-cab-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 4px 8px;
      font-size: 11px;
      line-height: 1.35;
      overflow-wrap: anywhere;
    }
    .ficha-rpg-corpo {
      display: grid;
      grid-template-columns: minmax(96px, 108px) minmax(0, 1fr);
      gap: 10px;
      align-items: start;
    }
    .ficha-rpg-attrs {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .ficha-rpg-attr-linha {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 4px;
      background: rgba(92, 61, 36, 0.12);
      border: 1px solid rgba(92, 61, 36, 0.35);
      border-radius: 5px;
      padding: 3px 6px;
      font-size: 11px;
      white-space: nowrap;
    }
    .ficha-rpg-attr-destaque {
      background: rgba(25, 118, 210, 0.22);
      border-color: #1565c0;
      font-weight: bold;
    }
    .ficha-rpg-centro {
      display: flex;
      flex-direction: column;
      gap: 7px;
      min-width: 0;
    }
    .ficha-rpg-pv-box {
      background: rgba(255,255,255,0.6);
      border: 1.5px solid #5c3d24;
      border-radius: 8px;
      padding: 7px 8px;
      text-align: center;
      overflow-wrap: anywhere;
    }
    .ficha-rpg-livro {
      background: rgba(255, 250, 238, 0.78);
      border: 1px solid #6e4a2c;
      border-radius: 6px;
      padding: 7px 8px;
      font-size: 11px;
      line-height: 1.4;
      overflow-wrap: anywhere;
    }
    .ficha-rpg-btn {
      background: #3b2616;
      color: #f8efd8;
      border: 1px solid #ffd166;
      border-radius: 6px;
      padding: 8px 10px;
      font-weight: bold;
      cursor: pointer;
      width: 100%;
      font-size: 12px;
    }
    .ficha-rpg-btn:hover {
      background: #543720;
    }
    #lista-equipe, #gacha-resultados, #grid-selecao-inicial {
      display: grid !important;
      grid-template-columns: repeat(auto-fit, minmax(310px, 1fr)) !important;
      gap: 14px !important;
      align-items: start;
    }
    .arvore-layout {
      display: grid;
      grid-template-columns: minmax(240px, 300px) minmax(0, 1fr);
      gap: 14px;
      align-items: start;
    }
    @media (max-width: 780px) {
      .arvore-layout {
        grid-template-columns: 1fr;
      }
    }
    .arvore-mapa {
      position: relative;
      height: 430px;
      background: radial-gradient(circle at 50% 50%, #1d2642 0%, #0d1221 100%);
      border: 1.5px solid #4cc9f0;
      border-radius: 10px;
      overflow: hidden;
    }
    .arvore-ramo-label {
      position: absolute;
      bottom: 8px;
      font-size: 10px;
      letter-spacing: 0.7px;
      color: #90e0ef;
      font-weight: bold;
      transform: translateX(-50%);
      pointer-events: none;
    }
    .arvore-no-btn {
      position: absolute;
      transform: translate(-50%, -50%);
      width: 44px;
      height: 44px;
      border-radius: 50%;
      border: 2px solid #8d99ae;
      background: #161d31;
      color: #fff;
      font-size: 11px;
      font-weight: bold;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 2;
      transition: transform 0.14s ease, border-color 0.14s ease;
    }
    .arvore-no-btn:hover {
      transform: translate(-50%, -50%) scale(1.1);
    }
    .arvore-no-btn.desbloqueado {
      border-color: #4cc9f0;
      background: #1b3b5c;
    }
    .arvore-no-btn.equipado {
      border-color: #ffd166;
      background: #2b4c3f;
      box-shadow: 0 0 12px rgba(255, 209, 102, 0.55);
    }
    .arvore-no-btn.selecionado {
      outline: 3px solid #ffffff;
    }
    .arvore-inspetor {
      background: #13192b;
      border: 1.5px solid #3f4e75;
      border-radius: 10px;
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      color: #f1f5f9;
    }
  `;
  document.head.appendChild(style);
}

// ====== DADO D6 AZUL ANIMADO PARA CURA ======
function garantirModalD6() {
  garantirEstilosRPG();
  if (document.getElementById("modal-d6-cura")) return;
  const box = document.createElement("div");
  box.id = "modal-d6-cura";
  box.style.cssText = `
    position:fixed;right:18px;bottom:18px;z-index:9996;
    background:#131b33;border:2px solid #4cc9f0;border-radius:12px;
    padding:12px 14px;display:none;align-items:center;gap:12px;
    box-shadow:0 10px 28px rgba(0,0,0,0.65);color:#fff;
  `;
  box.innerHTML = `
    <div id="d6-cubo-visual" style="
      width:54px;height:54px;border-radius:11px;
      background:radial-gradient(circle at 28% 24%, #64b5f6 0%, #1976d2 48%, #0d2b6b 100%);
      border:2px solid #90caf9;display:flex;align-items:center;justify-content:center;
      font-size:24px;font-weight:800;color:#ffffff;text-shadow:0 2px 4px rgba(0,0,0,0.7);
      user-select:none;
    ">6</div>
    <div>
      <div style="font-size:11px;letter-spacing:0.6px;color:#90caf9;font-weight:bold;">DADO D6 • CURA</div>
      <div id="d6-detalhe-texto" style="font-size:13px;font-weight:600;margin-top:2px;">Rolando D6...</div>
    </div>
  `;
  document.body.appendChild(box);
}

function rolarD6Animado(rolagens, totalCura, aoConcluir) {
  garantirModalD6();
  const modal = document.getElementById("modal-d6-cura");
  const cubo = document.getElementById("d6-cubo-visual");
  const detalhe = document.getElementById("d6-detalhe-texto");

  modal.style.display = "flex";
  cubo.classList.add("d6-animando");
  detalhe.textContent = "Rolando dado de cura...";
  tocarSom("dado");

  let passos = 0;
  const timer = setInterval(() => {
    cubo.textContent = String(Math.floor(Math.random() * 6) + 1);
    passos++;
    if (passos >= 9) {
      clearInterval(timer);
      cubo.classList.remove("d6-animando");
      const ultimo = rolagens[rolagens.length - 1] || 6;
      cubo.textContent = String(ultimo);
      detalhe.textContent = `D6: [${rolagens.join(" + ")}] • Total: +${totalCura} HP`;
      tocarSom("cura");
      setTimeout(() => {
        modal.style.display = "none";
        if (typeof aoConcluir === "function") aoConcluir();
      }, 750);
    }
  }, 65);
}

// ====== FICHA NO ESTILO PERGAMINHO / LIVRO DE RPG ======
function criarFichaPergaminho(heroi, opcoes = {}) {
  garantirEstilosRPG();
  const folha = document.createElement("div");
  folha.className = "ficha-rpg-folha";
  if (opcoes.ativo) {
    folha.style.outline = "2px solid #ffd166";
  }

  const topo = document.createElement("div");
  topo.className = "ficha-rpg-topo";

  const cv = document.createElement("canvas");
  cv.width = 128;
  cv.height = 128;
  cv.style.cssText = "width:74px;height:74px;border-radius:8px;background:#1b1329;border:1.5px solid #5c3d24;image-rendering:pixelated;flex-shrink:0;";
  renderSpriteSeguro(cv, heroi.id);

  const cabGrid = document.createElement("div");
  cabGrid.className = "ficha-rpg-cab-grid";
  cabGrid.innerHTML = `
    <div><b>NOME:</b> ${heroi.nome}</div>
    <div><b>CLASSE:</b> ${heroi.classe}</div>
    <div><b>RAÇA:</b> ${heroi.raca || "Aventureiro"}</div>
    <div><b>NÍVEL:</b> ${heroi.nv || 1}</div>
    <div><b>TIPO:</b> ${heroi.tipoHeroi || heroi.rar}</div>
    <div><b>XP/PE:</b> ${heroi.xp || 0}/${heroi.xpProx || 30} • ${heroi.pe ?? 10}</div>
    <div><b>SEXO/ID:</b> ${heroi.sexo || "-"} / ${heroi.idade || "-"}</div>
    <div><b>COMP.:</b> ${heroi.comportamento || "Firme"}</div>
  `;

  topo.appendChild(cv);
  topo.appendChild(cabGrid);

  const corpo = document.createElement("div");
  corpo.className = "ficha-rpg-corpo";

  const attrsCol = document.createElement("div");
  attrsCol.className = "ficha-rpg-attrs";
  LISTA_ATRIBUTOS.forEach(attr => {
    const val = (heroi.atributos && heroi.atributos[attr]) || 1;
    const mod = Math.max(0, val - 1);
    const linhaAttr = document.createElement("div");
    linhaAttr.className = `ficha-rpg-attr-linha ${opcoes.atributoDestaque === attr ? "ficha-rpg-attr-destaque" : ""}`;
    linhaAttr.innerHTML = `<span>${attr}</span><span><b>${val}</b> <small>(+${mod})</small></span>`;
    attrsCol.appendChild(linhaAttr);
  });

  const centro = document.createElement("div");
  centro.className = "ficha-rpg-centro";

  const pvBox = document.createElement("div");
  pvBox.className = "ficha-rpg-pv-box";
  pvBox.innerHTML = `
    <div style="font-size:10px;font-weight:bold;letter-spacing:0.4px;">ESTADO • ${estadoSaudeRotulo(heroi)}</div>
    <div style="font-size:14px;font-weight:bold;margin:3px 0;">PV: ${heroi.hp}/${heroi.hpMax}</div>
    <div style="font-size:10px;opacity:0.85;">BUSCA: ${heroi.busca || "Masmorra"}</div>
  `;

  const livroBox = document.createElement("div");
  livroBox.className = "ficha-rpg-livro";
  const skillsTxt = (heroi.equipadas || heroi.arvore.filter(s => s.inicial).map(s => s.id))
    .map(id => heroi.arvore.find(s => s.id === id))
    .filter(Boolean)
    .map(s => s.nome)
    .join(", ");
  livroBox.innerHTML = `
    <div><b>PODERES:</b> ${skillsTxt || "Golpe Básico"}</div>
    <div style="margin-top:4px;"><b>TRAÇOS:</b> ${heroi.virtudesDefeitos || "Virtude: Foco • Defeito: Pressa"}</div>
  `;

  centro.appendChild(pvBox);
  centro.appendChild(livroBox);

  corpo.appendChild(attrsCol);
  corpo.appendChild(centro);

  folha.appendChild(topo);
  folha.appendChild(corpo);

  if (opcoes.textoBotao && typeof opcoes.onSelecionar === "function") {
    const btn = document.createElement("button");
    btn.className = "ficha-rpg-btn";
    btn.textContent = opcoes.textoBotao;
    btn.onclick = opcoes.onSelecionar;
    folha.appendChild(btn);
  }

  return folha;
}

// ====== MENU INICIAL COM FICHAS ESTILO RPG ======
function garantirModalSelecao() {
  garantirEstilosRPG();
  if (document.getElementById("modal-selecao-inicial")) return;
  const overlay = document.createElement("div");
  overlay.id = "modal-selecao-inicial";
  overlay.style.cssText = `
    position:fixed;inset:0;background:rgba(8,5,16,0.92);z-index:9999;
    display:flex;align-items:center;justify-content:center;padding:16px;font-family:inherit;
  `;
  overlay.innerHTML = `
    <div style="background:#181126;border:2px solid #f4c95d;border-radius:10px;max-width:1040px;width:100%;padding:20px;color:#fff;max-height:90vh;overflow:auto;">
      <h2 style="margin:0 0 6px 0;color:#f4c95d;">Fichas de Personagem • Escolha Seu Herói Principal</h2>
      <p style="margin:0 0 14px 0;font-size:13px;color:#cfc6e6;">
        Cada atributo adiciona bônus nos testes de dado (D20 + modificador) e <b>FdV</b>/<b>PER</b> fortalecem curas com <b>D6</b>.
      </p>
      <div id="grid-selecao-inicial"></div>
    </div>
  `;
  document.body.appendChild(overlay);
}

function abrirSelecaoInicial() {
  garantirModalSelecao();
  const overlay = document.getElementById("modal-selecao-inicial");
  const grid = document.getElementById("grid-selecao-inicial");
  grid.innerHTML = "";

  POOL_HEROIS.forEach((base, i) => {
    const ficha = criarFichaPergaminho(base, {
      textoBotao: `Escolher ${base.nome}`,
      onSelecionar: () => iniciarComPersonagem(i)
    });
    grid.appendChild(ficha);
  });

  overlay.style.display = "flex";
}

function iniciarComPersonagem(indiceBase) {
  const principal = instanciarHeroi(POOL_HEROIS[indiceBase]);
  const segundo = instanciarHeroi(POOL_HEROIS[(indiceBase + 2) % POOL_HEROIS.length]);
  estado.equipe = [principal, segundo];
  estado.idx = 0;
  estado.nivel = 1;
  estado.ouro = 300;
  estado.filaEventos = [];
  estado.jogoIniciado = true;

  const overlay = document.getElementById("modal-selecao-inicial");
  if (overlay) overlay.style.display = "none";

  gerarInimigo();
  atualizarUI();
  log(`${principal.nome} entrou na masmorra! Escolha uma habilidade para rolar o D20.`);
}

// ====== SISTEMA DE EVENTOS ======
function sortearEventosParaTransicao(forcado = false) {
  let qtd = 0;
  if (forcado) {
    qtd = 1;
  } else {
    const r = Math.random();
    if (r < 0.25) qtd = 0;
    else if (r < 0.80) qtd = 1;
    else qtd = 2;
  }

  const embaralhado = [...CATALOGO_EVENTOS].sort(() => Math.random() - 0.5);
  estado.filaEventos = embaralhado.slice(0, qtd);
}

function garantirModalEvento() {
  garantirEstilosRPG();
  if (document.getElementById("modal-evento-dinamico")) return;
  const overlay = document.createElement("div");
  overlay.id = "modal-evento-dinamico";
  overlay.style.cssText = `
    position:fixed;inset:0;background:rgba(8,5,16,0.86);z-index:9990;
    display:none;align-items:center;justify-content:center;padding:16px;
  `;
  overlay.innerHTML = `
    <div style="background:#181126;border:2px solid #48cae4;border-radius:10px;max-width:820px;width:100%;padding:20px;color:#fff;max-height:90vh;overflow:auto;">
      <div id="evento-contador" style="font-size:11px;color:#90e0ef;margin-bottom:4px;"></div>
      <h3 id="evento-titulo" style="margin:0 0 8px 0;color:#ffd166;"></h3>
      <p id="evento-desc" style="margin:0 0 14px 0;font-size:13px;color:#dcd4f0;line-height:1.45;"></p>
      <div id="evento-corpo-grid" style="display:grid;grid-template-columns:1fr;gap:14px;align-items:start;">
        <div id="evento-ficha-slot" style="min-width:0;"></div>
        <div id="evento-opcoes" style="display:flex;flex-direction:column;gap:8px;min-width:0;"></div>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
}

function processarProximoEventoOuInimigo() {
  if (estado.filaEventos.length > 0) {
    garantirModalEvento();
    const ev = estado.filaEventos.shift();
    const overlay = document.getElementById("modal-evento-dinamico");
    const contador = document.getElementById("evento-contador");
    const titulo = document.getElementById("evento-titulo");
    const desc = document.getElementById("evento-desc");
    const corpoGrid = document.getElementById("evento-corpo-grid");
    const fichaSlot = document.getElementById("evento-ficha-slot");
    const opcoesBox = document.getElementById("evento-opcoes");

    const restantes = estado.filaEventos.length;
    contador.textContent = restantes > 0 ? `EVENTO • Mais ${restantes} após este` : "EVENTO • Último antes da batalha";
    titulo.textContent = ev.titulo;
    desc.textContent = ev.desc;
    fichaSlot.innerHTML = "";
    opcoesBox.innerHTML = "";

    const precisaTesteDado = Boolean(ev.atributoTeste) || ev.opcoes.some(o => o.texto.includes("D20") || o.texto.includes("D6"));
    if (precisaTesteDado && heroiAtual()) {
      corpoGrid.style.gridTemplateColumns = "repeat(auto-fit, minmax(310px, 1fr))";
      const ficha = criarFichaPergaminho(heroiAtual(), {
        ativo: true,
        atributoDestaque: ev.atributoTeste || "FdV"
      });
      fichaSlot.appendChild(ficha);
    } else {
      corpoGrid.style.gridTemplateColumns = "1fr";
    }

    ev.opcoes.forEach(op => {
      const btn = document.createElement("button");
      btn.className = "btn";
      btn.textContent = op.texto;
      btn.onclick = () => {
        const finalizar = (msg) => {
          log(msg);
          atualizarUI();
          overlay.style.display = "none";
          processarProximoEventoOuInimigo();
        };
        const res = op.acao(estado, finalizar);
        if (typeof res === "string") {
          tocarSom("cura");
          finalizar(res);
        }
      };
      opcoesBox.appendChild(btn);
    });

    overlay.style.display = "flex";
    return;
  }

  gerarInimigo();
  atualizarUI();
  travar(false);
}

// ====== COMBATE ======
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
    if (heroi.nv % 2 === 0) heroi.bonusExtra = (heroi.bonusExtra || 0) + 1;
    subiu = true;
  }
  return subiu;
}

function finalizarAposTurnoHeroi(h) {
  atualizarUI();
  if (estado.inimigo.hp <= 0) {
    const ouroGanho = estado.inimigo.ouro;
    const xpGanho = estado.inimigo.xp;
    estado.ouro += ouroGanho;
    estado.nivel++;
    const subiu = ganharXp(h, xpGanho);
    sortearEventosParaTransicao(false);
    log(
      subiu
        ? `Vitória! +${ouroGanho}G e +${xpGanho} XP! ${h.nome} subiu para o Nv.${h.nv} (+1 SP)!`
        : `Vitória! +${ouroGanho}G e +${xpGanho} XP! Avançando para o Andar ${estado.nivel}...`
    );
    atualizarUI();
    setTimeout(() => { processarProximoEventoOuInimigo(); }, 1300);
  } else {
    setTimeout(turnoInimigo, 950);
  }
}

function usarSkill(i) {
  if (!estado.turno || !estado.jogoIniciado) return;
  const h = heroiAtual();
  const equipadas = getSkillsEquipadas(h);
  const s = equipadas[i];
  if (!s) return;

  const bonus = bonusSkill(h, s);
  const d = Math.floor(Math.random() * 20) + 1;
  const tot = d + bonus;
  estado.turno = false;
  travar(true);

  const ok = d === 20 || (d !== 1 && tot >= s.cd);
  const st = d === 20 ? "CRÍTICO!" : d === 1 ? "FALHA!" : ok ? "ACERTO!" : "ERROU";

  rolarDadoAnimado(d, tot, s.cd, st, () => {
    if (ok) {
      if (s.tipo === "cura") {
        const qtdDados = (s.curaD6 || 1) * (d === 20 ? 2 : 1);
        const d6 = rolarD6(qtdDados);
        const val = d6.soma + modAtributo(h, s.atributoDado || "FdV") + (h.bonusExtra || 0);
        rolarD6Animado(d6.rolagens, val, () => {
          h.hp = Math.min(h.hpMax, h.hp + val);
          log(`${h.nome} usou ${s.nome} (D6: ${d6.rolagens.join("+")} + ${s.atributoDado || "FdV"}) e curou ${val} HP!`);
          finalizarAposTurnoHeroi(h);
        });
        return;
      } else {
        const extraAttr = modAtributo(h, s.atributoDado || "FOR");
        const val = (d === 20 ? s.dmg * 2 : s.dmg) + extraAttr;
        estado.inimigo.hp = Math.max(0, estado.inimigo.hp - val);
        impacto("canvas-inimigo", d === 20 || val >= 16);
        tocarSom(d === 20 ? "critico" : "acerto");
        log(`${h.nome} usou ${s.nome} e causou ${val} de dano!`);
      }
    } else {
      tocarSom("falha");
      log(`${h.nome} falhou em ${s.nome} (tirou ${tot}, precisava de CD ${s.cd}).`);
    }
    finalizarAposTurnoHeroi(h);
  });
}

function tentarFugir() {
  if (!estado.turno || !estado.jogoIniciado) return;
  const h = heroiAtual();
  const bonusFuga = Math.max(modAtributo(h, "DES"), modAtributo(h, "AGI"), modAtributo(h, "FOR")) + (h.bonusExtra || 0);
  const d = Math.floor(Math.random() * 20) + 1;
  const tot = d + bonusFuga;
  estado.turno = false;
  travar(true);

  rolarDadoAnimado(d, tot, 13, tot >= 13 || d === 20 ? "FUGIU!" : "PRESO!", () => {
    if (tot >= 13 || d === 20) {
      const encontrouEvento = Math.random() < 0.65;
      if (encontrouEvento) {
        estado.filaEventos = [CATALOGO_EVENTOS.find(e => e.id === "fuga_beco") || CATALOGO_EVENTOS[0]];
        log(`${h.nome} escapou e encontrou um atalho com evento!`);
        atualizarUI();
        setTimeout(() => processarProximoEventoOuInimigo(), 800);
      } else {
        log(`${h.nome} escapou! Novo inimigo à frente.`);
        gerarInimigo();
        atualizarUI();
        travar(false);
      }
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

// ====== ÁRVORE DE HABILIDADES RAMIFICADA (ESTILO DA IMAGEM) ======
function abrirArvore() {
  garantirEstilosRPG();
  const h = heroiAtual();
  if (!h) return;

  const container = document.getElementById("arvore-lista");
  document.getElementById("arvore-titulo").textContent = `Árvore de Habilidades • ${h.nome}`;
  document.getElementById("arvore-sub").textContent =
    `NV. ${h.nv} • SP Disponíveis: ${h.sp} • Equipados: ${h.equipadas.length}/4`;

  if (!h.noSelecionadoId || !h.arvore.some(n => n.id === h.noSelecionadoId)) {
    h.noSelecionadoId = h.arvore[0]?.id || null;
  }

  container.innerHTML = "";
  const layout = document.createElement("div");
  layout.className = "arvore-layout";

  const mapa = document.createElement("div");
  mapa.className = "arvore-mapa";

  const svgLinhas = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svgLinhas.setAttribute("viewBox", "0 0 100 100");
  svgLinhas.setAttribute("preserveAspectRatio", "none");
  svgLinhas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;z-index:1;pointer-events:none;";

  h.arvore.forEach(sk => {
    if (!sk.reqId) return;
    const pai = h.arvore.find(p => p.id === sk.reqId);
    if (!pai) return;
    const linha = document.createElementNS("http://www.w3.org/2000/svg", "line");
    linha.setAttribute("x1", String(pai.x));
    linha.setAttribute("y1", String(pai.y));
    linha.setAttribute("x2", String(sk.x));
    linha.setAttribute("y2", String(sk.y));
    const ativo = h.desbloqueadas.includes(sk.id);
    linha.setAttribute("stroke", ativo ? "#4cc9f0" : "rgba(148, 163, 184, 0.35)");
    linha.setAttribute("stroke-width", ativo ? "1.1" : "0.75");
    svgLinhas.appendChild(linha);
  });
  mapa.appendChild(svgLinhas);

  [
    { rotulo: "OFENSIVO", x: 18 },
    { rotulo: "MÍSTICO", x: 50 },
    { rotulo: "TÁTICO", x: 82 }
  ].forEach(r => {
    const lbl = document.createElement("div");
    lbl.className = "arvore-ramo-label";
    lbl.style.left = `${r.x}%`;
    lbl.textContent = r.rotulo;
    mapa.appendChild(lbl);
  });

  h.arvore.forEach((sk, idx) => {
    const desbloq = h.desbloqueadas.includes(sk.id);
    const equip = h.equipadas.includes(sk.id);
    const sel = h.noSelecionadoId === sk.id;

    const btnNo = document.createElement("button");
    btnNo.type = "button";
    btnNo.className = `arvore-no-btn ${equip ? "equipado" : desbloq ? "desbloqueado" : ""} ${sel ? "selecionado" : ""}`;
    btnNo.style.left = `${sk.x}%`;
    btnNo.style.top = `${sk.y}%`;
    btnNo.textContent = String(idx + 1);
    btnNo.title = sk.nome;
    btnNo.onclick = () => {
      h.noSelecionadoId = sk.id;
      abrirArvore();
    };
    mapa.appendChild(btnNo);
  });

  const inspetor = document.createElement("div");
  inspetor.className = "arvore-inspetor";
  const skSel = h.arvore.find(n => n.id === h.noSelecionadoId) || h.arvore[0];
  const desbloqSel = h.desbloqueadas.includes(skSel.id);
  const equipSel = h.equipadas.includes(skSel.id);
  const temReq = !skSel.reqId || h.desbloqueadas.includes(skSel.reqId);
  const podeAprender = !desbloqSel && temReq && h.nv >= skSel.reqNv && h.sp >= skSel.custoSp;
  const paiSel = skSel.reqId ? h.arvore.find(n => n.id === skSel.reqId) : null;

  const poderTxt = skSel.tipo === "cura"
    ? `CURA ${skSel.curaD6 || 1}d6 + ${skSel.atributoDado || "FdV"}`
    : `DANO ${skSel.dmg} + ${skSel.atributoDado}`;

  inspetor.innerHTML = `
    <div style="font-size:11px;color:#90e0ef;font-weight:bold;">RAMO ${skSel.ramo} • CD ${skSel.cd}</div>
    <h3 style="margin:0;color:#ffd166;font-size:18px;">${skSel.nome}</h3>
    <p style="margin:0;font-size:13px;color:#cbd5e1;line-height:1.45;">${skSel.desc}</p>
    <div style="font-size:12px;background:rgba(255,255,255,0.05);padding:8px;border-radius:6px;line-height:1.5;">
      <div><b>Efeito:</b> ${poderTxt}</div>
      <div><b>Requisito:</b> Nv.${skSel.reqNv}${paiSel ? ` • Poder: ${paiSel.nome}` : ""}</div>
      <div><b>Custo:</b> ${skSel.custoSp} SP</div>
      <div><b>Status:</b> ${equipSel ? "Equipado na batalha" : desbloqSel ? "Desbloqueado" : "Bloqueado"}</div>
    </div>
  `;

  const acaoBtn = document.createElement("button");
  acaoBtn.className = "btn";
  if (!desbloqSel) {
    acaoBtn.textContent = podeAprender ? `Aprender Poder (${skSel.custoSp} SP)` : `Requisito Pendente (Nv.${skSel.reqNv})`;
    acaoBtn.disabled = !podeAprender;
    acaoBtn.onclick = () => {
      h.sp -= skSel.custoSp;
      h.desbloqueadas.push(skSel.id);
      if (h.equipadas.length < 4) h.equipadas.push(skSel.id);
      tocarSom("critico");
      log(`${h.nome} aprendeu ${skSel.nome}!`);
      atualizarUI();
      abrirArvore();
    };
  } else if (equipSel) {
    acaoBtn.textContent = "Desequipar da Batalha";
    acaoBtn.disabled = h.equipadas.length <= 1;
    acaoBtn.onclick = () => {
      h.equipadas = h.equipadas.filter(id => id !== skSel.id);
      tocarSom("dado");
      atualizarUI();
      abrirArvore();
    };
  } else {
    acaoBtn.textContent = "Equipar na Batalha";
    acaoBtn.disabled = h.equipadas.length >= 4;
    acaoBtn.onclick = () => {
      h.equipadas.push(skSel.id);
      tocarSom("cura");
      atualizarUI();
      abrirArvore();
    };
  }

  inspetor.appendChild(acaoBtn);
  layout.appendChild(mapa);
  layout.appendChild(inspetor);
  container.appendChild(layout);

  document.getElementById("modal-arvore").classList.remove("oculto");
}

// ====== GACHA E FICHAS DA EQUIPE ======
function abrirGacha() {
  garantirEstilosRPG();
  document.getElementById("modal-gacha").classList.remove("oculto");
}
function fecharModal(id) { document.getElementById(id).classList.add("oculto"); }

function invocar(qtd) {
  garantirEstilosRPG();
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

    const ficha = criarFichaPergaminho(novoHeroi);
    box.appendChild(ficha);
  }

  tocarSom(temSSR ? "critico" : "cura");
  atualizarUI();
}

function abrirEquipe() {
  garantirEstilosRPG();
  const lista = document.getElementById("lista-equipe");
  lista.innerHTML = "";
  estado.equipe.forEach((p, i) => {
    const ficha = criarFichaPergaminho(p, {
      ativo: i === estado.idx,
      textoBotao: i === estado.idx ? "Em Campo" : "Colocar em Campo",
      onSelecionar: () => {
        estado.idx = i;
        fecharModal("modal-equipe");
        atualizarUI();
        log(`${p.nome} (Nv.${p.nv} • ${p.classe}) entrou em campo!`);
      }
    });
    lista.appendChild(ficha);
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
  document.getElementById("heroi-lvl-xp").textContent =
    `NV. ${h.nv} • XP ${h.xp}/${h.xpProx} • FOR ${h.atributos.FOR} DES ${h.atributos.DES} INT ${h.atributos.INT} FdV ${h.atributos.FdV}`;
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
      const bns = bonusSkill(h, s);
      const eff = s.tipo === "cura" ? `CURA ${s.curaD6 || 1}d6 + ${s.atributoDado || "FdV"}` : `DANO ${s.dmg} + ${s.atributoDado}`;
      b.innerHTML = `<div>${s.nome}<small>${eff} • Bônus +${bns}</small></div><span class="skill-badge">CD ${s.cd}</span>`;
      grid.appendChild(b);
    });
  }
}

window.addEventListener("DOMContentLoaded", () => {
  garantirEstilosRPG();
  gerarInimigo();
  atualizarUI();
  abrirSelecaoInicial();
});
if (document.readyState !== "loading") {
  garantirEstilosRPG();
  gerarInimigo();
  atualizarUI();
  abrirSelecaoInicial();
}