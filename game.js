let estado = {
  ouro: 100,
  nivel: 1,
  equipe: [Object.assign({}, POOL_HEROIS[0], { hp: POOL_HEROIS[0].hpMax })],
  indiceAtivo: 0,
  inimigo: null,
  turnoJogador: true
};

function iniciar() {
  gerarInimigo();
  atualizarUI();
}

function heroiAtivo() {
  return estado.equipe[estado.indiceAtivo];
}

function gerarInimigo() {
  const base = POOL_INIMIGOS[Math.floor(Math.random() * POOL_INIMIGOS.length)];
  const escala = 1 + (estado.nivel - 1) * 0.2;
  estado.inimigo = {
    nome: `${base.nome} Nv.${estado.nivel}`,
    hpMax: Math.round(base.hpMax * escala),
    hp: Math.round(base.hpMax * escala),
    atk: Math.round(base.atk * escala),
    ouro: Math.round(base.ouro * escala),
    sprite: base.sprite
  };
  estado.turnoJogador = true;
}

function rolarD20() {
  return Math.floor(Math.random() * 20) + 1;
}

function mostrarDado(valorNatural, total, cd, statusTexto) {
  const dadoEl = document.getElementById("dado-display");
  const infoEl = document.getElementById("dado-info");
  dadoEl.textContent = valorNatural;
  dadoEl.className = "dado";
  if (valorNatural === 20) dadoEl.classList.add("critico");
  if (valorNatural === 1) dadoEl.classList.add("falha");
  infoEl.textContent = `TOTAL: ${total} (CD ${cd}) - ${statusTexto}`;
}

function log(texto) {
  document.getElementById("log").textContent = texto;
}

function travarBotoes(travar) {
  const botoes = document.querySelectorAll("#botoes-acao button");
  botoes.forEach(b => b.disabled = travar);
}

function acaoJogador(tipo) {
  if (!estado.turnoJogador) return;
  const heroi = heroiAtivo();
  const dado = rolarD20();
  const total = dado + heroi.bonus;
  estado.turnoJogador = false;
  travarBotoes(true);

  if (tipo === "ataque") {
    const cd = 8;
    if (dado === 1) {
      mostrarDado(dado, total, cd, "FALHA!");
      log(`${heroi.nome} tirou 1 (falha crítica) e errou feio!`);
    } else if (dado === 20 || total >= cd) {
      const dmg = dado === 20 ? heroi.atk * 2 : heroi.atk;
      estado.inimigo.hp = Math.max(0, estado.inimigo.hp - dmg);
      mostrarDado(dado, total, cd, dado === 20 ? "CRÍTICO!" : "ACERTOU!");
      log(`${heroi.nome} atacou e causou ${dmg} de dano!`);
    } else {
      mostrarDado(dado, total, cd, "ERROU!");
      log(`${heroi.nome} rolou ${total}, mas precisava de ${cd}.`);
    }
  } else if (tipo === "especial") {
    const cd = heroi.cdEsp;
    if (dado === 1) {
      mostrarDado(dado, total, cd, "FALHA!");
      log(`${heroi.especial} falhou completamente!`);
    } else if (dado === 20 || total >= cd) {
      const dmg = dado === 20 ? heroi.dmgEsp * 2 : heroi.dmgEsp;
      estado.inimigo.hp = Math.max(0, estado.inimigo.hp - dmg);
      mostrarDado(dado, total, cd, dado === 20 ? "CRÍTICO!" : "SUCESSO!");
      log(`${heroi.nome} usou ${heroi.especial} e causou ${dmg} de dano!`);
    } else {
      mostrarDado(dado, total, cd, "FALHOU!");
      log(`A habilidade ${heroi.especial} não atingiu a CD ${cd}.`);
    }
  } else if (tipo === "cura") {
    const cd = 10;
    if (dado === 20 || total >= cd) {
      const cura = dado === 20 ? 12 : 6;
      heroi.hp = Math.min(heroi.hpMax, heroi.hp + cura);
      mostrarDado(dado, total, cd, dado === 20 ? "CURA MAX!" : "CURADO!");
      log(`${heroi.nome} recuperou ${cura} de HP!`);
    } else {
      mostrarDado(dado, total, cd, "FALHOU!");
      log(`${heroi.nome} tentou se curar, mas falhou.`);
    }
  } else if (tipo === "fuga") {
    const cd = 13;
    if (dado === 20 || total >= cd) {
      mostrarDado(dado, total, cd, "FUGIU!");
      log(`Você escapou! Um novo inimigo apareceu.`);
      gerarInimigo();
      atualizarUI();
      travarBotoes(false);
      return;
    } else {
      mostrarDado(dado, total, cd, "PRESO!");
      log(`Tentativa de fuga falhou!`);
    }
  }

  atualizarUI();

  if (estado.inimigo.hp <= 0) {
    estado.ouro += estado.inimigo.ouro;
    estado.nivel++;
    log(`Vitória! +${estado.inimigo.ouro}G. Próximo desafio chegando...`);
    setTimeout(() => {
      gerarInimigo();
      atualizarUI();
      travarBotoes(false);
    }, 1500);
  } else {
    setTimeout(turnoInimigo, 1100);
  }
}

function turnoInimigo() {
  const heroi = heroiAtivo();
  const dado = rolarD20();
  if (dado >= 10) {
    const dmg = estado.inimigo.atk;
    heroi.hp = Math.max(0, heroi.hp - dmg);
    log(`${estado.inimigo.nome} rolou ${dado} e causou ${dmg} de dano!`);
  } else {
    log(`${estado.inimigo.nome} rolou ${dado} e errou o ataque!`);
  }

  atualizarUI();

  if (heroi.hp <= 0) {
    log(`${heroi.nome} foi derrotado! Você recuperou a equipe e voltou ao nível 1.`);
    estado.nivel = 1;
    estado.equipe.forEach(h => h.hp = h.hpMax);
    gerarInimigo();
    atualizarUI();
  }

  estado.turnoJogador = true;
  travarBotoes(false);
}

function invocarHeroi() {
  if (estado.ouro < 50) {
    log("Ouro insuficiente! Você precisa de 50G para invocar.");
    return;
  }
  estado.ouro -= 50;
  const sorteado = POOL_HEROIS[Math.floor(Math.random() * POOL_HEROIS.length)];
  const novo = Object.assign({}, sorteado, { hp: sorteado.hpMax });
  estado.equipe.push(novo);
  log(`INVOCAÇÃO! Você recrutou um novo ${novo.nome}!`);
  atualizarUI();
}

function abrirModal(id) {
  const lista = document.getElementById("lista-equipe");
  lista.innerHTML = "";
  estado.equipe.forEach((h, i) => {
    const div = document.createElement("div");
    div.className = "card-heroi" + (i === estado.indiceAtivo ? " ativo" : "");
    div.innerHTML = `<div><b>${h.nome}</b><br>HP: ${h.hp}/${h.hpMax} | Bônus: +${h.bonus}</div><div>${i === estado.indiceAtivo ? "ATIVO" : "ESCOLHER"}</div>`;
    div.onclick = () => {
      estado.indiceAtivo = i;
      fecharModal(id);
      atualizarUI();
      log(`${h.nome} entrou na batalha!`);
    };
    lista.appendChild(div);
  });
  document.getElementById(id).classList.remove("oculto");
}

function fecharModal(id) {
  document.getElementById(id).classList.add("oculto");
}

function atualizarUI() {
  const h = heroiAtivo();
  const ini = estado.inimigo;

  document.getElementById("ouro").textContent = estado.ouro;
  document.getElementById("nivel").textContent = estado.nivel;
  document.getElementById("qtd-herois").textContent = estado.equipe.length;

  document.getElementById("heroi-nome").textContent = h.nome;
  document.getElementById("heroi-hp-text").textContent = `${h.hp}/${h.hpMax}`;
  document.getElementById("heroi-hp-fill").style.width = `${(h.hp / h.hpMax) * 100}%`;
  document.getElementById("btn-especial").textContent = `${h.especial.toUpperCase()} (CD ${h.cdEsp})`;

  document.getElementById("inimigo-nome").textContent = ini.nome;
  document.getElementById("inimigo-hp-text").textContent = `${ini.hp}/${ini.hpMax}`;
  document.getElementById("inimigo-hp-fill").style.width = `${(ini.hp / ini.hpMax) * 100}%`;

  desenharSprite("canvas-heroi", h.sprite);
  desenharSprite("canvas-inimigo", ini.sprite);
}

iniciar();
