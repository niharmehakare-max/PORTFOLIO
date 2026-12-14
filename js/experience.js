/* ============================================
   EXPERIENCE - Work history and details
   ============================================ */

function initExperience() {
  const aboutOverlay = document.getElementById('about-overlay');
  const projectsOverlay = document.getElementById('projects-overlay');
  const experienceBtn = document.getElementById('nav-experience-btn');
  const experienceOverlay = document.getElementById('experience-overlay');
  const experienceClose = document.getElementById('experience-close');
  const workLog = document.getElementById('exp-timeline-cards');

  // Newest first. The list and detail badges share this order.
  const experiencesData = [
    {
      startDate: "June 2026",
      endDate: "August 2026",
      role: "AI Team Lead",
      company: "Computational Intelligence Society",
      title: "Dual-Model ML Malware Detection Pipeline",
      bullets: [
        "Led a 4-member team building an ML-based malware-detection pipeline that combines a 174-feature static PE analyzer with a 33-feature live-behavior model to classify executables as benign or malicious.",
        "Trained and tuned both Random Forest classifiers — a 300-tree static-PE model and a behavioral model trained on live-process telemetry — and engineered a synthetic testing dataset to validate accuracy.",
        "Built the static-analysis feature-extraction pipeline with pefile, engineering a 174-dimension feature vector from executable headers, sections, imports, and data directories."
      ],
      tags: ["Random Forest (300-Tree)", "pefile (174 Features)", "Behavioral Telemetry", "Cybersecurity AI"]
    },
    {
      startDate: "January 2026",
      endDate: "May 2026",
      role: "AI Team Lead | Industry Sponsored",
      company: "Atlas CorpCo – Pune",
      title: "Full-Stack Alloy Identification Platform",
      bullets: [
        "Led development of a full-stack alloy identification platform that eliminates manual metal identification — given a composition profile, it returns matching alloy grades.",
        "Implemented alloy ranking and query-processing workflows to surface relevant alloy candidates based on composition similarity.",
        "Developed backend APIs and business logic to extract chemical composition data from PDF reports for matching against alloy databases."
      ],
      tags: ["Full-Stack", "PDF Composition Extraction", "Similarity Ranking", "REST APIs"]
    },
    {
      startDate: "January 2026",
      endDate: "May 2026",
      role: "AI Team Lead | Industry Sponsored",
      company: "Atlas CorpCo – Pune",
      title: "CAD Error Detection Platform",
      bullets: [
        "Designed and implemented a computer vision pipeline using OpenCV and Tesseract OCR to extract annotations and error information from technical CAD drawings.",
        "Led the team in building an AI-powered error-logging platform that automated a design-finalization review previously requiring 5–6 hours of manual work per drawing, retaining a final human check for security-critical sign-off.",
        "Built the backend workflow for automated error ingestion, classification, and severity-based prioritization, enabling real-time dashboard reporting."
      ],
      tags: ["OpenCV", "Tesseract OCR", "Computer Vision", "Human-in-the-Loop"]
    },
    {
      startDate: "July 2025",
      endDate: "December 2025",
      role: "AI Team Lead | Industry Sponsored",
      company: "Passion Info Tech – Pune",
      title: "RAG-Based Semantic Search System",
      bullets: [
        "Led a 5-member team in building a RAG-based semantic search system for religious sculptures, enabling theme-based queries and knowledge discovery.",
        "Designed the retrieval pipeline using embeddings and vector search, indexing nearly the complete text of the Bhagavad Gita, Quran, and Bible to fetch theme-relevant verses.",
        "Integrated LLM-based summarization to generate concise, context-aware responses and managed project execution and stakeholder communication."
      ],
      tags: ["RAG System", "Vector Search", "Embeddings", "LLM Summarization"]
    }
  ];

  const shortDate = date => date.slice(0, 3) + ' ' + date.slice(-4);
  experiencesData.forEach((item, index) => {
    const entry = document.createElement('button');
    entry.type = 'button';
    entry.className = 'work-entry';
    entry.setAttribute('aria-haspopup', 'dialog');
    entry.innerHTML = '<span class="work-date">' + (index === 0 ? '<b>Latest</b>' : '') +
      shortDate(item.startDate) + ' – ' + shortDate(item.endDate) + '</span>' +
      '<span class="work-title">' + item.title + '<small>' + item.company + '</small></span>' +
      '<span class="work-view">Details ↗</span>';
    entry.addEventListener('click', () => openExpModal(item, index));
    workLog.appendChild(entry);
  });

  const modal = document.getElementById('paper-exp-modal');
  function openExpModal(item, index) {
    document.getElementById('modal-badge').textContent = `EXP_0${index + 1}`;
    document.getElementById('modal-date').textContent = `${item.startDate} – ${item.endDate}`;
    document.getElementById('modal-title').textContent = item.title;
    document.getElementById('modal-role').textContent = item.role;
    document.getElementById('modal-company').textContent = item.company;

    const bulletsList = document.getElementById('modal-bullets');
    bulletsList.innerHTML = item.bullets.map(b => `<li>${b}</li>`).join('');

    const tagsDiv = document.getElementById('modal-tags');
    tagsDiv.innerHTML = item.tags.map(t => `<span class="paper-tag">${t}</span>`).join('');

    modal.showModal();
    modal.scrollTop = 0;
  }

  document.getElementById('paper-modal-close').addEventListener('click', () => modal.close());
  modal.addEventListener('click', event => {
    if (event.target === modal) modal.close();
  });

  function openExperience() {
    if (aboutOverlay) aboutOverlay.classList.remove('active');
    if (projectsOverlay) projectsOverlay.classList.remove('active');
    const contactOverlay = document.getElementById('contact-overlay');
    if (contactOverlay) contactOverlay.classList.remove('active');
    const gamingOverlay = document.getElementById('gaming-overlay');
    const spotifyOverlay = document.getElementById('spotify-overlay');
    if (gamingOverlay) gamingOverlay.classList.remove('active');
    if (spotifyOverlay) spotifyOverlay.classList.remove('active');
    experienceOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    document.getElementById('experience-scroll').scrollTop = 0;
    if (window.spatialWorld && window.spatialWorld.isFull3DMode && typeof window.spatialWorld.navigateToZone === 'function') {
      window.spatialWorld.navigateToZone('experience');
    }
  }

  function closeExperience(enter3D = false) {
    modal.close();
    experienceOverlay.classList.remove('active');
    document.body.style.overflow = '';
    if (window.spatialWorld && (enter3D || window.spatialWorld.isFull3DMode)) {
      if (enter3D && !window.spatialWorld.isFull3DMode && typeof window.spatialWorld.toggleFull3DMode === 'function') {
        window.spatialWorld.toggleFull3DMode();
      }
      if (typeof window.spatialWorld.navigateToZone === 'function') {
        window.spatialWorld.navigateToZone('experience');
      }
      if (window.spatialWorld.audioEngine) {
        window.spatialWorld.audioEngine.playTempleGong(140);
      }
    }
  }

  window.openExperience = openExperience;
  window.closeExperience = closeExperience;

  if (experienceBtn && experienceOverlay) {
    experienceBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      openExperience();
    });

    if (experienceClose) {
      experienceClose.addEventListener('click', (e) => {
        e.preventDefault();
        closeExperience(false);
      });
    }

    const expReturnBtn = document.getElementById('experience-return-3d');
    if (expReturnBtn) {
      expReturnBtn.addEventListener('click', (e) => {
        e.preventDefault();
        closeExperience(true);
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && experienceOverlay.classList.contains('active')) {
        if (!modal.open) closeExperience();
      }
    });
  }
}
