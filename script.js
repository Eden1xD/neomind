// ===== EFEITO DIGITAÇÃO =====
const text = "NeoMind IA que Ajuda Empresas";
let i = 0;

function typing() {
  const el = document.getElementById("typing");
  if (!el) return;

  if (i < text.length) {
    el.innerHTML += text.charAt(i);
    i++;
    setTimeout(typing, 40);
  }
}

window.onload = typing;


// ===== SCROLL SUAVE =====
function scrollToSection() {
  const section = document.getElementById("sobre");
  if (section) {
    section.scrollIntoView({ behavior: "smooth" });
  }
}


// ===== CHAT IA MELHORADO =====
function responder() {
  const input = document.getElementById("chatInput");
  const chatBox = document.getElementById("chatBox");

  if (!input || !chatBox) return;

  let pergunta = input.value.trim();
  if (!pergunta) return;

  // Mensagem usuário
  chatBox.innerHTML += `<p><strong>Você:</strong> ${pergunta}</p>`;

  input.value = "";

  // Scroll automático
  chatBox.scrollTop = chatBox.scrollHeight;

  // Simula "pensando"
  setTimeout(() => {
    let resposta = gerarResposta(pergunta);

    chatBox.innerHTML += `<p><strong>IA:</strong> ${resposta}</p>`;

    chatBox.scrollTop = chatBox.scrollHeight;
  }, 800); // delay deixa mais real
}


// ===== INTELIGÊNCIA MELHORADA =====
function gerarResposta(pergunta) {
  pergunta = pergunta.toLowerCase();

  if (pergunta.includes("lucro")) {
    return "A IA recomenda analisar custos, identificar desperdícios e prever tendências para aumentar o lucro.";
  }

  if (pergunta.includes("cliente")) {
    return "A IA pode analisar o comportamento dos clientes e sugerir melhorias no atendimento e marketing.";
  }

  if (pergunta.includes("empresa") || pergunta.includes("negócio")) {
    return "A IA ajuda empresas a tomar decisões estratégicas com base em dados e automação de processos.";
  }

  if (pergunta.includes("falindo") || pergunta.includes("prejuízo")) {
    return "A IA sugere revisar custos, analisar dados financeiros e identificar oportunidades de recuperação.";
  }

  return "A IA analisaria seus dados e sugeriria a melhor decisão estratégica baseada em padrões e previsões.";
}


// ===== ENTER PRA ENVIAR =====
document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("chatInput");

  if (input) {
    input.addEventListener("keypress", function(e) {
      if (e.key === "Enter") {
        responder();
      }
    });
  }
});


// ===== PARTICULAS =====
tsParticles.load("particles-js", {
  background: {
    color: "#0a0a0f"
  },
  particles: {
    number: { value: 50 },
    color: { value: "#8a2be2" },
    size: { value: 2 },
    move: {
      enable: true,
      speed: 1
    },
    links: {
      enable: true,
      color: "#8a2be2",
      opacity: 0.3
    }
  }
});


// ===== CHAT TOGGLE (BOLINHA) =====
function toggleChat() {
  const chat = document.getElementById("chatPopup");
  if (!chat) return;

  chat.style.display = chat.style.display === "flex" ? "none" : "flex";
}


// ===== MODAL =====
function abrirModal() {
  const modal = document.getElementById("modalIntegrantes");
  if (modal) modal.style.display = "block";
}

function fecharModal() {
  const modal = document.getElementById("modalIntegrantes");
  if (modal) modal.style.display = "none";
}

const canvas = document.getElementById("bgText");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let texts = [];

function createText() {
  return {
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    speed: 0.3 + Math.random(),
    opacity: 0.05 + Math.random() * 0.1
  };
}

// cria vários "NeoMind"
for (let i = 0; i < 15; i++) {
  texts.push(createText());
}

function animateText() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  texts.forEach(t => {
    ctx.font = "20px Arial";
    ctx.fillStyle = `rgba(138,43,226,${t.opacity})`;
    ctx.fillText("NeoMind", t.x, t.y);

    t.y -= t.speed;

    // reinicia quando sai da tela
    if (t.y < -20) {
      t.y = canvas.height;
      t.x = Math.random() * canvas.width;
    }
  });

  requestAnimationFrame(animateText);
}

animateText();

// RESPONSIVO
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});