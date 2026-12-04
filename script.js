// Menu mobile
const menuToggle = document.getElementById("menuToggle");
const mobileDrawer = document.getElementById("mobileDrawer");

if (menuToggle && mobileDrawer) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mobileDrawer.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mobileDrawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileDrawer.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Filtro dos 12 cards de projetos no HTML
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll("#projectsGrid .project-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const selected = btn.dataset.filter;
    projectCards.forEach((card) => {
      const match = selected === "Todos" || card.dataset.category === selected;
      card.classList.toggle("hidden", !match);
    });
  });
});

// Preencher segmento ao clicar em "Solicitar orçamento" nos cards de soluções
const clientTypeSelect = document.getElementById("clientType");
document.querySelectorAll(".solution-link").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (clientTypeSelect && btn.dataset.segment) {
      clientTypeSelect.value = btn.dataset.segment;
    }
    document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" });
  });
});

// Simulador de economia
const simulatorForm = document.getElementById("simulatorForm");
const billInput = document.getElementById("billInput");
const segmentSim = document.getElementById("segmentSim");
const monthlySavingEl = document.getElementById("monthlySaving");
const annualSavingEl = document.getElementById("annualSaving");
const estimatedKwpEl = document.getElementById("estimatedKwp");
const fiveYearSavingEl = document.getElementById("fiveYearSaving");

function formatBRL(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function updateSimulation() {
  if (!billInput || !segmentSim) return;
  const bill = Math.max(0, Number(billInput.value) || 0);
  const factor = Number(segmentSim.value) || 0.88;

  const monthly = bill * factor;
  const annual = monthly * 12;
  const fiveYear = annual * 5;
  const estimatedKwh = bill / 0.92;
  const kwp = estimatedKwh / 120;

  if (monthlySavingEl) monthlySavingEl.textContent = formatBRL(monthly);
  if (annualSavingEl) annualSavingEl.textContent = formatBRL(annual);
  if (fiveYearSavingEl) fiveYearSavingEl.textContent = formatBRL(fiveYear);
  if (estimatedKwpEl) {
    estimatedKwpEl.textContent = `${kwp.toFixed(2).replace(".", ",")} kWp`;
  }
}

if (simulatorForm) {
  simulatorForm.addEventListener("submit", (e) => {
    e.preventDefault();
    updateSimulation();
  });
  billInput?.addEventListener("input", updateSimulation);
  segmentSim?.addEventListener("change", updateSimulation);
  updateSimulation();
}

// FAQ
const faqData = [
  {
    q: "O sistema solar funciona em dias nublados ou chuvosos?",
    a: "Sim. Os painéis continuam gerando energia com a radiação difusa, em menor intensidade do que em dias de sol pleno.",
  },
  {
    q: "Qual é o prazo médio de instalação e homologação?",
    a: "A instalação física costuma ser rápida, e o prazo total inclui análise técnica e aprovação junto à concessionária local.",
  },
  {
    q: "Como funciona a manutenção dos módulos e inversores?",
    a: "A manutenção é simples: inspeções periódicas e limpeza quando houver acúmulo de poeira, folhas ou sujeira.",
  },
  {
    q: "A energia solar valoriza o imóvel?",
    a: "Sim. Reduzir custos fixos de energia torna o imóvel ou propriedade rural mais atrativo e eficiente.",
  },
];

const faqList = document.getElementById("faqList");
if (faqList) {
  faqData.forEach((item) => {
    const wrapper = document.createElement("div");
    wrapper.className = "faq-item";
    wrapper.innerHTML = `
      <button type="button" class="faq-question">
        <span>${item.q}</span>
        <span>+</span>
      </button>
      <div class="faq-answer">${item.a}</div>
    `;
    const btn = wrapper.querySelector(".faq-question");
    btn.addEventListener("click", () => {
      wrapper.classList.toggle("open");
    });
    faqList.appendChild(wrapper);
  });
}

// Formulário de orçamento
const quoteForm = document.getElementById("quoteForm");
const quoteFeedback = document.getElementById("quoteFeedback");

if (quoteForm && quoteFeedback) {
  quoteForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("clientName")?.value.trim();
    const contact = document.getElementById("clientContact")?.value.trim();
    const city = document.getElementById("clientCity")?.value.trim();
    const type = document.getElementById("clientType")?.value;

    if (!name || !contact || !city || !type) {
      quoteFeedback.style.color = "#dc2626";
      quoteFeedback.textContent = "Preencha todos os campos obrigatórios (*).";
      return;
    }

    quoteFeedback.style.color = "#0d9468";
    quoteFeedback.textContent = `Solicitação registrada para ${name} (${type} — ${city}).`;
    quoteForm.reset();
  });
}