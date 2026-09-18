/**
 * .NET & Full-Stack Interview Preparation Portal
 * Main Application Logic
 */

(function () {
  'use strict';

  // Topic Metadata Configuration
  const TOPIC_CONFIG = {
    csharp: {
      title: "C# Questions",
      subtitle: "Foundations, OOPs, Memory Management, GC, Async/Await, and C# Features",
      icon: "⚡"
    },
    core: {
      title: ".NET Core & ASP.NET",
      subtitle: "Architecture, Middleware, Dependency Injection, Startup Pipeline, and Configuration",
      icon: "⚙️"
    },
    sql: {
      title: "SQL Server",
      subtitle: "Queries, Indexes, Stored Procedures, Transactions, Locks, and Performance Tuning",
      icon: "🗄️"
    },
    angular: {
      title: "Angular Framework",
      subtitle: "Components, Directives, Services, RxJS Observables, Forms, Routing, and State",
      icon: "🅰️"
    },
    solid: {
      title: "SOLID & Design Patterns",
      subtitle: "Software Principles, Gang of Four Patterns, Clean Architecture, and Best Practices",
      icon: "📐"
    },
    microservices: {
      title: "Microservices & Distributed Systems",
      subtitle: "Microservices Architecture, Saga, CQRS, Message Brokers, Idempotency, and Resilience",
      icon: "🧩"
    },
    azure: {
      title: "Azure Cloud",
      subtitle: "Serverless Functions, Logic Apps, Service Bus, Key Vault, IAM, and Blob Storage",
      icon: "☁️"
    },
    WEBAPI: {
      title: "Web API & REST Services",
      subtitle: "REST Principles, Status Codes, Versioning, Security, Action Filters, and Best Practices",
      icon: "🌐"
    },
    ENTITYFRAMEWORK: {
      title: "Entity Framework Core",
      subtitle: "ORM, Performance, Loading Strategies (Eager/Lazy/Explicit), AsNoTracking, and Transactions",
      icon: "📦"
    },
    LINQ: {
      title: "LINQ (Language Integrated Query)",
      subtitle: "Deferred vs Immediate Execution, Query Operators, Performance, and Projections",
      icon: "🔍"
    },
    SCENARIO: {
      title: "Scenario & Architecture Questions",
      subtitle: "Production Troubleshooting, High CPU/Memory Leaks, Slow Database Queries, and Real-World Scenarios",
      icon: "💡"
    },
    favorites: {
      title: "Starred Questions",
      subtitle: "Your Personal Collection of Bookmarked Questions for Fast Review",
      icon: "⭐"
    }
  };

  const BUILTIN_FILENAMES = {
    csharp: "csharp-data.js",
    core: "core-data.js",
    sql: "sql-data.js",
    angular: "angular-data.js",
    solid: "solid-data.js",
    microservices: "microservices-data.js",
    azure: "azure-data.js",
    WEBAPI: "webapi-data.js",
    ENTITYFRAMEWORK: "entity-data.js",
    LINQ: "linq-data.js",
    SCENARIO: "scenario-data.js"
  };

  const CUSTOM_TOPICS_STORAGE_KEY = 'interview_custom_topics';
  const CUSTOM_DATA_PREFIX = 'interview_custom_data_';

  // State
  let currentTopic = 'csharp';
  let currentVisibleQuestions = []; // Array of { topic, title, answer }
  let activeModalIndex = -1;
  let activeQuestionObj = null;
  let favorites = [];
  let customTopics = {};
  let dataDirectoryHandle = null;

  // Dragging State
  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let modalInitialLeft = 0;
  let modalInitialTop = 0;

  // DOM Elements
  const topHeaderEl = document.getElementById('topHeader');
  const navToggleBtn = document.getElementById('navToggleBtn');
  const searchWrapperEl = document.getElementById('searchWrapper');
  const topicListEl = document.getElementById('topicList');
  const questionsGridEl = document.getElementById('questionsGrid');
  const searchInputEl = document.getElementById('searchInput');
  const clearSearchBtnEl = document.getElementById('clearSearchBtn');
  const activeTopicTitleEl = document.getElementById('activeTopicTitle');
  const activeTopicSubtitleEl = document.getElementById('activeTopicSubtitle');
  const resultCountPillEl = document.getElementById('resultCountPill');
  const emptyStateEl = document.getElementById('emptyState');
  const sidebarEl = document.getElementById('sidebar');
  const sidebarToggleBtn = document.getElementById('sidebarToggleBtn');
  const sidebarCloseBtn = document.getElementById('sidebarCloseBtn');
  const sidebarBackdropEl = document.getElementById('sidebarBackdrop');
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const themeIconEl = document.getElementById('themeIcon');
  const totalQuestionsCountEl = document.getElementById('totalQuestionsCount');

  // Modal DOM Elements
  const popupModalEl = document.getElementById('popupModal');
  const modalCardEl = document.getElementById('modalCard');
  const modalHeaderEl = document.getElementById('modalHeader');
  const dragHandleEl = document.getElementById('dragHandle');
  const modalTitleEl = document.getElementById('modalTitle');
  const modalTopicBadgeEl = document.getElementById('modalTopicBadge');
  const answerContentEl = document.getElementById('answerContent');
  const favoriteBtnEl = document.getElementById('favoriteBtn');
  const favoriteIconEl = document.getElementById('favoriteIcon');
  const prevQuestionBtnEl = document.getElementById('prevQuestionBtn');
  const nextQuestionBtnEl = document.getElementById('nextQuestionBtn');
  const modalIndexTrackerEl = document.getElementById('modalIndexTracker');
  const modalBodyEl = document.getElementById('modalBody');

  // Topic Manager Modal Elements
  const topicManagerModalEl = document.getElementById('topicManagerModal');
  const tabTopicListBtn = document.getElementById('tabTopicListBtn');
  const tabCreateTopicBtn = document.getElementById('tabCreateTopicBtn');
  const tabAddQuestionBtn = document.getElementById('tabAddQuestionBtn');
  const topicTabListEl = document.getElementById('topicTabList');
  const topicTabCreateEl = document.getElementById('topicTabCreate');
  const topicTabQuestionEl = document.getElementById('topicTabQuestion');
  const topicManagerGridEl = document.getElementById('topicManagerGrid');
  const newTopicNameEl = document.getElementById('newTopicName');
  const newTopicKeyEl = document.getElementById('newTopicKey');
  const newTopicIconEl = document.getElementById('newTopicIcon');
  const newTopicSubtitleEl = document.getElementById('newTopicSubtitle');
  const modalQuestionTopicSelectEl = document.getElementById('modalQuestionTopicSelect');
  const modalQuestionTitleEl = document.getElementById('modalQuestionTitle');
  const modalQuestionAnswerEl = document.getElementById('modalQuestionAnswer');
  const modalAnswerPreviewEl = document.getElementById('modalAnswerPreview');
  const managerConnectFolderBtnEl = document.getElementById('managerConnectFolderBtn');
  const managerFolderStatusEl = document.getElementById('managerFolderStatus');
  const diskStatusHintEl = document.getElementById('diskStatusHint');

  /* ==========================================================================
     Helper Functions for Data Access
     ========================================================================== */
  function getTopicData(topicKey) {
    if (!window.data) return {};
    if (window.data[topicKey]) return window.data[topicKey];
    const upper = topicKey.toUpperCase();
    if (window.data[upper]) return window.data[upper];
    const lower = topicKey.toLowerCase();
    if (window.data[lower]) return window.data[lower];
    return {};
  }

  function getAllQuestionsList() {
    const list = [];
    if (!window.data) return list;

    for (const key of Object.keys(TOPIC_CONFIG)) {
      if (key === 'favorites') continue;
      const topicObj = getTopicData(key);
      for (const [title, item] of Object.entries(topicObj)) {
        list.push({
          topic: key,
          title: title,
          answer: item && item.answer ? item.answer : ""
        });
      }
    }
    return list;
  }

  function getTopicDisplayName(topicKey) {
    return TOPIC_CONFIG[topicKey] ? TOPIC_CONFIG[topicKey].title.replace(" Questions", "") : topicKey;
  }

  /* ==========================================================================
     Initialization & Counts
     ========================================================================== */
  function initApp() {
    loadCustomTopics();
    loadFavorites();
    loadTheme();
    renderSidebarTopics();
    updateTopicCounts();
    selectTopic('csharp');
    attachEventListeners();
  }

  function updateTopicCounts() {
    let totalAll = 0;
    for (const key of Object.keys(TOPIC_CONFIG)) {
      if (key === 'favorites') {
        const favEl = document.getElementById('count-favorites');
        if (favEl) favEl.textContent = favorites.length;
        continue;
      }
      const dataObj = getTopicData(key);
      const count = Object.keys(dataObj).length;
      totalAll += count;
      const countEl = document.getElementById(`count-${key}`);
      if (countEl) countEl.textContent = count;
    }
    if (totalQuestionsCountEl) {
      totalQuestionsCountEl.textContent = `${totalAll}+`;
    }
  }

  /* ==========================================================================
     Topic Selection & Rendering
     ========================================================================== */
  window.selectTopic = function (topicKey) {
    currentTopic = topicKey;

    // Reset search input
    if (searchInputEl.value.trim()) {
      searchInputEl.value = "";
      clearSearchBtnEl.style.display = "none";
    }

    // Update active sidebar item
    document.querySelectorAll('.topic-item').forEach(btn => {
      const match = btn.getAttribute('data-topic') === topicKey;
      btn.classList.toggle('active', match);
    });

    // Update banner metadata
    const config = TOPIC_CONFIG[topicKey] || {
      title: topicKey,
      subtitle: "Questions and Answers",
      icon: "📖"
    };

    activeTopicTitleEl.textContent = `${config.icon} ${config.title}`;
    activeTopicSubtitleEl.textContent = config.subtitle;

    // Load questions
    if (topicKey === 'favorites') {
      renderFavorites();
    } else {
      const topicData = getTopicData(topicKey);
      currentVisibleQuestions = Object.entries(topicData).map(([title, item]) => ({
        topic: topicKey,
        title: title,
        answer: item && item.answer ? item.answer : ""
      }));
      renderQuestionsGrid(currentVisibleQuestions);
    }

    // Automatically close floating sidebar on half-screen/mobile screens upon selecting a topic
    if (window.innerWidth <= 1024) {
      closeFloatingSidebar();
    }
  };

  function renderFavorites() {
    currentVisibleQuestions = [];
    for (const fav of favorites) {
      const topicData = getTopicData(fav.topic);
      const item = topicData[fav.title];
      if (item) {
        currentVisibleQuestions.push({
          topic: fav.topic,
          title: fav.title,
          answer: item.answer || ""
        });
      } else {
        currentVisibleQuestions.push({
          topic: fav.topic,
          title: fav.title,
          answer: "<p>Answer content is available in question repository.</p>"
        });
      }
    }
    renderQuestionsGrid(currentVisibleQuestions, true);
  }

  function renderQuestionsGrid(questions, isFavoritesMode = false) {
    questionsGridEl.innerHTML = "";

    if (questions.length === 0) {
      emptyStateEl.style.display = "block";
      questionsGridEl.style.display = "none";
      resultCountPillEl.textContent = "0 Questions";
      return;
    }

    emptyStateEl.style.display = "none";
    questionsGridEl.style.display = "flex";

    const isGlobalSearch = searchInputEl.value.trim().length > 0;
    resultCountPillEl.textContent = `Showing ${questions.length} Question${questions.length === 1 ? '' : 's'}`;

    const fragment = document.createDocumentFragment();

    questions.forEach((q, index) => {
      const btn = document.createElement('button');
      btn.className = 'question-btn';
      btn.type = 'button';

      const isStarred = isQuestionFavorite(q.topic, q.title);
      if (isStarred) {
        btn.classList.add('bookmarked');
      }

      let btnHtml = '';

      // Topic tag (useful during global search or favorites mode)
      if (isGlobalSearch || isFavoritesMode) {
        const topicName = getTopicDisplayName(q.topic);
        btnHtml += `<span class="question-btn-topic-tag">${escapeHtml(topicName)}</span> `;
      }

      // Title with optional search highlight
      const searchQuery = searchInputEl.value.trim();
      let displayTitle = escapeHtml(q.title);
      if (searchQuery) {
        const regex = new RegExp(`(${escapeRegExp(searchQuery)})`, 'gi');
        displayTitle = displayTitle.replace(regex, '<span class="search-highlight">$1</span>');
      }

      btnHtml += `<span class="question-btn-text">${displayTitle}</span>`;

      if (isStarred) {
        btnHtml += `<span class="question-btn-star" title="Bookmarked">★</span>`;
      }

      btn.innerHTML = btnHtml;
      btn.addEventListener('click', () => {
        openQuestionModalByIndex(index);
      });

      fragment.appendChild(btn);
    });

    questionsGridEl.appendChild(fragment);
  }

  /* ==========================================================================
     Global Search Across All Topics
     ========================================================================== */
  window.searchQuestion = function () {
    const query = searchInputEl.value.trim().toLowerCase();

    if (!query) {
      clearSearchBtnEl.style.display = "none";
      window.selectTopic(currentTopic);
      return;
    }

    clearSearchBtnEl.style.display = "flex";

    // De-activate sidebar item highlights during global search
    document.querySelectorAll('.topic-item').forEach(btn => btn.classList.remove('active'));

    const all = getAllQuestionsList();
    const matches = all.filter(q => {
      const inTitle = q.title.toLowerCase().includes(query);
      const inAnswer = q.answer.toLowerCase().includes(query);
      return inTitle || inAnswer;
    });

    // Rank: title matches first
    matches.sort((a, b) => {
      const aInTitle = a.title.toLowerCase().includes(query);
      const bInTitle = b.title.toLowerCase().includes(query);
      if (aInTitle && !bInTitle) return -1;
      if (!aInTitle && bInTitle) return 1;
      return 0;
    });

    activeTopicTitleEl.textContent = `🔍 Search Results`;
    activeTopicSubtitleEl.textContent = `Searching across all topics for "${query}"`;
    resultCountPillEl.textContent = `${matches.length} Match${matches.length === 1 ? '' : 'es'}`;

    currentVisibleQuestions = matches;
    renderQuestionsGrid(matches);
  };

  window.clearSearch = function () {
    searchInputEl.value = "";
    clearSearchBtnEl.style.display = "none";
    collapseSearch();
    window.selectTopic(currentTopic || 'csharp');
  };

  /* ==========================================================================
     Interactive Answer Popup Modal
     ========================================================================== */
  function openQuestionModalByIndex(index) {
    if (index < 0 || index >= currentVisibleQuestions.length) return;

    activeModalIndex = index;
    activeQuestionObj = currentVisibleQuestions[index];

    // Populate modal title & topic
    modalTitleEl.textContent = activeQuestionObj.title;
    modalTitleEl.title = activeQuestionObj.title;
    modalTopicBadgeEl.textContent = getTopicDisplayName(activeQuestionObj.topic);

    // Populate answer HTML
    answerContentEl.innerHTML = activeQuestionObj.answer || "<p>No answer details available.</p>";

    // Attach copy button to any code blocks in answer
    enhanceCodeBlocks(answerContentEl);

    // Update star button
    updateFavoriteBtnState();

    // Update navigation tracker
    modalIndexTrackerEl.textContent = `Question ${index + 1} of ${currentVisibleQuestions.length}`;
    prevQuestionBtnEl.disabled = index === 0;
    nextQuestionBtnEl.disabled = index === currentVisibleQuestions.length - 1;

    // Reset scroll & position
    centerModal();
    popupModalEl.classList.add('active');
    modalBodyEl.scrollTop = 0;
    modalBodyEl.focus();
  }

  function enhanceCodeBlocks(container) {
    const preBlocks = container.querySelectorAll('pre');
    preBlocks.forEach(pre => {
      if (pre.querySelector('.pre-copy-btn')) return;

      const copyBtn = document.createElement('button');
      copyBtn.className = 'pre-copy-btn';
      copyBtn.textContent = 'Copy';
      copyBtn.title = 'Copy code snippet';
      copyBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const codeText = pre.querySelector('code') ? pre.querySelector('code').innerText : pre.innerText;
        copyToClipboard(codeText, 'Code copied to clipboard!');
        copyBtn.textContent = 'Copied!';
        setTimeout(() => {
          copyBtn.textContent = 'Copy';
        }, 1500);
      });

      pre.appendChild(copyBtn);
    });
  }

  window.navigateQuestion = function (direction) {
    const nextIndex = activeModalIndex + direction;
    if (nextIndex >= 0 && nextIndex < currentVisibleQuestions.length) {
      openQuestionModalByIndex(nextIndex);
    }
  };

  window.closePopup = function () {
    popupModalEl.classList.remove('active');
    activeQuestionObj = null;
    activeModalIndex = -1;
  };

  function centerModal() {
    modalCardEl.style.left = "50%";
    modalCardEl.style.top = "50%";
    modalCardEl.style.transform = "translate(-50%, -50%)";
    modalCardEl.style.margin = "0";
  }

  /* ==========================================================================
     Draggable Modal Logic
     ========================================================================== */
  function onMouseDownDrag(e) {
    // Only drag from handle and not buttons/links
    if (e.target.closest('.modal-header-actions') || e.target.closest('button')) return;

    isDragging = true;
    dragStartX = e.clientX;
    dragStartY = e.clientY;

    const rect = modalCardEl.getBoundingClientRect();
    modalInitialLeft = rect.left;
    modalInitialTop = rect.top;

    modalCardEl.style.transform = "none";
    modalCardEl.style.left = `${modalInitialLeft}px`;
    modalCardEl.style.top = `${modalInitialTop}px`;

    document.addEventListener('mousemove', onMouseMoveDrag);
    document.addEventListener('mouseup', onMouseUpDrag);
    e.preventDefault();
  }

  function onMouseMoveDrag(e) {
    if (!isDragging) return;

    const deltaX = e.clientX - dragStartX;
    const deltaY = e.clientY - dragStartY;

    let newX = modalInitialLeft + deltaX;
    let newY = modalInitialTop + deltaY;

    // Window boundary clamping
    const maxW = window.innerWidth - modalCardEl.offsetWidth;
    const maxH = window.innerHeight - modalCardEl.offsetHeight;

    newX = Math.max(10, Math.min(newX, maxW - 10));
    newY = Math.max(10, Math.min(newY, maxH - 10));

    modalCardEl.style.left = `${newX}px`;
    modalCardEl.style.top = `${newY}px`;
  }

  function onMouseUpDrag() {
    isDragging = false;
    document.removeEventListener('mousemove', onMouseMoveDrag);
    document.removeEventListener('mouseup', onMouseUpDrag);
  }

  /* ==========================================================================
     Interview Mode (Random Question Generator)
     ========================================================================== */
  window.randomQuestion = function () {
    const all = getAllQuestionsList();
    if (all.length === 0) return;

    const randomIndex = Math.floor(Math.random() * all.length);
    const chosen = all[randomIndex];

    // Make sure all questions list is available in visible pool
    currentVisibleQuestions = all;
    openQuestionModalByIndex(randomIndex);

    showToast(`🎲 Practicing: ${chosen.title.substring(0, 45)}...`);
  };

  /* ==========================================================================
     Clipboard & Notifications
     ========================================================================== */
  window.copyCurrentQuestion = function () {
    if (!activeQuestionObj) return;
    copyToClipboard(activeQuestionObj.title, 'Question copied to clipboard!');
  };

  window.copyCurrentAnswer = function () {
    if (!activeQuestionObj) return;
    const plainText = answerContentEl.innerText || answerContentEl.textContent;
    copyToClipboard(plainText, 'Answer copied to clipboard!');
  };

  function copyToClipboard(text, successMessage) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        showToast(successMessage);
      }).catch(() => {
        fallbackCopy(text, successMessage);
      });
    } else {
      fallbackCopy(text, successMessage);
    }
  }

  function fallbackCopy(text, successMessage) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      showToast(successMessage);
    } catch (e) {
      showToast('Failed to copy to clipboard.');
    }
    document.body.removeChild(textarea);
  }

  function showToast(message) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 2200);
  }

  /* ==========================================================================
     Favorites / Bookmarks
     ========================================================================== */
  function loadFavorites() {
    try {
      const saved = localStorage.getItem('interview_favorites');
      favorites = saved ? JSON.parse(saved) : [];
    } catch (e) {
      favorites = [];
    }
  }

  function saveFavorites() {
    try {
      localStorage.setItem('interview_favorites', JSON.stringify(favorites));
    } catch (e) {}
    updateTopicCounts();
  }

  function isQuestionFavorite(topic, title) {
    return favorites.some(f => f.topic === topic && f.title === title);
  }

  window.toggleCurrentFavorite = function () {
    if (!activeQuestionObj) return;

    const idx = favorites.findIndex(f => f.topic === activeQuestionObj.topic && f.title === activeQuestionObj.title);
    if (idx >= 0) {
      favorites.splice(idx, 1);
      showToast('Removed from Starred Questions');
    } else {
      favorites.push({
        topic: activeQuestionObj.topic,
        title: activeQuestionObj.title
      });
      showToast('★ Added to Starred Questions');
    }

    saveFavorites();
    updateFavoriteBtnState();

    // Re-render current view if in favorites view
    if (currentTopic === 'favorites') {
      renderFavorites();
    } else {
      renderQuestionsGrid(currentVisibleQuestions);
    }
  };

  function updateFavoriteBtnState() {
    if (!activeQuestionObj) return;
    const isFav = isQuestionFavorite(activeQuestionObj.topic, activeQuestionObj.title);
    if (isFav) {
      favoriteBtnEl.classList.add('starred');
      favoriteIconEl.textContent = '★';
      favoriteBtnEl.title = 'Remove from Starred';
    } else {
      favoriteBtnEl.classList.remove('starred');
      favoriteIconEl.textContent = '☆';
      favoriteBtnEl.title = 'Add to Starred';
    }
  }

  /* ==========================================================================
     Theme Management (Dark / Light)
     ========================================================================== */
  function loadTheme() {
    const savedTheme = localStorage.getItem('interview_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    themeIconEl.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
  }

  window.toggleTheme = function () {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    themeIconEl.textContent = next === 'dark' ? '☀️' : '🌙';
    localStorage.setItem('interview_theme', next);
    showToast(`${next === 'dark' ? '🌙 Dark' : '☀️ Light'} theme activated`);
  };

  /* ==========================================================================
     Sidebar Toggle & Floating Drawer Controls
     ========================================================================== */
  function openFloatingSidebar() {
    sidebarEl.classList.add('mobile-open');
    if (sidebarBackdropEl) sidebarBackdropEl.classList.add('active');
  }

  function closeFloatingSidebar() {
    sidebarEl.classList.remove('mobile-open');
    if (sidebarBackdropEl) sidebarBackdropEl.classList.remove('active');
  }

  let lastToggleTime = 0;
  function toggleSidebar(e) {
    if (e && e.preventDefault) e.preventDefault();
    const now = Date.now();
    if (now - lastToggleTime < 250) return;
    lastToggleTime = now;

    if (window.innerWidth <= 1024) {
      if (sidebarEl.classList.contains('mobile-open')) {
        closeFloatingSidebar();
      } else {
        openFloatingSidebar();
      }
    } else {
      sidebarEl.classList.toggle('collapsed');
    }
  }

  /* ==========================================================================
     Search Box Expansion Controls
     ========================================================================== */
  function expandSearch() {
    if (topHeaderEl) topHeaderEl.classList.add('search-focused');
    if (searchWrapperEl) searchWrapperEl.classList.add('is-expanded');
  }

  function collapseSearch() {
    if (!searchInputEl.value.trim()) {
      if (topHeaderEl) topHeaderEl.classList.remove('search-focused');
      if (searchWrapperEl) searchWrapperEl.classList.remove('is-expanded');
    }
  }

  // Expose methods to global window
  window.openFloatingSidebar = openFloatingSidebar;
  window.closeFloatingSidebar = closeFloatingSidebar;
  window.toggleSidebar = toggleSidebar;
  window.expandSearch = expandSearch;
  window.collapseSearch = collapseSearch;

  /* ==========================================================================
     Toast Notifications
     ========================================================================== */
  function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }

  /* ==========================================================================
     Custom Topic Management & Persistence
     ========================================================================== */
  function loadCustomTopics() {
    try {
      const raw = localStorage.getItem(CUSTOM_TOPICS_STORAGE_KEY);
      if (raw) {
        customTopics = JSON.parse(raw);
        for (const [key, conf] of Object.entries(customTopics)) {
          TOPIC_CONFIG[key] = {
            title: conf.title,
            subtitle: conf.subtitle || `${conf.title} Questions and Answers`,
            icon: conf.icon || "📁",
            custom: true
          };
          window.data = window.data || {};
          if (!window.data[key]) {
            window.data[key] = {};
          }
          // Load stored questions for custom topic
          const storedData = localStorage.getItem(CUSTOM_DATA_PREFIX + key);
          if (storedData) {
            try {
              const parsedData = JSON.parse(storedData);
              window.data[key] = Object.assign({}, parsedData, window.data[key]);
            } catch (e) {
              console.error(`Failed to parse custom data for ${key}:`, e);
            }
          }
        }
      }

      // Auto-detect and register any topics loaded in window.data (e.g. data/ai-data.js)
      if (window.data) {
        for (const [dataKey, questionsObj] of Object.entries(window.data)) {
          if (!questionsObj || typeof questionsObj !== 'object') continue;
          const keyLower = dataKey.toLowerCase();
          const exists = Object.keys(TOPIC_CONFIG).some(k => k.toLowerCase() === keyLower);
          if (!exists) {
            let friendlyTitle = dataKey;
            let icon = '📁';
            let subtitle = `${dataKey} Questions & Answers`;

            if (keyLower === 'ai') {
              friendlyTitle = 'AI & LLM';
              icon = '🤖';
              subtitle = 'Large Language Models, Generative AI, Prompt Engineering, and Machine Learning';
            } else if (keyLower === 'docker') {
              friendlyTitle = 'Docker & Containers';
              icon = '🐳';
              subtitle = 'Containers, Dockerfile, Images, Volumes, Networking, and Compose';
            } else if (keyLower === 'python') {
              friendlyTitle = 'Python';
              icon = '🐍';
            } else {
              friendlyTitle = dataKey.charAt(0).toUpperCase() + dataKey.slice(1).replace(/[-_]/g, ' ');
            }

            const topicMeta = {
              title: friendlyTitle,
              subtitle: subtitle,
              icon: icon,
              custom: true
            };
            TOPIC_CONFIG[dataKey] = topicMeta;
            customTopics[dataKey] = topicMeta;
          }
        }
      }

      // Also check stored questions for built-in topics
      for (const key of Object.keys(TOPIC_CONFIG)) {
        if (key === 'favorites') continue;
        const stored = localStorage.getItem(CUSTOM_DATA_PREFIX + key);
        if (stored) {
          try {
            const parsed = JSON.parse(stored);
            window.data = window.data || {};
            window.data[key] = Object.assign({}, window.data[key] || {}, parsed);
          } catch (e) {}
        }
      }
    } catch (e) {
      console.error("Failed to load custom topics:", e);
      customTopics = {};
    }
  }

  function saveCustomTopics() {
    try {
      localStorage.setItem(CUSTOM_TOPICS_STORAGE_KEY, JSON.stringify(customTopics));
    } catch (e) {
      console.error("Failed to save custom topics:", e);
    }
  }

  function renderSidebarTopics() {
    if (!topicListEl) return;

    // Remove previously rendered custom topic buttons
    const existingCustomBtns = topicListEl.querySelectorAll('.custom-topic-item');
    existingCustomBtns.forEach(btn => btn.remove());

    const divider = topicListEl.querySelector('.sidebar-divider');
    const customKeys = Object.keys(customTopics);

    customKeys.forEach(key => {
      const conf = customTopics[key];
      const btn = document.createElement('button');
      btn.className = `topic-item custom-topic-item ${currentTopic === key ? 'active' : ''}`;
      btn.setAttribute('data-topic', key);
      btn.setAttribute('title', conf.title);
      btn.onclick = () => window.selectTopic(key);

      const iconSpan = document.createElement('span');
      iconSpan.className = 'topic-icon';
      iconSpan.textContent = conf.icon || '📁';

      const labelSpan = document.createElement('span');
      labelSpan.className = 'topic-label';
      labelSpan.textContent = conf.title;

      const countSpan = document.createElement('span');
      countSpan.className = 'topic-count';
      countSpan.id = `count-${key}`;
      countSpan.textContent = Object.keys(getTopicData(key)).length;

      btn.appendChild(iconSpan);
      btn.appendChild(labelSpan);
      btn.appendChild(countSpan);

      if (divider) {
        topicListEl.insertBefore(btn, divider);
      } else {
        topicListEl.appendChild(btn);
      }
    });
  }

  function renderTopicManagerGrid() {
    const grid = document.getElementById('topicManagerGrid');
    if (!grid) return;

    const topics = Object.keys(TOPIC_CONFIG).filter(k => k !== 'favorites');
    let html = '';

    topics.forEach(key => {
      const config = TOPIC_CONFIG[key] || { title: key, icon: '📁', subtitle: '' };
      const dataObj = getTopicData(key);
      const count = Object.keys(dataObj).length;
      const isCustom = !!config.custom;

      html += `
        <div class="topic-card">
          <div class="topic-card-top">
            <div class="topic-card-icon">${config.icon || '📁'}</div>
            <div class="topic-card-info">
              <div class="topic-card-title" title="${escapeHtml(config.title)}">${escapeHtml(config.title)}</div>
              <div class="topic-card-count">
                ${count} questions ${isCustom ? '<span class="topic-custom-badge">Custom</span>' : ''}
              </div>
            </div>
          </div>
          <div class="topic-card-actions">
            <button type="button" class="topic-card-btn" onclick="openTopicManager('question', '${escapeHtml(key)}')" title="Add Question to this topic">
              <span>➕ Question</span>
            </button>
            <button type="button" class="topic-card-btn" onclick="downloadTopicJs('${escapeHtml(key)}')" title="Download .js data file">
              <span>📥 .js</span>
            </button>
            <button type="button" class="topic-card-btn" onclick="selectTopic('${escapeHtml(key)}'); closeTopicManager();" title="View topic questions">
              <span>👀 View</span>
            </button>
            ${isCustom ? `
              <button type="button" class="topic-card-btn btn-delete" onclick="deleteCustomTopic('${escapeHtml(key)}')" title="Delete this custom topic">
                <span>🗑️</span>
              </button>
            ` : ''}
          </div>
        </div>
      `;
    });

    grid.innerHTML = html;
  }

  function populateQuestionTopicSelect(selectedKey = null) {
    if (!modalQuestionTopicSelectEl) return;
    const currentVal = selectedKey || modalQuestionTopicSelectEl.value || currentTopic;
    modalQuestionTopicSelectEl.innerHTML = '';

    const keys = Object.keys(TOPIC_CONFIG).filter(k => k !== 'favorites');
    keys.forEach(k => {
      const conf = TOPIC_CONFIG[k];
      const opt = document.createElement('option');
      opt.value = k;
      opt.textContent = `${conf.icon || '📁'} ${conf.title} ${conf.custom ? '(Custom)' : ''}`;
      if (k === currentVal) {
        opt.selected = true;
      }
      modalQuestionTopicSelectEl.appendChild(opt);
    });

    handleTopicSelectChange(modalQuestionTopicSelectEl.value);
  }

  function openTopicManager(tab = 'list', targetTopicKey = null) {
    if (sidebarEl && sidebarEl.classList.contains('mobile-open')) {
      closeFloatingSidebar();
    }
    populateQuestionTopicSelect(targetTopicKey || currentTopic);
    switchTopicTab(tab);
    if (targetTopicKey && modalQuestionTopicSelectEl) {
      modalQuestionTopicSelectEl.value = targetTopicKey;
      handleTopicSelectChange(targetTopicKey);
    }
    if (topicManagerModalEl) {
      topicManagerModalEl.classList.add('active');
    }
  }

  function closeTopicManager() {
    if (topicManagerModalEl) {
      topicManagerModalEl.classList.remove('active');
    }
  }

  function switchTopicTab(tab) {
    const tabs = ['list', 'create', 'question'];
    tabs.forEach(t => {
      const btn = document.getElementById(t === 'list' ? 'tabTopicListBtn' : t === 'create' ? 'tabCreateTopicBtn' : 'tabAddQuestionBtn');
      const pane = document.getElementById(t === 'list' ? 'topicTabList' : t === 'create' ? 'topicTabCreate' : 'topicTabQuestion');
      if (btn) btn.classList.toggle('active', t === tab);
      if (pane) {
        pane.classList.toggle('active', t === tab);
        pane.style.display = t === tab ? 'block' : 'none';
        if (t === tab) {
          pane.scrollTop = 0;
        }
      }
    });

    if (tab === 'list') {
      renderTopicManagerGrid();
    } else if (tab === 'question') {
      populateQuestionTopicSelect();
      updateAnswerPreview();
    }
  }

  function selectTopicEmoji(emoji) {
    if (newTopicIconEl) {
      newTopicIconEl.value = emoji;
    }
  }

  function handleTopicTitleInput(val) {
    if (!newTopicKeyEl) return;
    const slug = val.trim().toLowerCase().replace(/[^a-z0-9]/g, '');
    newTopicKeyEl.value = slug;
  }

  function handleCreateTopicSubmit(e) {
    if (e && e.preventDefault) e.preventDefault();

    const title = newTopicNameEl ? newTopicNameEl.value.trim() : '';
    let key = newTopicKeyEl ? newTopicKeyEl.value.trim() : '';
    const icon = newTopicIconEl && newTopicIconEl.value.trim() ? newTopicIconEl.value.trim() : '📁';
    const subtitle = newTopicSubtitleEl ? newTopicSubtitleEl.value.trim() : '';

    if (!title) {
      showToast("Please provide a topic title.", "error");
      if (newTopicNameEl) newTopicNameEl.focus();
      return;
    }

    key = key.toLowerCase().replace(/[^a-z0-9_-]/g, '');
    if (!key) {
      showToast("Please provide a valid topic slug/key (alphanumeric).", "error");
      if (newTopicKeyEl) newTopicKeyEl.focus();
      return;
    }

    if (TOPIC_CONFIG[key] && !customTopics[key]) {
      showToast(`Topic key "${key}" is reserved by built-in topics. Please choose another slug.`, "error");
      if (newTopicKeyEl) newTopicKeyEl.focus();
      return;
    }

    // Register topic
    customTopics[key] = {
      title: title,
      subtitle: subtitle || `${title} Questions & Answers`,
      icon: icon,
      custom: true
    };
    TOPIC_CONFIG[key] = {
      title: title,
      subtitle: subtitle || `${title} Questions & Answers`,
      icon: icon,
      custom: true
    };
    window.data = window.data || {};
    if (!window.data[key]) {
      window.data[key] = {};
    }

    saveCustomTopics();
    renderSidebarTopics();
    updateTopicCounts();

    // Reset create form
    if (newTopicNameEl) newTopicNameEl.value = '';
    if (newTopicKeyEl) newTopicKeyEl.value = '';
    if (newTopicSubtitleEl) newTopicSubtitleEl.value = '';
    if (newTopicIconEl) newTopicIconEl.value = '🐳';

    showToast(`✨ Topic "${title}" created! Add your first question now.`, "success");

    // Seamlessly transition to Add Question tab for this topic
    switchTopicTab('question');
    populateQuestionTopicSelect(key);
    if (modalQuestionTopicSelectEl) modalQuestionTopicSelectEl.value = key;
    if (modalQuestionTitleEl) modalQuestionTitleEl.focus();
  }

  function deleteCustomTopic(key) {
    const conf = TOPIC_CONFIG[key];
    const name = conf ? conf.title : key;
    if (!confirm(`Are you sure you want to delete topic "${name}" and all its questions?`)) {
      return;
    }

    delete customTopics[key];
    delete TOPIC_CONFIG[key];
    if (window.data && window.data[key]) {
      delete window.data[key];
    }
    try {
      localStorage.removeItem(CUSTOM_DATA_PREFIX + key);
    } catch (e) {}

    saveCustomTopics();
    renderSidebarTopics();
    updateTopicCounts();
    renderTopicManagerGrid();

    if (currentTopic === key) {
      window.selectTopic('csharp');
    }

    showToast(`Topic "${name}" deleted.`, "info");
  }

  function insertAnswerFormat(format) {
    const textarea = document.getElementById('modalQuestionAnswer');
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = textarea.value.substring(start, end);
    let replacement = '';

    switch (format) {
      case 'p':
        replacement = `<p>${selectedText || 'Paragraph text here...'}</p>`;
        break;
      case 'bold':
        replacement = `<strong>${selectedText || 'bold text'}</strong>`;
        break;
      case 'code':
        replacement = `<code>${selectedText || 'code_snippet()'}</code>`;
        break;
      case 'pre':
        replacement = `<pre><code>${selectedText || '// Code snippet\nConsole.WriteLine("Hello World");'}</code></pre>`;
        break;
      case 'ul':
        replacement = `<ul>\n  <li>${selectedText || 'Key point 1'}</li>\n  <li>Key point 2</li>\n</ul>`;
        break;
      case 'tip':
        replacement = `<div class="tip-box">💡 <strong>Key Takeaway:</strong> ${selectedText || 'Important interview note.'}</div>`;
        break;
      default:
        replacement = selectedText;
    }

    textarea.setRangeText(replacement, start, end, 'end');
    textarea.focus();
    updateAnswerPreview();
  }

  function updateAnswerPreview() {
    const previewEl = document.getElementById('modalAnswerPreview');
    const answerEl = document.getElementById('modalQuestionAnswer');
    if (!previewEl) return;
    const val = answerEl ? answerEl.value.trim() : '';
    if (val) {
      previewEl.innerHTML = val;
    } else {
      previewEl.innerHTML = '<p class="preview-placeholder">Type an answer above to see live preview...</p>';
    }
  }

  function handleTopicSelectChange(topicKey) {
    const hintEl = document.getElementById('diskStatusHint');
    const filename = BUILTIN_FILENAMES[topicKey] || `${topicKey.toLowerCase()}-data.js`;
    if (hintEl) {
      if (dataDirectoryHandle) {
        hintEl.innerHTML = `💾 Connected to disk: will write <code>data/${filename}</code> directly`;
      } else {
        hintEl.innerHTML = `💾 Saves into portal &amp; generates <code>data/${filename}</code>`;
      }
    }
  }

  function generateTopicJsContent(topicKey) {
    const topicData = getTopicData(topicKey);
    const topicConf = TOPIC_CONFIG[topicKey] || { title: topicKey };
    const lines = [
      `/**`,
      ` * Interview Preparation Data - ${topicConf.title}`,
      ` * Auto-generated by .NET & Full-Stack Interview Portal`,
      ` */`,
      `window.data = window.data || {};`,
      `window.data.${topicKey} = {`
    ];

    const entries = Object.entries(topicData);
    entries.forEach(([title, item], index) => {
      const safeTitle = JSON.stringify(title);
      let rawAns = item && item.answer ? item.answer : "";
      const safeAns = rawAns.replace(/`/g, '\\`').replace(/(?<!\\)\$\{/g, '\\${');
      const comma = index < entries.length - 1 ? "," : "";

      lines.push(`  ${safeTitle}: {
    "answer": \`
    ${safeAns}
    \`
  }${comma}`);
    });

    lines.push(`};\n`);
    return lines.join('\n');
  }

  async function connectDataFolder() {
    if (!('showDirectoryPicker' in window)) {
      showToast("File System Access API not supported in this browser. Downloading .js is fully supported!", "info");
      return null;
    }
    try {
      const pickedHandle = await window.showDirectoryPicker({
        id: 'interview-workspace-folder',
        mode: 'readwrite',
        startIn: 'documents'
      });

      let targetHandle = pickedHandle;
      try {
        const dataSub = await pickedHandle.getDirectoryHandle('data');
        if (dataSub) {
          targetHandle = dataSub;
        }
      } catch (e) {}

      if (pickedHandle.name === 'data') {
        targetHandle = pickedHandle;
      }
      dataDirectoryHandle = targetHandle;

      const folderStatusEl = document.getElementById('managerFolderStatus');
      const connectBtn = document.getElementById('managerConnectFolderBtn');
      const hintEl = document.getElementById('diskStatusHint');

      if (folderStatusEl) folderStatusEl.textContent = `✓ Connected: ${targetHandle.name}`;
      if (connectBtn) connectBtn.classList.add('connected');
      if (hintEl) hintEl.innerHTML = `💾 Connected to <code>${targetHandle.name}/</code>. Writes directly to disk!`;

      showToast(`✓ Connected to ${targetHandle.name}/ folder!`, "success");
      return dataDirectoryHandle;
    } catch (err) {
      if (err.name !== 'AbortError') {
        console.error("Folder picker error:", err);
        showToast("Folder connection was cancelled.", "info");
      }
      return null;
    }
  }

  function downloadTopicJs(topicKey) {
    const filename = BUILTIN_FILENAMES[topicKey] || `${topicKey.toLowerCase()}-data.js`;
    const jsContent = generateTopicJsContent(topicKey);
    const blob = new Blob([jsContent], { type: 'text/javascript;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`📥 Generated & downloaded ${filename}!`, "success");
  }

  function handleDownloadCurrentTopicJs() {
    const topicKey = modalQuestionTopicSelectEl ? modalQuestionTopicSelectEl.value : currentTopic;
    downloadTopicJs(topicKey);
  }

  async function writeTopicJsToDisk(topicKey) {
    const filename = BUILTIN_FILENAMES[topicKey] || `${topicKey.toLowerCase()}-data.js`;
    const jsContent = generateTopicJsContent(topicKey);

    if (dataDirectoryHandle) {
      try {
        const fileHandle = await dataDirectoryHandle.getFileHandle(filename, { create: true });
        const writable = await fileHandle.createWritable();
        await writable.write(jsContent);
        await writable.close();
        showToast(`💾 Successfully saved data/${filename} directly to disk!`, "success");
        return true;
      } catch (err) {
        console.warn("Direct disk write failed, falling back to download:", err);
      }
    }

    // Fallback: Automatic download of the .js file
    downloadTopicJs(topicKey);
    return true;
  }

  function saveTopicQuestion(topicKey, title, answer) {
    window.data = window.data || {};
    if (!window.data[topicKey]) {
      window.data[topicKey] = {};
    }
    window.data[topicKey][title] = {
      answer: answer
    };

    try {
      const existing = localStorage.getItem(CUSTOM_DATA_PREFIX + topicKey);
      let obj = existing ? JSON.parse(existing) : {};
      obj[title] = { answer: answer };
      localStorage.setItem(CUSTOM_DATA_PREFIX + topicKey, JSON.stringify(obj));
    } catch (e) {
      console.error("Error persisting custom question:", e);
    }
  }

  async function handleSaveQuestionAndJsSubmit(e) {
    if (e && e.preventDefault) e.preventDefault();

    const topicKey = modalQuestionTopicSelectEl ? modalQuestionTopicSelectEl.value : '';
    const title = modalQuestionTitleEl ? modalQuestionTitleEl.value.trim() : '';
    const answer = modalQuestionAnswerEl ? modalQuestionAnswerEl.value.trim() : '';

    if (!topicKey) {
      showToast("Please select a target topic.", "error");
      return;
    }
    if (!title) {
      showToast("Please enter a question title.", "error");
      if (modalQuestionTitleEl) modalQuestionTitleEl.focus();
      return;
    }
    if (!answer) {
      showToast("Please enter answer content.", "error");
      if (modalQuestionAnswerEl) modalQuestionAnswerEl.focus();
      return;
    }

    saveTopicQuestion(topicKey, title, answer);
    await writeTopicJsToDisk(topicKey);
    updateTopicCounts();

    if (modalQuestionTitleEl) modalQuestionTitleEl.value = '';
    if (modalQuestionAnswerEl) modalQuestionAnswerEl.value = '';
    updateAnswerPreview();

    closeTopicManager();
    window.selectTopic(topicKey);
    showToast(`✓ Question saved & ${topicKey}-data.js generated!`, "success");
  }

  // Expose methods to global window
  window.openTopicManager = openTopicManager;
  window.closeTopicManager = closeTopicManager;
  window.switchTopicTab = switchTopicTab;
  window.selectTopicEmoji = selectTopicEmoji;
  window.handleTopicTitleInput = handleTopicTitleInput;
  window.handleCreateTopicSubmit = handleCreateTopicSubmit;
  window.deleteCustomTopic = deleteCustomTopic;
  window.insertAnswerFormat = insertAnswerFormat;
  window.updateAnswerPreview = updateAnswerPreview;
  window.handleTopicSelectChange = handleTopicSelectChange;
  window.connectDataFolder = connectDataFolder;
  window.downloadTopicJs = downloadTopicJs;
  window.handleDownloadCurrentTopicJs = handleDownloadCurrentTopicJs;
  window.handleSaveQuestionAndJsSubmit = handleSaveQuestionAndJsSubmit;
  window.showToast = showToast;

  /* ==========================================================================
     Event Listeners & Shortcuts
     ========================================================================== */
  function attachEventListeners() {
    // Search input events: expand left-to-right on focus/click, query on input
    searchInputEl.addEventListener('input', () => {
      expandSearch();
      debounce(window.searchQuestion, 180)();
    });
    searchInputEl.addEventListener('focus', expandSearch);
    searchInputEl.addEventListener('click', expandSearch);
    searchInputEl.addEventListener('blur', () => {
      // Collapse after slight delay to allow clicking clear button or actions
      setTimeout(collapseSearch, 150);
    });

    // Sidebar toggle (desktop button and header icon)
    sidebarToggleBtn.addEventListener('click', toggleSidebar);
    if (navToggleBtn) {
      navToggleBtn.addEventListener('click', toggleSidebar);
    }
    if (sidebarCloseBtn) {
      sidebarCloseBtn.addEventListener('click', closeFloatingSidebar);
    }
    if (sidebarBackdropEl) {
      sidebarBackdropEl.addEventListener('click', closeFloatingSidebar);
    }

    // Draggable header
    dragHandleEl.addEventListener('mousedown', onMouseDownDrag);

    // Close modal on outside backdrop click
    popupModalEl.addEventListener('click', (e) => {
      if (e.target === popupModalEl) {
        window.closePopup();
      }
    });

    // Close topic manager modal on outside click
    if (topicManagerModalEl) {
      topicManagerModalEl.addEventListener('click', (e) => {
        if (e.target === topicManagerModalEl) {
          closeTopicManager();
        }
      });
    }

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      const modalActive = popupModalEl.classList.contains('active');
      const topicModalActive = topicManagerModalEl && topicManagerModalEl.classList.contains('active');

      // Escape key closes floating sidebar, modal, or clears search
      if (e.key === 'Escape') {
        if (topicModalActive) {
          closeTopicManager();
          return;
        }
        if (sidebarEl.classList.contains('mobile-open')) {
          closeFloatingSidebar();
          return;
        }
        if (modalActive) {
          window.closePopup();
        } else if (searchInputEl.value || (searchWrapperEl && searchWrapperEl.classList.contains('is-expanded'))) {
          window.clearSearch();
        }
      }

      // Modal navigation with Left/Right arrows
      if (modalActive) {
        if (e.key === 'ArrowLeft') {
          window.navigateQuestion(-1);
        } else if (e.key === 'ArrowRight') {
          window.navigateQuestion(1);
        }
      }

      // Quick search focus with '/' key when modal is closed
      if (!modalActive && !topicModalActive && e.key === '/' && document.activeElement !== searchInputEl) {
        e.preventDefault();
        expandSearch();
        searchInputEl.focus();
        searchInputEl.select();
      }
    });

    // Window resize handler
    window.addEventListener('resize', () => {
      if (popupModalEl.classList.contains('active')) {
        centerModal();
      }
      // If user resizes to desktop width, close the floating drawer & backdrop
      if (window.innerWidth > 1024 && sidebarEl.classList.contains('mobile-open')) {
        closeFloatingSidebar();
      }
    });
  }

  /* ==========================================================================
     Utilities
     ========================================================================== */
  function debounce(fn, delay) {
    let timer = null;
    return function (...args) {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), delay);
    };
  }

  function escapeHtml(str) {
    if (!str) return '';
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  // Start the application when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }

})();
