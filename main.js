// Interaction for GenAI Mastery Bootcamp

// Curriculum Data
const curriculumData = {
  1: {
    title: "Foundations of Generative AI",
    theme: "De-mystifying the Black Box",
    objectives: [
      "Distinguish between AI, ML, Deep Learning, and GenAI",
      "Trace the evolution of Transformers",
      "Identify real-world GenAI applications across 5 modalities",
      "Understand Ethical AI principles: Bias and Hallucinations",
      "Execute foundational interactions with ChatGPT and Gemini"
    ],
    concepts: ["Transformer Architecture", "Parameters", "Tokens", "Hallucination", "Stochastic Parrot"],
    project: "The Multi-Modal Palette: Create a 3-part product concept using Text, Image, and Script AI.",
    homework: "AI Ethics Audit: Identify bias in a generated story about a CEO and a nurse."
  },
  2: {
    title: "Prompt Engineering Fundamentals",
    theme: "Mastering the Art of Instruction",
    objectives: [
      "Deconstruct prompts into R-T-C-F-C components",
      "Apply zero/one/few-shot prompting techniques",
      "Implement Chain-of-Thought (CoT) reasoning",
      "Use Persona and Socratic prompt patterns",
      "Analyze and debug failed prompts"
    ],
    concepts: ["R-T-C-F-C Framework", "Few-Shot Prompting", "Chain-of-Thought", "Negative Constraints", "Structured Output"],
    project: "The Expert Persona Bot: Create a highly specialized AI mentor (e.g., NASA Engineer).",
    homework: "Prompt Deconstruction: Analyze a 'Mega-Prompt' from the wild."
  },
  3: {
    title: "Context Engineering (Flagship)",
    theme: "Architecture over Prompting",
    objectives: [
      "Define Context Engineering vs. basic prompting",
      "Manage Context Windows and Token Limits",
      "Understand RAG Architecture (Retriever + Generator)",
      "Design effective System Prompts",
      "Optimize tokens for long-term memory"
    ],
    concepts: ["Context Window", "RAG Flow", "Chunking", "Vector Embeddings", "Needle in a Haystack"],
    project: "The Intelligent Wiki: Build a source-grounded expert bot using NotebookLM.",
    homework: "Context Stress Test: Test AI memory limits using 'hidden passwords' in long texts."
  },
  4: {
    title: "The AI Tools Ecosystem",
    theme: "Navigating the 2025 Landscape",
    objectives: [
      "Evaluate the Big 4 LLMs (GPT, Claude, Gemini, Llama)",
      "Navigate Model Hubs like Hugging Face",
      "Understand Closed vs. Open Source models",
      "Assess tool speed and inference latency",
      "Design a personal AI professional stack"
    ],
    concepts: ["Model Hubs", "Quantization", "Inference Speed", "AI Wrappers", "Open Source vs. Proprietary"],
    project: "The 30-Second Mini-Course: Create a landing page using 3 different ecosystem tools.",
    homework: "Local AI Exploration: Test an open-source model using LM Studio or Ollama."
  },
  5: {
    title: "AI Automation & Agents",
    theme: "Building Autonomous Workflows",
    objectives: [
      "Deconstruct the Agent Anatomy (Perception → Reason → Action)",
      "Differentiate Single vs. Multi-agent systems",
      "Understand Function Calling and Tool-Use",
      "Build no-code automations in n8n/Flowise",
      "Implement Human-in-the-Loop checkpoints"
    ],
    concepts: ["Agentic Loops", "ReAct Framework", "Function Calling", "Orchestration", "Feedback Loops"],
    project: "The Auto-Researcher: Build an n8n workflow that performs live web research.",
    homework: "Multi-Agent Design: Draft a blueprint for a 3-agent marketing campaign."
  },
  6: {
    title: "Building Real Projects",
    theme: "The Portfolio Lab",
    objectives: [
      "Synthesize all bootcamp skills into finished products",
      "Apply Source Grounding for personalization",
      "Use multi-tool workflows for multimedia",
      "Package projects for a professional portfolio",
      "Iterate and test project robustness"
    ],
    projects: [
      "AI Resume Builder (ChatGPT + Canva)",
      "AI Study Assistant (NotebookLM + Gemini)",
      "AI Content Creator (Gamma + ChatGPT)",
      "AI Research Bot (Perplexity + NotebookLM)"
    ],
    project: "Build two professional-grade AI tools from the provided blueprints.",
    homework: "Project Packaging: Record a demo video of your best build."
  },
  7: {
    title: "Future of AI + Capstone",
    theme: "The Horizon of Intelligence",
    objectives: [
      "Define AGI and evaluate current safety debates",
      "Map out a personal AI Career Roadmap",
      "Identify 10 validated AI startup/freelance niches",
      "Develop a realistic monetization strategy",
      "Present capstone project and participate in Hackathon"
    ],
    concepts: ["AGI", "Singularity", "Human Premium", "Freelance Roadmap", "Venture AI"],
    project: "The 30-Minute Startup: Design and pitch an AI solution for a random problem.",
    homework: "The First Pitch: Draft a 3-paragraph value prop for a real potential client."
  }
};

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

// Modal Logic
const modal = document.getElementById("dayModal");
const modalBody = document.getElementById("modalBody");
const closeBtn = document.querySelector(".close");

document.querySelectorAll('.day-card').forEach(card => {
  card.addEventListener('click', (e) => {
    const targetCard = e.currentTarget;
    const day = targetCard.getAttribute('data-day');
    console.log('Day card clicked:', day);
    const data = curriculumData[day];
    
    if (data) {
      modalBody.innerHTML = `
        <div class="modal-header">
          <span class="day-num">Day ${day}</span>
          <h2>${data.title}</h2>
          <p style="color: var(--cyan); font-weight: 600;">Theme: ${data.theme}</p>
        </div>
        
        <div class="modal-section">
          <h4>Learning Objectives</h4>
          <ul>
            ${data.objectives.map(obj => `<li>${obj}</li>`).join('')}
          </ul>
        </div>
        
        <div class="modal-section">
          <h4>Project & Homework</h4>
          <p style="color: var(--text); margin-bottom: 0.5rem;"><strong>Mini-Project:</strong> ${data.project}</p>
          <p style="color: var(--text-muted);"><strong>Assignment:</strong> ${data.homework}</p>
        </div>

        <div class="modal-section">
          <h4>Key Concepts</h4>
          <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
            ${(data.concepts || []).map(concept => `<span class="tool-tag">${concept}</span>`).join('')}
          </div>
        </div>
      `;
      modal.style.display = "block";
      document.body.style.overflow = "hidden"; // Prevent background scroll
    }
  });
});

closeBtn.onclick = () => {
  modal.style.display = "none";
  document.body.style.overflow = "auto";
};

window.onclick = (event) => {
  if (event.target == modal) {
    modal.style.display = "none";
    document.body.style.overflow = "auto";
  }
};

// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

document.querySelectorAll('.day-card, .tool-item, #features .glass, #careers .glass').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'all 0.6s ease-out';
  observer.observe(el);
});

console.log('GenAI Mastery Bootcamp Application v1.1 Initialized');
