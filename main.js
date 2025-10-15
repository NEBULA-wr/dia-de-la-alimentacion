import './style.css'

const foodData = {
  depresion_alimentaria: {
    title: "Depresión Relacionada con la Alimentación",
    type: "disease",
    description: "La mala alimentación puede contribuir al desarrollo de síntomas depresivos y afectar el bienestar emocional.",
    causes: [
      "Deficiencia de nutrientes esenciales como omega-3, vitamina D y complejo B",
      "Consumo excesivo de azúcares refinados y alimentos ultraprocesados",
      "Desbalance en la microbiota intestinal por dieta pobre en fibra",
      "Saltarse comidas o dietas restrictivas extremas",
      "Relación emocional negativa con la comida (culpa, ansiedad)"
    ],
    consequences: "Puede provocar tristeza persistente, fatiga, irritabilidad, dificultad para concentrarse y pérdida de interés en actividades. La depresión alimentaria afecta la calidad de vida y puede empeorar otros problemas de salud.",
    prevention: "Mantén una dieta equilibrada rica en frutas, verduras, granos integrales y grasas saludables. Evita el exceso de azúcares y ultraprocesados. Busca apoyo profesional si tienes síntomas depresivos relacionados con la alimentación."
  },
  anorexia: {
    title: "Anorexia",
    type: "disease",
    description: "Trastorno psicológico caracterizado por la restricción extrema de la ingesta de alimentos y una preocupación excesiva por el peso corporal.",
    causes: [
      "Presión social y cultural sobre la imagen corporal",
      "Baja autoestima y perfeccionismo",
      "Miedo intenso a ganar peso",
      "Factores genéticos y familiares",
      "Relación negativa con la comida"
    ],
    consequences: "Provoca pérdida de peso severa, desnutrición, debilidad, problemas cardíacos y alteraciones hormonales. Afecta gravemente la salud física y mental.",
    prevention: "Fomenta una relación saludable con la comida y la imagen corporal. Busca apoyo psicológico y nutricional ante señales de restricción alimentaria."
  },
  bulimia: {
    title: "Bulimia",
    type: "disease",
    description: "Trastorno alimentario caracterizado por episodios de ingesta excesiva seguidos de conductas compensatorias como el vómito o el uso de laxantes.",
    causes: [
      "Estrés emocional y baja autoestima",
      "Presión social sobre el cuerpo",
      "Relación conflictiva con la comida",
      "Factores genéticos y familiares",
      "Desregulación emocional"
    ],
    consequences: "Puede causar deshidratación, desequilibrios electrolíticos, daño dental, problemas digestivos y afectación psicológica.",
    prevention: "Promueve la alimentación consciente y busca ayuda profesional ante episodios de atracones y conductas compensatorias."
  },
  ortorexia: {
    title: "Ortorexia",
    type: "disease",
    description: "Obsesión patológica por comer saludable que puede afectar la salud mental y social.",
    causes: [
      "Presión social y cultural sobre la alimentación perfecta",
      "Miedo excesivo a los alimentos considerados 'no saludables'",
      "Desinformación nutricional",
      "Perfeccionismo y ansiedad",
      "Baja autoestima"
    ],
    consequences: "Provoca aislamiento social, ansiedad, estrés y desnutrición por restricciones excesivas. Puede afectar la calidad de vida y el bienestar emocional.",
    prevention: "Busca equilibrio en la alimentación, evita extremos y consulta a profesionales de la salud para orientación nutricional adecuada."
  }
};

function initApp() {
  setupSmoothScroll();
  setupModalHandlers();
  setupNutrientMeters();
  setupCTAButton();
  setupScrollAnimations();
}

function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

function setupModalHandlers() {
  const modal = document.getElementById('foodModal');
  const modalBody = modal.querySelector('.modal-body');
  const closeBtn = modal.querySelector('.modal-close');

  document.querySelectorAll('.info-btn').forEach(button => {
    button.addEventListener('click', (e) => {
      const foodType = e.target.getAttribute('data-modal');
      const data = foodData[foodType];

      if (data) {
        modalBody.innerHTML = generateModalContent(data);
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
}

function generateModalContent(data) {
  if (data.type === 'healthy') {
    return `
      <h2>${data.title}</h2>
      <p style="margin-bottom: 24px; color: #7f8c8d; font-size: 1.1rem;">${data.description}</p>

      <h3>Beneficios para tu Salud:</h3>
      <ul style="color: #27ae60;">
        ${data.benefits.map(benefit => `<li>${benefit}</li>`).join('')}
      </ul>

      <h3>Recomendaciones:</h3>
      <p style="color: #2c3e50;">${data.recommendations}</p>
    `;
  } else if (data.type === 'disease') {
    return `
      <h2>${data.title}</h2>
      <p style="margin-bottom: 24px; color: #7f8c8d; font-size: 1.1rem;">${data.description}</p>

      <h3 style="color: #e74c3c;">Causas Principales:</h3>
      <ul style="color: #c0392b;">
        ${data.causes.map(cause => `<li>${cause}</li>`).join('')}
      </ul>

      <h3 style="color: #e74c3c;">Consecuencias para tu Salud:</h3>
      <p style="color: #2c3e50; background-color: #ffcccb; padding: 16px; border-radius: 8px; margin-bottom: 16px;">${data.consequences}</p>

      <h3 style="color: #2ecc71;">Cómo Prevenirla:</h3>
      <p style="color: #2c3e50; background-color: #a8e6cf; padding: 16px; border-radius: 8px;">${data.prevention}</p>
    `;
  } else {
    return `
      <h2>${data.title}</h2>
      <p style="margin-bottom: 24px; color: #7f8c8d; font-size: 1.1rem;">${data.description}</p>

      <h3 style="color: #e74c3c;">Por qué debes evitarlo:</h3>
      <ul style="color: #c0392b;">
        ${data.dangers.map(danger => `<li>${danger}</li>`).join('')}
      </ul>

      <h3 style="color: #e74c3c;">Consecuencias para tu salud:</h3>
      <p style="color: #2c3e50; background-color: #ffcccb; padding: 16px; border-radius: 8px; margin-bottom: 16px;">${data.consequences}</p>

      <h3>Alternativas Saludables:</h3>
      <p style="color: #2c3e50; background-color: #a8e6cf; padding: 16px; border-radius: 8px;">${data.alternatives}</p>
    `;
  }
}

function setupNutrientMeters() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const meterFills = entry.target.querySelectorAll('.meter-fill');
        meterFills.forEach(fill => {
          const percent = fill.getAttribute('data-percent');
          fill.style.setProperty('--meter-width', `${percent}%`);
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  const nutrientsSection = document.querySelector('.micronutrients-section');
  if (nutrientsSection) {
    observer.observe(nutrientsSection);
  }
}

function setupCTAButton() {
  const ctaButton = document.getElementById('startJourney');

  ctaButton.addEventListener('click', () => {
    const messages = [
      '¡Excelente decisión! Tu salud te lo agradecerá.',
      '¡Primer paso hacia una vida más saludable!',
      '¡Comprometido con tu bienestar! Sigue adelante.',
      '¡Tu cuerpo es tu templo, cuídalo bien!'
    ];

    const randomMessage = messages[Math.floor(Math.random() * messages.length)];

    ctaButton.textContent = randomMessage;
    ctaButton.style.background = 'linear-gradient(135deg, #2ecc71 0%, #27ae60 100%)';
    ctaButton.style.color = 'white';

    setTimeout(() => {
      ctaButton.textContent = 'Comprométete con tu Salud';
      ctaButton.style.background = 'white';
      ctaButton.style.color = '#2ecc71';
    }, 3000);

    confetti();
  });
}

function confetti() {
  const colors = ['#2ecc71', '#3498db', '#f39c12', '#e74c3c', '#9b59b6'];
  const confettiCount = 50;

  for (let i = 0; i < confettiCount; i++) {
    const confetti = document.createElement('div');
    confetti.style.position = 'fixed';
    confetti.style.width = '10px';
    confetti.style.height = '10px';
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.left = Math.random() * 100 + '%';
    confetti.style.top = '-10px';
    confetti.style.borderRadius = '50%';
    confetti.style.pointerEvents = 'none';
    confetti.style.zIndex = '9999';
    confetti.style.opacity = '1';

    document.body.appendChild(confetti);

    const duration = Math.random() * 3 + 2;
    const xMovement = (Math.random() - 0.5) * 200;

    confetti.animate([
      {
        transform: 'translateY(0) translateX(0) rotate(0deg)',
        opacity: 1
      },
      {
        transform: `translateY(${window.innerHeight}px) translateX(${xMovement}px) rotate(${Math.random() * 360}deg)`,
        opacity: 0
      }
    ], {
      duration: duration * 1000,
      easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
    });

    setTimeout(() => {
      confetti.remove();
    }, duration * 1000);
  }
}

function setupScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  document.querySelectorAll('.food-card, .nutrient-card, .disease-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.6s ease-out';
    observer.observe(card);
  });
}

document.addEventListener('DOMContentLoaded', initApp);
