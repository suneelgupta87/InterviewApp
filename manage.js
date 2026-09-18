/**
 * Question Management Studio - Option 1 File System Access API
 */

(function () {
  'use strict';

  // Topic to filename mapping
  const TOPIC_FILES = {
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

  // State
  let currentMode = 'add'; // 'add', 'edit', 'delete'
  let currentTopic = 'csharp';
  let directoryHandle = null;
  let imagesDirectoryHandle = null;
  let originalEditingTitle = null;
  let savedSelection = { start: 0, end: 0, text: '' };
  let selectedImageFile = null;
  let activeImageTab = 'upload';

  // DOM Elements
  const tabAddEl = document.getElementById('tabAdd');
  const tabEditEl = document.getElementById('tabEdit');
  const tabDeleteEl = document.getElementById('tabDelete');
  const topicSelectEl = document.getElementById('topicSelect');
  const topicCountHintEl = document.getElementById('topicCountHint');
  const existingQuestionGroupEl = document.getElementById('existingQuestionGroup');
  const questionSelectEl = document.getElementById('questionSelect');
  const questionTitleInputEl = document.getElementById('questionTitleInput');
  const titleCharCountEl = document.getElementById('titleCharCount');
  const answerTextareaEl = document.getElementById('answerTextarea');
  const saveBtnEl = document.getElementById('saveBtn');
  const downloadBtnEl = document.getElementById('downloadBtn');
  const deleteBtnEl = document.getElementById('deleteBtn');
  const connectFolderBtnEl = document.getElementById('connectFolderBtn');
  const folderStatusTextEl = document.getElementById('folderStatusText');
  const previewTitleEl = document.getElementById('previewTitle');
  const previewBodyEl = document.getElementById('previewBody');
  const previewTopicBadgeEl = document.getElementById('previewTopicBadge');
  const previewTopicNameEl = document.getElementById('previewTopicName');
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const themeIconEl = document.getElementById('themeIcon');

  /* ==========================================================================
     Initialization
     ========================================================================== */
  function loadCustomTopicsForStudio() {
    try {
      const raw = localStorage.getItem('interview_custom_topics');
      if (raw) {
        const customTopics = JSON.parse(raw);
        for (const [key, conf] of Object.entries(customTopics)) {
          TOPIC_FILES[key] = `${key.toLowerCase()}-data.js`;
          window.data = window.data || {};
          if (!window.data[key]) {
            window.data[key] = {};
          }
          const storedData = localStorage.getItem('interview_custom_data_' + key);
          if (storedData) {
            try {
              const parsed = JSON.parse(storedData);
              window.data[key] = Object.assign({}, parsed, window.data[key]);
            } catch (e) {}
          }
          if (topicSelectEl && !topicSelectEl.querySelector(`option[value="${key}"]`)) {
            const opt = document.createElement('option');
            opt.value = key;
            opt.textContent = `${conf.icon || '📁'} ${conf.title}`;
            topicSelectEl.appendChild(opt);
          }
        }
      }

      // Auto-detect and register any topics loaded in window.data (e.g. data/ai-data.js)
      if (window.data) {
        for (const dataKey of Object.keys(window.data)) {
          const keyLower = dataKey.toLowerCase();
          const exists = Object.keys(TOPIC_FILES).some(k => k.toLowerCase() === keyLower);
          if (!exists) {
            TOPIC_FILES[dataKey] = `${keyLower}-data.js`;
            const isAi = keyLower === 'ai';
            const friendlyTitle = isAi ? 'Artificial Intelligence (AI)' :
              (dataKey.charAt(0).toUpperCase() + dataKey.slice(1).replace(/[-_]/g, ' '));
            const icon = isAi ? '🤖' : '📁';
            if (topicSelectEl && !topicSelectEl.querySelector(`option[value="${dataKey}"]`)) {
              const opt = document.createElement('option');
              opt.value = dataKey;
              opt.textContent = `${icon} ${friendlyTitle}`;
              topicSelectEl.appendChild(opt);
            }
          }
        }
      }

      // Merge stored custom questions for built-in topics
      for (const key of Object.keys(TOPIC_FILES)) {
        const stored = localStorage.getItem('interview_custom_data_' + key);
        if (stored) {
          try {
            const parsed = JSON.parse(stored);
            window.data = window.data || {};
            window.data[key] = Object.assign({}, window.data[key] || {}, parsed);
          } catch (e) {}
        }
      }
    } catch (e) {
      console.error("Failed to load custom topics in studio:", e);
    }
  }

  function initStudio() {
    loadTheme();
    loadCustomTopicsForStudio();
    onTopicChange();
    updateLivePreview();

    // Prevent toolbar buttons from stealing focus or triggering container scroll
    document.querySelectorAll('.tool-btn').forEach(btn => {
      btn.addEventListener('mousedown', (e) => {
        e.preventDefault();
      });
    });

    // Listen for image paste directly in the answer textarea
    if (answerTextareaEl) {
      answerTextareaEl.addEventListener('paste', handleEditorPaste);
    }

    // Setup drag & drop and paste on image drop zone
    setupImageDropZone();
  }

  function getTopicData(topicKey) {
    if (!window.data) window.data = {};
    if (window.data[topicKey]) return window.data[topicKey];
    const upper = topicKey.toUpperCase();
    if (window.data[upper]) return window.data[upper];
    const lower = topicKey.toLowerCase();
    if (window.data[lower]) return window.data[lower];
    window.data[topicKey] = {};
    return window.data[topicKey];
  }

  /* ==========================================================================
     Mode Switching: Add / Edit / Delete
     ========================================================================== */
  window.setMode = function (mode) {
    currentMode = mode;
    tabAddEl.classList.toggle('active', mode === 'add');
    tabEditEl.classList.toggle('active', mode === 'edit');
    tabDeleteEl.classList.toggle('active', mode === 'delete');

    if (mode === 'add') {
      existingQuestionGroupEl.style.display = 'none';
      saveBtnEl.style.display = 'inline-block';
      saveBtnEl.textContent = '💾 Save New Question (Write to Disk)';
      deleteBtnEl.style.display = 'none';
      questionTitleInputEl.value = '';
      questionTitleInputEl.disabled = false;
      answerTextareaEl.value = '';
      originalEditingTitle = null;
    } else if (mode === 'edit') {
      existingQuestionGroupEl.style.display = 'flex';
      saveBtnEl.style.display = 'inline-block';
      saveBtnEl.textContent = '💾 Update Question (Write to Disk)';
      deleteBtnEl.style.display = 'none';
      questionTitleInputEl.disabled = false;
      populateQuestionsDropdown();
      onSelectExistingQuestion();
    } else if (mode === 'delete') {
      existingQuestionGroupEl.style.display = 'flex';
      saveBtnEl.style.display = 'none';
      deleteBtnEl.style.display = 'inline-block';
      deleteBtnEl.textContent = '🗑️ Confirm & Delete Question';
      questionTitleInputEl.disabled = true;
      populateQuestionsDropdown();
      onSelectExistingQuestion();
    }

    updateCharCount();
    updateLivePreview();
  };

  /* ==========================================================================
     Topic & Question Selection
     ========================================================================== */
  function updateTopicCountHint() {
    const topicData = getTopicData(currentTopic);
    const count = Object.keys(topicData).length;

    topicCountHintEl.textContent = `${count} question${count === 1 ? '' : 's'} in this topic`;
    const selectedOpt = topicSelectEl.options[topicSelectEl.selectedIndex];
    const badgeText = selectedOpt ? selectedOpt.text.split(' ')[1] || currentTopic : currentTopic;
    previewTopicBadgeEl.textContent = badgeText;
    previewTopicNameEl.textContent = badgeText;
  }

  function onTopicChange() {
    currentTopic = topicSelectEl.value;
    updateTopicCountHint();

    if (currentMode === 'edit' || currentMode === 'delete') {
      populateQuestionsDropdown();
      onSelectExistingQuestion();
    } else {
      updateLivePreview();
    }
  }
  window.onTopicChange = onTopicChange;

  function populateQuestionsDropdown(selectedTitleToKeep = null) {
    questionSelectEl.innerHTML = '';
    const topicData = getTopicData(currentTopic);
    const titles = Object.keys(topicData).sort((a, b) => a.localeCompare(b));

    if (titles.length === 0) {
      const opt = document.createElement('option');
      opt.value = '';
      opt.textContent = '-- No questions in this topic --';
      questionSelectEl.appendChild(opt);
      questionTitleInputEl.value = '';
      answerTextareaEl.value = '';
      updateCharCount();
      updateLivePreview();
      return;
    }

    titles.forEach(title => {
      const opt = document.createElement('option');
      opt.value = title;
      opt.textContent = title;
      questionSelectEl.appendChild(opt);
    });

    if (selectedTitleToKeep && titles.includes(selectedTitleToKeep)) {
      questionSelectEl.value = selectedTitleToKeep;
    }
  }

  function onSelectExistingQuestion() {
    const selectedTitle = questionSelectEl.value;
    if (!selectedTitle) return;

    const topicData = getTopicData(currentTopic);
    const qObj = topicData[selectedTitle];

    originalEditingTitle = selectedTitle;
    questionTitleInputEl.value = selectedTitle;
    answerTextareaEl.value = qObj && qObj.answer ? qObj.answer.trim() : '';

    updateCharCount();
    updateLivePreview();
  }
  window.onSelectExistingQuestion = onSelectExistingQuestion;

  /* ==========================================================================
     Inputs & Live Preview Synchronization
     ========================================================================== */
  window.onTitleInput = function () {
    updateCharCount();
    updateLivePreview();
  };

  window.onAnswerInput = function () {
    updateLivePreview();
  };

  function updateCharCount() {
    const len = questionTitleInputEl.value.length;
    titleCharCountEl.textContent = `${len} char${len === 1 ? '' : 's'}`;
  }

  function updateLivePreview() {
    const title = questionTitleInputEl.value.trim();
    const answer = answerTextareaEl.value.trim();

    if (title) {
      previewTitleEl.textContent = title;
    } else {
      previewTitleEl.textContent = "Question title will preview here...";
    }

    if (answer) {
      previewBodyEl.innerHTML = answer;
    } else {
      previewBodyEl.innerHTML = '<p style="color: var(--text-muted); font-style: italic;">Answer content will preview here in real-time as you type...</p>';
    }
  }

  /* ==========================================================================
     Formatting Toolbar Helpers
     ========================================================================== */
  window.insertParagraph = function () {
    const ta = answerTextareaEl;
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    const selected = ta.value.substring(start, end);
    if (selected) {
      wrapSelection('<p>', '</p>');
    } else {
      insertAtCursor('\n<p>Your paragraph text here.</p>\n');
    }
  };

  window.insertTag = function (tag) {
    wrapSelection(`<${tag}>`, `</${tag}>`);
  };

  window.insertCodeBlock = function () {
    const sample = `\n<pre><code>public class Example\n{\n    public void Process()\n    {\n        // Your code here\n    }\n}</code></pre>\n`;
    insertAtCursor(sample);
  };

  window.insertBulletList = function () {
    const sample = `\n<ul>\n    <li>Key point 1 explanation.</li>\n    <li>Key point 2 explanation.</li>\n    <li>Key point 3 explanation.</li>\n</ul>\n`;
    insertAtCursor(sample);
  };

  window.insertComparisonTable = function () {
    const sample = `\n<table class="table table-bordered">\n    <tr>\n        <th>Feature / Aspect</th>\n        <th>Approach A</th>\n        <th>Approach B</th>\n    </tr>\n    <tr>\n        <td>Definition</td>\n        <td>Description of A</td>\n        <td>Description of B</td>\n    </tr>\n    <tr>\n        <td>Performance</td>\n        <td>Fast</td>\n        <td>Moderate</td>\n    </tr>\n</table>\n`;
    insertAtCursor(sample);
  };

  window.insertCallout = function () {
    const sample = `\n<div class="interview-answer">\n    <strong>Interview Takeaway:</strong> Summarize the core one-liner answer here for the interviewer.\n</div>\n`;
    insertAtCursor(sample);
  };

  function wrapSelection(openTag, closeTag) {
    const ta = answerTextareaEl;
    const editorPane = document.querySelector('.editor-pane');
    const prevPaneScroll = editorPane ? editorPane.scrollTop : 0;
    const prevTextareaScroll = ta.scrollTop;

    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    const selected = ta.value.substring(start, end);
    const replacement = openTag + (selected || "text") + closeTag;

    ta.value = ta.value.substring(0, start) + replacement + ta.value.substring(end);
    ta.focus({ preventScroll: true });
    ta.selectionStart = start + openTag.length;
    ta.selectionEnd = start + openTag.length + (selected.length || 4);

    ta.scrollTop = prevTextareaScroll;
    if (editorPane) {
      editorPane.scrollTop = prevPaneScroll;
    }
    updateLivePreview();
  }

  function insertAtCursor(text) {
    const ta = answerTextareaEl;
    const editorPane = document.querySelector('.editor-pane');
    const prevPaneScroll = editorPane ? editorPane.scrollTop : 0;
    const prevTextareaScroll = ta.scrollTop;

    const start = ta.selectionStart;
    const end = ta.selectionEnd;

    ta.value = ta.value.substring(0, start) + text + ta.value.substring(end);
    ta.focus({ preventScroll: true });
    ta.selectionStart = ta.selectionEnd = start + text.length;

    ta.scrollTop = prevTextareaScroll;
    if (editorPane) {
      editorPane.scrollTop = prevPaneScroll;
    }
    updateLivePreview();
  }

  /* ==========================================================================
     Option 1: Chrome/Edge Native File System Access API
     ========================================================================== */
  window.connectDataFolder = async function () {
    if (!('showDirectoryPicker' in window)) {
      alert("Your browser does not support the File System Access API.\nPlease use Google Chrome or Microsoft Edge to write directly to disk, or use the 'Download File' button.");
      return;
    }

    try {
      const pickedHandle = await window.showDirectoryPicker({
        id: 'interview-workspace-folder',
        mode: 'readwrite',
        startIn: 'documents'
      });

      // Check if user selected project root or data directory
      let hasDataSubfolder = false;
      try {
        const dataSub = await pickedHandle.getDirectoryHandle('data');
        if (dataSub) {
          directoryHandle = dataSub;
          hasDataSubfolder = true;
        }
      } catch (e) {
        // No data subfolder
      }

      if (hasDataSubfolder) {
        try {
          imagesDirectoryHandle = await pickedHandle.getDirectoryHandle('images', { create: true });
        } catch (e) {}
      } else if (pickedHandle.name === 'data') {
        directoryHandle = pickedHandle;
      } else {
        directoryHandle = pickedHandle;
      }

      folderStatusTextEl.textContent = `Connected: ${pickedHandle.name}`;
      connectFolderBtnEl.classList.add('connected');
      showToast(`✓ Connected to ${pickedHandle.name} folder!`);
    } catch (err) {
      if (err.name !== 'AbortError') {
        console.error("Folder connection error:", err);
        showToast("Folder connection was cancelled.");
      }
    }
  };

  function generateTopicJsContent(topicKey) {
    const topicData = getTopicData(topicKey);
    const varName = `window.data.${topicKey}`;
    const lines = [`${varName} = {`];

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

  async function writeToDiskFile(topicKey) {
    const filename = TOPIC_FILES[topicKey];
    if (!filename) throw new Error(`Unknown filename for topic: ${topicKey}`);

    if (!directoryHandle) {
      // Prompt user to select directory
      if ('showDirectoryPicker' in window) {
        showToast("Please select your 'NewInterviewApp/data' folder to save directly.");
        await window.connectDataFolder();
        if (!directoryHandle) return false;
      } else {
        return false;
      }
    }

    try {
      const jsContent = generateTopicJsContent(topicKey);
      const fileHandle = await directoryHandle.getFileHandle(filename, { create: true });
      const writable = await fileHandle.createWritable();
      await writable.write(jsContent);
      await writable.close();
      return true;
    } catch (err) {
      console.error(`Error saving ${filename}:`, err);
      // If permission lost, ask again
      if (err.name === 'NotAllowedError') {
        await window.connectDataFolder();
        return writeToDiskFile(topicKey);
      }
      throw err;
    }
  }

  /* ==========================================================================
     CRUD Operations (Save / Delete / Download)
     ========================================================================== */
  window.saveQuestion = async function () {
    const title = questionTitleInputEl.value.trim();
    const answer = answerTextareaEl.value.trim();

    if (!title) {
      alert("Please provide a Question Title.");
      questionTitleInputEl.focus();
      return;
    }

    if (!answer) {
      alert("Please provide the Answer content.");
      answerTextareaEl.focus();
      return;
    }

    const topicData = getTopicData(currentTopic);

    // If editing and title changed, remove old title
    if (currentMode === 'edit' && originalEditingTitle && originalEditingTitle !== title) {
      delete topicData[originalEditingTitle];
    }

    // Save in in-memory repository
    topicData[title] = { answer: answer };

    saveBtnEl.disabled = true;
    saveBtnEl.textContent = "Saving to disk...";

    try {
      const written = await writeToDiskFile(currentTopic);
      if (written) {
        showToast(`✓ Saved to ${TOPIC_FILES[currentTopic]} on disk!`);
      } else {
        showToast(`✓ Saved in browser! Click 'Download File' to save.`);
      }

      // Update question counts without resetting selection
      updateTopicCountHint();

      if (currentMode === 'add') {
        questionTitleInputEl.value = '';
        answerTextareaEl.value = '';
        originalEditingTitle = null;
        updateCharCount();
        updateLivePreview();
      } else {
        // In edit mode: KEEP the currently edited question selected and in the text inputs!
        originalEditingTitle = title;
        populateQuestionsDropdown(title);
        questionSelectEl.value = title;
        questionTitleInputEl.value = title;
        answerTextareaEl.value = answer;
        updateCharCount();
        updateLivePreview();
      }
    } catch (err) {
      alert(`Could not write to disk: ${err.message}. You can use the 'Download File' button as a fallback.`);
    } finally {
      saveBtnEl.disabled = false;
      saveBtnEl.textContent = currentMode === 'add' ? '💾 Save New Question (Write to Disk)' : '💾 Update Question (Write to Disk)';
    }
  };

  window.deleteCurrentQuestion = async function () {
    const title = questionTitleInputEl.value.trim();
    if (!title) return;

    if (!confirm(`Are you sure you want to delete the question:\n"${title}"?`)) {
      return;
    }

    const topicData = getTopicData(currentTopic);
    delete topicData[title];

    deleteBtnEl.disabled = true;
    deleteBtnEl.textContent = "Deleting from disk...";

    try {
      const written = await writeToDiskFile(currentTopic);
      if (written) {
        showToast(`✓ Deleted from ${TOPIC_FILES[currentTopic]} on disk!`);
      } else {
        showToast(`✓ Deleted from browser.`);
      }

      updateTopicCountHint();
      populateQuestionsDropdown();
      onSelectExistingQuestion();
    } catch (err) {
      alert(`Could not write to disk: ${err.message}`);
    } finally {
      deleteBtnEl.disabled = false;
      deleteBtnEl.textContent = "🗑️ Confirm & Delete Question";
    }
  };

  window.downloadCurrentJsFile = function () {
    const filename = TOPIC_FILES[currentTopic];
    const jsContent = generateTopicJsContent(currentTopic);
    const blob = new Blob([jsContent], { type: 'application/javascript;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`📥 Downloaded ${filename}! Drop it into your data/ folder.`);
  };

  /* ==========================================================================
     Big Screen / Popup Mode Toggle
     ========================================================================== */
  window.toggleEditorBigScreen = function () {
    const editorSec = document.getElementById('editorSection');
    if (!editorSec) return;

    const isPopup = editorSec.classList.toggle('popup-mode');

    const toolbarExpandIcon = document.getElementById('toolbarExpandIcon');
    const toolbarExpandText = document.getElementById('toolbarExpandText');
    const popupTopicBadge = document.getElementById('popupTopicBadge');
    const popupQuestionSubtitle = document.getElementById('popupQuestionSubtitle');

    if (isPopup) {
      if (toolbarExpandIcon) toolbarExpandIcon.textContent = '🗗';
      if (toolbarExpandText) toolbarExpandText.textContent = 'Minimize';
      if (popupTopicBadge) {
        const selectedOpt = topicSelectEl.options[topicSelectEl.selectedIndex];
        popupTopicBadge.textContent = selectedOpt ? selectedOpt.text.split(' ')[1] || currentTopic : currentTopic;
      }
      if (popupQuestionSubtitle) {
        const titleVal = questionTitleInputEl.value.trim();
        popupQuestionSubtitle.textContent = titleVal || 'Question Title';
      }
      answerTextareaEl.focus({ preventScroll: true });
    } else {
      if (toolbarExpandIcon) toolbarExpandIcon.textContent = '⛶';
      if (toolbarExpandText) toolbarExpandText.textContent = 'Expand';
      answerTextareaEl.focus({ preventScroll: true });
    }
  };

  // Close modals or big screen on Escape or backdrop click
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const linkModal = document.getElementById('linkInsertModal');
      if (linkModal && linkModal.classList.contains('open')) {
        window.closeLinkModal();
        return;
      }
      const imageModal = document.getElementById('imageInsertModal');
      if (imageModal && imageModal.classList.contains('open')) {
        window.closeImageModal();
        return;
      }
      const editorSec = document.getElementById('editorSection');
      if (editorSec && editorSec.classList.contains('popup-mode')) {
        window.toggleEditorBigScreen();
      }
    }
  });

  document.addEventListener('click', (e) => {
    const editorSec = document.getElementById('editorSection');
    if (editorSec && editorSec.classList.contains('popup-mode') && e.target === editorSec) {
      window.toggleEditorBigScreen();
    }
  });

  /* ==========================================================================
     Hyperlink & Image Insert Modals
     ========================================================================== */
  window.openLinkModal = function () {
    const start = answerTextareaEl.selectionStart;
    const end = answerTextareaEl.selectionEnd;
    const text = answerTextareaEl.value.substring(start, end).trim();
    savedSelection = { start, end, text };

    const linkTextInput = document.getElementById('linkTextInput');
    const linkUrlInput = document.getElementById('linkUrlInput');
    const linkModal = document.getElementById('linkInsertModal');

    if (text.startsWith('http://') || text.startsWith('https://') || text.startsWith('www.')) {
      linkUrlInput.value = text;
      linkTextInput.value = '';
      setTimeout(() => linkTextInput.focus(), 50);
    } else {
      linkTextInput.value = text;
      linkUrlInput.value = '';
      setTimeout(() => {
        if (text) linkUrlInput.focus();
        else linkTextInput.focus();
      }, 50);
    }

    linkModal.classList.add('open');
  };

  window.closeLinkModal = function () {
    const linkModal = document.getElementById('linkInsertModal');
    if (linkModal) linkModal.classList.remove('open');
    answerTextareaEl.focus({ preventScroll: true });
  };

  window.insertLinkFromModal = function () {
    let url = document.getElementById('linkUrlInput').value.trim();
    let text = document.getElementById('linkTextInput').value.trim();
    const isBlank = document.getElementById('linkTargetBlank').checked;

    if (!url) {
      alert("Please enter a destination URL.");
      document.getElementById('linkUrlInput').focus();
      return;
    }

    // Auto prepend https:// if missing protocol
    if (!/^https?:\/\//i.test(url) && !url.startsWith('#') && !url.startsWith('/')) {
      url = 'https://' + url;
    }

    if (!text) {
      text = url;
    }

    const targetAttr = isBlank ? ' target="_blank" rel="noopener noreferrer"' : '';
    const linkHtml = `<a href="${url}"${targetAttr}>${text}</a>`;

    const val = answerTextareaEl.value;
    const s = savedSelection.start;
    const e = savedSelection.end;

    answerTextareaEl.value = val.substring(0, s) + linkHtml + val.substring(e);
    answerTextareaEl.focus({ preventScroll: true });
    answerTextareaEl.selectionStart = s + linkHtml.length;
    answerTextareaEl.selectionEnd = s + linkHtml.length;

    closeLinkModal();
    updateLivePreview();
    showToast(`✓ Hyperlink added: "${text}"`);
  };

  window.openImageModal = function (fileFromDropOrPaste = null) {
    const start = answerTextareaEl.selectionStart;
    const end = answerTextareaEl.selectionEnd;
    const text = answerTextareaEl.value.substring(start, end).trim();
    savedSelection = { start, end, text };

    const altInput = document.getElementById('imageAltInput');
    if (text && !fileFromDropOrPaste) {
      altInput.value = text;
    } else if (!altInput.value) {
      altInput.value = 'Microservices Architecture Workflow';
    }

    const imageModal = document.getElementById('imageInsertModal');
    imageModal.classList.add('open');

    if (fileFromDropOrPaste) {
      window.switchImageTab('upload');
      processSelectedImageFile(fileFromDropOrPaste);
    } else {
      if (!selectedImageFile) {
        window.switchImageTab('upload');
      }
    }
  };

  window.closeImageModal = function () {
    const imageModal = document.getElementById('imageInsertModal');
    if (imageModal) imageModal.classList.remove('open');
    answerTextareaEl.focus({ preventScroll: true });
  };

  window.switchImageTab = function (tabName) {
    activeImageTab = tabName;
    document.getElementById('imgTabUpload').classList.toggle('active', tabName === 'upload');
    document.getElementById('imgTabFolder').classList.toggle('active', tabName === 'folder');
    document.getElementById('imgTabUrl').classList.toggle('active', tabName === 'url');

    document.getElementById('imgSectionUpload').style.display = tabName === 'upload' ? 'block' : 'none';
    document.getElementById('imgSectionFolder').style.display = tabName === 'folder' ? 'block' : 'none';
    document.getElementById('imgSectionUrl').style.display = tabName === 'url' ? 'block' : 'none';

    if (tabName === 'folder') {
      window.onPresetImageChange();
    } else if (tabName === 'url') {
      window.onImageUrlInput();
    }
  };

  function processSelectedImageFile(file) {
    if (!file || !file.type.startsWith('image/')) {
      alert("Please select a valid image file (PNG, JPG, SVG, WebP, etc.).");
      return;
    }

    selectedImageFile = file;

    let safeName = file.name || `workflow-${Date.now()}.png`;
    safeName = safeName.replace(/\s+/g, '-').toLowerCase();

    const altInput = document.getElementById('imageAltInput');
    if (!altInput.value || altInput.value === 'Microservices Architecture Workflow') {
      const baseName = safeName.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ');
      altInput.value = baseName.charAt(0).toUpperCase() + baseName.slice(1);
    }

    const previewImg = document.getElementById('imagePreviewImg');
    const previewWrap = document.getElementById('imagePreviewWrapper');
    const metaText = document.getElementById('imageFileMetaText');
    const badge = document.getElementById('imageDiskStatusBadge');

    const reader = new FileReader();
    reader.onload = function (e) {
      previewImg.src = e.target.result;
      previewWrap.classList.add('has-image');
      const sizeKb = (file.size / 1024).toFixed(1);
      metaText.textContent = `${safeName} (${sizeKb} KB)`;
      badge.textContent = imagesDirectoryHandle ? "✓ Auto-Save to Disk Ready" : "Ready to insert";
    };
    reader.readAsDataURL(file);
  }

  window.handleImageFileSelect = function (e) {
    if (e.target.files && e.target.files[0]) {
      processSelectedImageFile(e.target.files[0]);
    }
  };

  window.onPresetImageChange = function () {
    const select = document.getElementById('imagePresetSelect');
    const chosen = select.value;
    const altInput = document.getElementById('imageAltInput');
    if (chosen.includes('microservices-workflow')) {
      altInput.value = "Microservices API Gateway Architecture Workflow";
    }
  };

  window.onImageUrlInput = function () {
    const input = document.getElementById('imageUrlInput');
    const url = input.value.trim();
    if (url) {
      const altInput = document.getElementById('imageAltInput');
      if (!altInput.value || altInput.value === 'Microservices Architecture Workflow') {
        const parts = url.split('/');
        const last = parts[parts.length - 1].replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ');
        if (last) altInput.value = last.charAt(0).toUpperCase() + last.slice(1);
      }
    }
  };

  window.insertImageFromModal = async function () {
    let imgPath = '';
    const alt = document.getElementById('imageAltInput').value.trim() || 'Workflow Diagram';
    const wrapFigure = document.getElementById('imageWrapFigure').checked;

    if (activeImageTab === 'upload') {
      if (!selectedImageFile) {
        alert("Please choose or drop an image file first, or paste one from clipboard.");
        return;
      }

      let filename = selectedImageFile.name || `workflow-${Date.now()}.png`;
      filename = filename.replace(/\s+/g, '-').toLowerCase();
      imgPath = `images/${filename}`;

      // Save directly to images/ directory if handle available
      if (imagesDirectoryHandle) {
        try {
          const fileHandle = await imagesDirectoryHandle.getFileHandle(filename, { create: true });
          const writable = await fileHandle.createWritable();
          await writable.write(selectedImageFile);
          await writable.close();
          showToast(`✓ Image saved to images/${filename} on disk!`);
        } catch (err) {
          console.error("Error saving image:", err);
          showToast(`Note: Referenced as images/${filename}.`);
        }
      } else {
        showToast(`Referenced as images/${filename}. Drop the file into your images/ folder.`);
      }
    } else if (activeImageTab === 'folder') {
      imgPath = document.getElementById('imagePresetSelect').value;
    } else {
      imgPath = document.getElementById('imageUrlInput').value.trim();
      if (!imgPath) {
        alert("Please enter an image path or URL.");
        document.getElementById('imageUrlInput').focus();
        return;
      }
    }

    let imgHtml = '';
    if (wrapFigure) {
      imgHtml = `\n<figure>\n  <img src="${imgPath}" alt="${alt}" class="answer-img" />\n  <figcaption>${alt}</figcaption>\n</figure>\n`;
    } else {
      imgHtml = `\n<img src="${imgPath}" alt="${alt}" class="answer-img" />\n`;
    }

    const val = answerTextareaEl.value;
    const s = savedSelection.start;
    const e = savedSelection.end;

    answerTextareaEl.value = val.substring(0, s) + imgHtml + val.substring(e);
    answerTextareaEl.focus({ preventScroll: true });
    answerTextareaEl.selectionStart = s + imgHtml.length;
    answerTextareaEl.selectionEnd = s + imgHtml.length;

    closeImageModal();
    updateLivePreview();
    showToast(`✓ Image inserted into answer!`);
  };

  window.onModalBackdropClick = function (e, modalId) {
    if (e.target && e.target.id === modalId) {
      if (modalId === 'linkInsertModal') window.closeLinkModal();
      if (modalId === 'imageInsertModal') window.closeImageModal();
    }
  };

  function handleEditorPaste(e) {
    const items = (e.clipboardData || window.clipboardData).items;
    if (!items) return;
    for (let i = 0; i < items.length; i++) {
      if (items[i].type.indexOf('image') !== -1) {
        e.preventDefault();
        const file = items[i].getAsFile();
        showToast("🖼️ Image detected from clipboard! Review & insert.");
        window.openImageModal(file);
        break;
      }
    }
  }

  function setupImageDropZone() {
    const dropZone = document.getElementById('imageDropZone');
    if (dropZone) {
      dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('dragover');
      });
      dropZone.addEventListener('dragleave', () => {
        dropZone.classList.remove('dragover');
      });
      dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.classList.remove('dragover');
        if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
          processSelectedImageFile(e.dataTransfer.files[0]);
        }
      });
    }

    const imageModal = document.getElementById('imageInsertModal');
    if (imageModal) {
      imageModal.addEventListener('paste', (e) => {
        const items = (e.clipboardData || window.clipboardData).items;
        for (let i = 0; i < items.length; i++) {
          if (items[i].type.indexOf('image') !== -1) {
            e.preventDefault();
            const file = items[i].getAsFile();
            processSelectedImageFile(file);
            break;
          }
        }
      });
    }
  }

  /* ==========================================================================
     Theme & Toast Helpers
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
  };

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
    }, 2800);
  }

  // Start studio
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initStudio);
  } else {
    initStudio();
  }

})();
