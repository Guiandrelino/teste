const chat = document.getElementById("chat");
const input = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");

let etapa = "inicio";
let nome = "";
let scoreFisico = 0;
let scoreMental = 0;

const perguntasFisico = [
  {
    texto: "Conseguiu descansar bem essa noite?",
    opcoes: [
      { texto: "Sim, dormi bem (7h+).", pontos: 0 },
      { texto: "Mais ou menos, dormi picado.", pontos: 1 },
      { texto: "Não, dormi muito mal (menos de 4h).", pontos: 3 }
    ]
  },
  {
    texto: "De 0 a 10, quanto tá doendo as costas, pescoço ou pernas?",
    opcoes: [
      { texto: "Tô tranquilo (0-3).", pontos: 0 },
      { texto: "Tá incomodando um pouco (4-6).", pontos: 1 },
      { texto: "Tá doendo bastante (7-10).", pontos: 3 }
    ]
  },
  {
    texto: "Hoje no almoço, como foi a bóia?",
    opcoes: [
      { texto: "Comi comida quente, 'de prato'.", pontos: 0 },
      { texto: "Foi só lanche rápido.", pontos: 1 },
      { texto: "Pulei o almoço / Comi muito mal.", pontos: 2 }
    ]
  }
];

const perguntasMental = [
  {
    texto: "Como tá a paciência hoje com o trânsito?",
    opcoes: [
      { texto: "Tô calmo, tudo sob controle.", pontos: 0 },
      { texto: "Tô meio irritado.", pontos: 1 },
      { texto: "Tô no limite, muito estressado.", pontos: 3 }
    ]
  },
  {
    texto: "A saudade de casa e da família tá apertando?",
    opcoes: [
      { texto: "Tá tranquilo, faz parte.", pontos: 0 },
      { texto: "Tá batendo um pouco.", pontos: 1 },
      { texto: "Tá apertando demais.", pontos: 3 }
    ]
  },
  {
    texto: "Você tá se sentindo muito ligado ou ansioso?",
    opcoes: [
      { texto: "Não, tô focado mas tranquilo.", pontos: 0 },
      { texto: "Sim, tô ansioso com as entregas.", pontos: 2 },
      { texto: "Me sinto sem energia/ânimo.", pontos: 2 }
    ]
  }
];

let indicePergunta = 0;

function adicionarMensagem(texto, classe = "bot") {
  const msg = document.createElement("div");
  msg.classList.add("message", classe);
  msg.textContent = texto;
  chat.appendChild(msg);
  chat.scrollTop = chat.scrollHeight;
}

function mostrarOpcoes(opcoes) {
  opcoes.forEach((opc, i) => {
    const btn = document.createElement("button");
    btn.textContent = `${i + 1}. ${opc.texto}`;
    btn.classList.add("option-btn");
    btn.onclick = () => selecionarOpcao(opc);
    chat.appendChild(btn);
  });
  chat.scrollTop = chat.scrollHeight;
}

function limparOpcoes() {
  document.querySelectorAll(".option-btn").forEach(b => b.remove());
}

function selecionarOpcao(opc) {
  limparOpcoes();
  adicionarMensagem(opc.texto, "user");

  if (etapa === "fisico") {
    scoreFisico += opc.pontos;
    proximaPergunta(perguntasFisico, "mental");
  } else if (etapa === "mental") {
    scoreMental += opc.pontos;
    proximaPergunta(perguntasMental, "fim");
  }
}

function proximaPergunta(lista, proximaEtapa) {
  indicePergunta++;
  if (indicePergunta < lista.length) {
    setTimeout(() => {
      adicionarMensagem(lista[indicePergunta].texto);
      mostrarOpcoes(lista[indicePergunta].opcoes);
    }, 500);
  } else {
    if (proximaEtapa === "mental") {
      etapa = "mental";
      indicePergunta = 0;
      setTimeout(() => {
        adicionarMensagem("Agora vamos ver como tá a cabeça e o ânimo 🧠");
        adicionarMensagem(perguntasMental[0].texto);
        mostrarOpcoes(perguntasMental[0].opcoes);
      }, 1000);
    } else {
      etapa = "fim";
      setTimeout(darFeedback, 800);
    }
  }
}

function darFeedback() {
  adicionarMensagem("📝 Meu Resumo da Viagem:");

  if (scoreFisico == 0)
    adicionarMensagem("✔️ Saúde Física: Tudo em ordem!");
  else if (scoreFisico <= 3)
    adicionarMensagem("⚠️ Saúde Física: Um pouco de cansaço. Faça pausas e beba água.");
  else
    adicionarMensagem("❌ Saúde Física: Muito cansaço. Pare em local seguro e descanse.");

  if (scoreMental == 0)
    adicionarMensagem("✔️ Saúde Mental: Cabeça tranquila, ótimo!");
  else if (scoreMental <= 3)
    adicionarMensagem("⚠️ Saúde Mental: Estresse leve, tente relaxar e ouvir música.");
  else
    adicionarMensagem("❌ Saúde Mental: Nível alto de estresse. Busque apoio psicológico.");

  adicionarMensagem(`Obrigado pelo papo, ${nome}. Boa viagem! 🚚💨`);
}

function processarEntrada() {
  const texto = input.value.trim();
  if (!texto) return;
  adicionarMensagem(texto, "user");
  input.value = "";

  if (etapa === "inicio") {
    nome = texto;
    adicionarMensagem(`Beleza, ${nome}! Vamos começar o check-up físico 🩺`);
    etapa = "fisico";
    indicePergunta = 0;
    setTimeout(() => {
      adicionarMensagem(perguntasFisico[0].texto);
      mostrarOpcoes(perguntasFisico[0].opcoes);
    }, 800);
  }
}

sendBtn.onclick = processarEntrada;

input.addEventListener("keypress", e => {
  if (e.key === "Enter") processarEntrada();
});

adicionarMensagem("Olá! Eu sou o Copiloto Digital 🚛");
adicionarMensagem("Antes de tudo, como você prefere ser chamado?");
