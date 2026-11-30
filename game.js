// Lista das 7 rodadas do jogo, começando mais fácil e aumentando a dificuldade aos poucos
const RODADAS = [
  {
    dica: "Rodada 1: Some os números e encaixe no resultado igual!",
    expressao: "4 + 5",
    respostaCerta: 9,
    corCerta: "cor-rosa",
    explicacao: "4 + 5 é igual a 9.",
    opcoes: [
      { valor: 7, cor: "cor-azul" },
      { valor: 9, cor: "cor-rosa" },
      { valor: 8, cor: "cor-verde" },
      { valor: 10, cor: "cor-roxo" }
    ]
  },
  {
    dica: "Rodada 2: Subtraia e encontre o bloco rosa correspondente!",
    expressao: "15 - 7",
    respostaCerta: 8,
    corCerta: "cor-rosa",
    explicacao: "15 tirando 7 sobra 8.",
    opcoes: [
      { valor: 8, cor: "cor-rosa" },
      { valor: 6, cor: "cor-verde" },
      { valor: 9, cor: "cor-roxo" },
      { valor: 7, cor: "cor-azul" }
    ]
  },
  {
    dica: "Rodada 3: Multiplique os números para achar o encaixe!",
    expressao: "6 × 3",
    respostaCerta: 18,
    corCerta: "cor-azul",
    explicacao: "6 vezes 3 é igual a 18.",
    opcoes: [
      { valor: 15, cor: "cor-rosa" },
      { valor: 21, cor: "cor-verde" },
      { valor: 18, cor: "cor-azul" },
      { valor: 12, cor: "cor-roxo" }
    ]
  },
  {
    dica: "Rodada 4: Atenção aos números negativos! Calcule o resultado.",
    expressao: "-4 + 10",
    respostaCerta: 6,
    corCerta: "cor-rosa",
    explicacao: "Devo 4 e tenho 10, então fico com 6 positivo.",
    opcoes: [
      { valor: -6, cor: "cor-roxo" },
      { valor: 14, cor: "cor-azul" },
      { valor: -14, cor: "cor-verde" },
      { valor: 6, cor: "cor-rosa" }
    ]
  },
  {
    dica: "Rodada 5: Resolva primeiro a multiplicação antes de somar!",
    expressao: "2 + 3 × 4",
    respostaCerta: 14,
    corCerta: "cor-verde",
    explicacao: "Primeiro fazemos 3 × 4 = 12, depois 2 + 12 = 14.",
    opcoes: [
      { valor: 20, cor: "cor-rosa" },
      { valor: 14, cor: "cor-verde" },
      { valor: 10, cor: "cor-azul" },
      { valor: 24, cor: "cor-roxo" }
    ]
  },
  {
    dica: "Rodada 6: Potência! Lembre-se que 3² significa 3 × 3.",
    expressao: "3² + 4",
    respostaCerta: 13,
    corCerta: "cor-rosa",
    explicacao: "3² é 3 × 3 = 9. Somando 4, temos 13.",
    opcoes: [
      { valor: 10, cor: "cor-azul" },
      { valor: 12, cor: "cor-roxo" },
      { valor: 13, cor: "cor-rosa" },
      { valor: 16, cor: "cor-verde" }
    ]
  },
  {
    dica: "Rodada 7 (Desafio Final): Resolva os parênteses primeiro!",
    expressao: "(12 - 4) ÷ 2",
    respostaCerta: 4,
    corCerta: "cor-roxo",
    explicacao: "Dentro dos parênteses: 12 - 4 = 8. Depois 8 ÷ 2 = 4.",
    opcoes: [
      { valor: 4, cor: "cor-roxo" },
      { valor: 10, cor: "cor-rosa" },
      { valor: 6, cor: "cor-verde" },
      { valor: 8, cor: "cor-azul" }
    ]
  }
];

// Variáveis que guardam o estado atual da partida
let indiceRodada = 0;
let pontos = 0;
let vidas = 3;
let acertos = 0;
let colunaAtual = 0;
let posicaoY = 0;
let intervaloQueda = null;
let rodadaBloqueada = false;
let tempoInicio = 0;

// Elementos da tela
const telaInicio = document.getElementById("tela-inicio");
const telaJogo = document.getElementById("tela-jogo");
const telaFim = document.getElementById("tela-fim");

const textoRodada = document.getElementById("texto-rodada");
const textoPontos = document.getElementById("texto-pontos");
const textoVidas = document.getElementById("texto-vidas");
const dicaRodada = document.getElementById("dica-rodada");

const quadroJogo = document.getElementById("quadro-jogo");
const gradeColunas = document.getElementById("grade-colunas");
const blocoCaindo = document.getElementById("bloco-caindo");
const blocoTexto = document.getElementById("bloco-texto");
const basesEncaixe = document.getElementById("bases-encaixe");

const feedbackBox = document.getElementById("feedback-box");
const feedbackTexto = document.getElementById("feedback-texto");

// Botões
const btnComecar = document.getElementById("btn-comecar");
const btnReiniciar = document.getElementById("btn-reiniciar");
const btnTema = document.getElementById("btn-tema");
const btnEsquerda = document.getElementById("btn-esquerda");
const btnDireita = document.getElementById("btn-direita");
const btnDescer = document.getElementById("btn-descer");

// Desenha as 4 linhas guias verticais do tabuleiro
function criarGrade() {
  gradeColunas.innerHTML = "";
  for (let i = 0; i < 4; i++) {
    const col = document.createElement("div");
    col.className = "coluna-guia";
    gradeColunas.appendChild(col);
  }
}

// Atualiza o cabeçalho com rodada, pontos e corações
function atualizarPainel() {
  const rodadaMostrada = Math.min(indiceRodada + 1, RODADAS.length);
  textoRodada.textContent = `${rodadaMostrada} / ${RODADAS.length}`;
  textoPontos.textContent = pontos;

  let coracoes = "";
  for (let i = 0; i < 3; i++) {
    coracoes += i < vidas ? "❤️" : "🖤";
  }
  textoVidas.textContent = coracoes;
  textoVidas.setAttribute("aria-label", `${vidas} vidas restantes`);
}

// Inicia uma nova partida do zero
function iniciarJogo() {
  indiceRodada = 0;
  pontos = 0;
  vidas = 3;
  acertos = 0;
  tempoInicio = Date.now();

  telaInicio.classList.add("oculto");
  telaFim.classList.add("oculto");
  telaJogo.classList.remove("oculto");

  criarGrade();
  carregarRodada();
  notificarAlturaPortal();
}

// Prepara o bloco que cai e as 4 bases na parte de baixo
function carregarRodada() {
  rodadaBloqueada = false;
  feedbackBox.classList.add("oculto");
  atualizarPainel();

  const dados = RODADAS[indiceRodada];
  dicaRodada.textContent = dados.dica;

  // Configura o bloco colorido que cai do topo
  colunaAtual = 1;
  posicaoY = 6;
  blocoTexto.textContent = dados.expressao;
  blocoTexto.className = `bloco-texto ${dados.corCerta}`;
  atualizarPosicaoBloco();

  // Desenha as 4 bases de encaixe lá embaixo
  basesEncaixe.innerHTML = "";
  dados.opcoes.forEach((opcao, indice) => {
    const base = document.createElement("div");
    base.className = `base-item ${opcao.cor}`;
    base.textContent = opcao.valor;
    // Permite também clicar direto na coluna no celular ou computador
    base.addEventListener("click", () => {
      if (!rodadaBloqueada) {
        colunaAtual = indice;
        atualizarPosicaoBloco();
        verificarEncaixe();
      }
    });
    basesEncaixe.appendChild(base);
  });

  iniciarQueda();
}

// Atualiza onde o bloco está na tela (coluna e altura)
function atualizarPosicaoBloco() {
  blocoCaindo.style.left = `${colunaAtual * 25}%`;
  blocoCaindo.style.top = `${posicaoY}px`;
}

// Faz o bloco descer aos poucos (mais rápido nas rodadas finais)
function iniciarQueda() {
  clearInterval(intervaloQueda);
  const limiteBase = quadroJogo.clientHeight - 122;
  // Velocidade aumenta suavemente a cada rodada
  const passoDescida = 2 + indiceRodada * 0.45;

  intervaloQueda = setInterval(() => {
    if (rodadaBloqueada) return;

    posicaoY += passoDescida;
    if (posicaoY >= limiteBase) {
      posicaoY = limiteBase;
      atualizarPosicaoBloco();
      verificarEncaixe();
    } else {
      atualizarPosicaoBloco();
    }
  }, 50);
}

// Move o bloco para esquerda ou direita
function moverBloco(direcao) {
  if (rodadaBloqueada) return;
  const novaColuna = colunaAtual + direcao;
  if (novaColuna >= 0 && novaColuna <= 3) {
    colunaAtual = novaColuna;
    atualizarPosicaoBloco();
  }
}

// Confere se o bloco caiu na base com o número e a cor certos
function verificarEncaixe() {
  if (rodadaBloqueada) return;
  rodadaBloqueada = true;
  clearInterval(intervaloQueda);

  // Encosta o bloco na base
  posicaoY = quadroJogo.clientHeight - 122;
  atualizarPosicaoBloco();

  const dados = RODADAS[indiceRodada];
  const baseEscolhida = dados.opcoes[colunaAtual];

  feedbackBox.classList.remove("oculto", "feedback-acerto", "feedback-erro");

  if (baseEscolhida.valor === dados.respostaCerta) {
    // Acertou!
    pontos += 100;
    acertos += 1;
    feedbackBox.classList.add("feedback-acerto");
    feedbackTexto.textContent = `✅ Muito bem! ${dados.explicacao}`;
  } else {
    // Errou!
    vidas -= 1;
    feedbackBox.classList.add("feedback-erro");
    feedbackTexto.textContent = `❌ Ops! Você encaixou no ${baseEscolhida.valor}, mas ${dados.explicacao}`;
  }

  atualizarPainel();
  notificarAlturaPortal();

  // Aguarda um instante para o jogador ler a explicação e avança
  setTimeout(() => {
    if (vidas <= 0) {
      finalizarJogo(false);
    } else if (indiceRodada + 1 < RODADAS.length) {
      indiceRodada += 1;
      carregarRodada();
    } else {
      finalizarJogo(true);
    }
  }, 2100);
}

// Mostra a tela final e avisa o portal que a partida acabou
function finalizarJogo(completou) {
  clearInterval(intervaloQueda);
  telaJogo.classList.add("oculto");
  telaFim.classList.remove("oculto");

  const tituloFim = document.getElementById("titulo-fim");
  const resumoFim = document.getElementById("resumo-fim");
  const pontosFinais = document.getElementById("pontos-finais");
  const acertosFinais = document.getElementById("acertos-finais");

  if (completou) {
    tituloFim.textContent = "🎉 Desafio Concluído!";
    resumoFim.textContent = "Você completou as 7 rodadas de matemática na lousa!";
  } else {
    tituloFim.textContent = "💡 Fim das Vidas!";
    resumoFim.textContent = "Os 3 corações acabaram, mas cada erro ajuda a treinar. Tente de novo!";
  }

  pontosFinais.textContent = pontos;
  acertosFinais.textContent = `${acertos} / ${RODADAS.length}`;

  const tempoEmMs = Date.now() - tempoInicio;
  const maximoPontos = RODADAS.length * 100;

  // Envia o resultado final para o portal escolar
  window.parent.postMessage(
    {
      type: "vrgame:finish",
      score: pontos,
      maxScore: maximoPontos,
      timeMs: tempoEmMs,
      detail: { jogo: "blocos-matematicos" }
    },
    "*"
  );

  notificarAlturaPortal();
}

// Alterna entre tema claro e tema escuro
function alternarTema(temaForcado) {
  const html = document.documentElement;
  if (temaForcado === "dark" || temaForcado === "light") {
    html.setAttribute("data-theme", temaForcado);
    return;
  }
  const atual = html.getAttribute("data-theme");
  html.setAttribute("data-theme", atual === "dark" ? "light" : "dark");
}

// Eventos dos botões
btnComecar.addEventListener("click", iniciarJogo);
btnReiniciar.addEventListener("click", iniciarJogo);
btnTema.addEventListener("click", () => alternarTema());
btnEsquerda.addEventListener("click", () => moverBloco(-1));
btnDireita.addEventListener("click", () => moverBloco(1));
btnDescer.addEventListener("click", verificarEncaixe);

// Controles pelo teclado (setas esquerda, direita e baixo/espaço)
document.addEventListener("keydown", (evento) => {
  if (telaJogo.classList.contains("oculto") || rodadaBloqueada) return;

  if (evento.key === "ArrowLeft" || evento.key === "a" || evento.key === "A") {
    evento.preventDefault();
    moverBloco(-1);
  } else if (evento.key === "ArrowRight" || evento.key === "d" || evento.key === "D") {
    evento.preventDefault();
    moverBloco(1);
  } else if (evento.key === "ArrowDown" || evento.key === " " || evento.key === "Enter") {
    evento.preventDefault();
    verificarEncaixe();
  }
});

// Comunicação obrigatória com o portal escolar
function notificarAlturaPortal() {
  const altura = document.documentElement.scrollHeight;
  window.parent.postMessage({ type: "vrgame:resize", height: altura }, "*");
}

window.addEventListener("message", (evento) => {
  const dados = evento.data;
  if (!dados || typeof dados !== "object") return;

  if (dados.type === "vrgame:theme" && dados.theme) {
    alternarTema(dados.theme);
  }

  if (dados.type === "vrgame:fullscreen") {
    if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }
});

window.addEventListener("resize", notificarAlturaPortal);

window.addEventListener("load", () => {
  // Detecta preferência inicial do sistema do usuário
  if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    alternarTema("dark");
  }
  window.parent.postMessage({ type: "vrgame:ready" }, "*");
  notificarAlturaPortal();
});