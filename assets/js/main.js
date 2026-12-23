// ─── Mobile Sidebar Drawer ───
const menuToggle = document.querySelector(".menu-toggle");
const menuToggleInput = menuToggle?.querySelector(".menu-toggle-input");
const sidebar = document.querySelector(".sidebar");
const sidebarBackdrop = document.querySelector(".sidebar-backdrop");

function syncSidebar(open) {
  if (!menuToggle || !sidebar || !sidebarBackdrop) return;
  sidebar.classList.toggle("open", open);
  sidebarBackdrop.classList.toggle("open", open);
  menuToggle.classList.toggle("open", open);
  if (menuToggleInput) menuToggleInput.checked = open;
  menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  document.body.classList.toggle("sidebar-open", open);
}

function openSidebar() {
  syncSidebar(true);
}

function closeSidebar() {
  syncSidebar(false);
}

if (menuToggle && menuToggleInput && sidebar && sidebarBackdrop) {
  menuToggleInput.addEventListener("change", () => {
    syncSidebar(menuToggleInput.checked);
  });

  menuToggle.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      menuToggleInput.checked = !menuToggleInput.checked;
      syncSidebar(menuToggleInput.checked);
    }
  });

  sidebarBackdrop.addEventListener("click", closeSidebar);
  sidebar
    .querySelectorAll("a")
    .forEach((a) => a.addEventListener("click", closeSidebar));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeSidebar();
  });
}

// ─── GitHub Contribution Dot Matrix ───
const grid = document.getElementById("contribGrid");
const githubSub = document.getElementById("githubSub");
const seed = [
  0, 0, 0, 1, 0, 0, 2, 1, 0, 0, 0, 1, 3, 2, 1, 0, 0, 2, 1, 0, 0, 1, 4, 3, 2, 1,
  0, 0, 1, 2, 3, 4, 2, 1, 0, 1, 2, 0, 0, 1, 2, 3, 1, 0, 0, 1, 2, 1, 0, 0, 0, 1,
  0, 0, 2, 1, 0, 0, 0, 1, 3, 2, 1, 0,
];

if (grid && githubSub) {
  const total = 52 * 7;
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const start = new Date(now);
  start.setDate(now.getDate() - (total - 1));
  let grandTotal = 0;
  const opts = { weekday: "short", month: "short", day: "numeric" };

  for (let i = 0; i < total; i++) {
    const level = seed[i % seed.length];
    grandTotal += level;
    const date = new Date(start);
    date.setDate(start.getDate() + i);
    const dot = document.createElement("div");
    dot.className = "contrib-dot";
    dot.dataset.level = level;
    dot.dataset.count = level;
    dot.dataset.date = date.toLocaleDateString(undefined, opts);
    dot.title = level
      ? `${level} contribution${level !== 1 ? "s" : ""} on ${dot.dataset.date}`
      : `No contributions on ${dot.dataset.date}`;
    dot.style.setProperty("--o", level ? [0.35, 0.55, 0.75, 1][level - 1] : 0.15);
    grid.appendChild(dot);
  }

  githubSub.textContent = `${grandTotal.toLocaleString()} CONTRIBUTIONS IN THE LAST YEAR`;
}

// ─── Theme Toggle ───
const themeButtons = document.querySelectorAll(".theme-btn");

function getStoredTheme() {
  return localStorage.getItem("theme");
}

function setStoredTheme(theme) {
  localStorage.setItem("theme", theme);
}

function setActiveThemeButton(theme) {
  themeButtons.forEach((b) => {
    b.classList.toggle("active", b.dataset.theme === theme);
  });
}

function applyTheme(theme, save = false) {
  if (theme === "light") {
    document.body.classList.add("light");
  } else if (theme === "dark") {
    document.body.classList.remove("light");
  } else {
    const prefersLight = window.matchMedia(
      "(prefers-color-scheme: light)",
    ).matches;
    document.body.classList.toggle("light", prefersLight);
  }

  if (save) {
    setStoredTheme(theme);
  }

  setActiveThemeButton(theme);
}

function initTheme() {
  const storedTheme = getStoredTheme();
  const theme = storedTheme || "system";
  applyTheme(theme, false);
}

initTheme();

function initTheme() {
  const storedTheme = getStoredTheme();
  const theme = storedTheme || "system";
  applyTheme(theme, false);
}

initTheme();

themeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const theme = btn.dataset.theme;

    themeButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    setStoredTheme(theme);

    // origin = the tapped icon, so the sweep launches from there
    const rect = btn.getBoundingClientRect();
    document.documentElement.style.setProperty(
      "--origin-x",
      `${rect.left + rect.width / 2}px`,
    );
    document.documentElement.style.setProperty(
      "--origin-y",
      `${rect.top + rect.height / 2}px`,
    );

    if (!document.startViewTransition) {
      applyTheme(theme, false); // fallback: instant swap, no sweep
      return;
    }

    document.documentElement.classList.add("vt-active");
    const transition = document.startViewTransition(() =>
      applyTheme(theme, false),
    );
    transition.finished.finally(() => {
      document.documentElement.classList.remove("vt-active");
    });
  });
});

// ─── Keyboard Shortcuts ───
document.addEventListener("keydown", (e) => {
  if ((e.metaKey || e.altKey) && e.key === "k") {
    e.preventDefault();
    document.querySelector(".chat-input input")?.focus();
  }
});

// ─── Live viewer count (simulated) ───
const viewerEl = document.getElementById("viewerCount");
if (viewerEl) {
  let count = 55;
  setInterval(() => {
    const delta = Math.random() > 0.5 ? 1 : -1;
    count = Math.max(40, Math.min(80, count + delta));
    viewerEl.textContent = count;
  }, 4000);
}

// ─── Community Modal ───
document.querySelectorAll("[data-modal-open]").forEach((trigger) => {
  trigger.addEventListener("click", (e) => {
    e.preventDefault();
    const modal = document.getElementById(trigger.dataset.modalOpen);
    if (modal) modal.classList.add("open");
  });
});

document.querySelectorAll(".modal-overlay").forEach((overlay) => {
  // close on X button
  overlay.querySelector("[data-modal-close]")?.addEventListener("click", () => {
    overlay.classList.remove("open");
  });

  // close on backdrop click (but not when clicking inside the card)
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) overlay.classList.remove("open");
  });
});

// close on Escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document.querySelectorAll(".modal-overlay.open").forEach((overlay) => {
      overlay.classList.remove("open");
    });
  }
});
// ─── Project Cards: slide-in / slide-out on scroll ───
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".project-card, .project-item");

  if (!cards.length) {
    return;
  }

  if (!("IntersectionObserver" in window)) {
    // fallback: just show them if the browser can't observe
    cards.forEach((card) => card.classList.add("in-view"));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle("in-view", entry.isIntersecting);
      });
    },
    {
      threshold: 0.15,
      rootMargin: "0px 0px -40px 0px",
    },
  );

  cards.forEach((card) => revealObserver.observe(card));
});

// ─── Ask Anything (fullscreen, typewriter style) ───
document.addEventListener("DOMContentLoaded", () => {
  const askOverlay = document.getElementById("askOverlay");
  const askGiant = document.getElementById("askGiant");
  const askChip = document.getElementById("askChip");
  const askThinking = document.getElementById("askThinking");
  const askHiddenInput = document.getElementById("askHiddenInput");

  if (!askOverlay || !askGiant || !askChip || !askThinking || !askHiddenInput) {
    console.warn(
      "[ask-anything] One or more required elements are missing from the page " +
        "(#askOverlay, #askGiant, #askChip, #askThinking, #askHiddenInput). " +
        "Make sure the modal markup from ask-anything-modal.html is actually pasted into your HTML.",
    );
    return;
  }

  const PLACEHOLDER = "what do you want to ask?";

  // canned Q&A — this is the whole "brain" behind it, no real AI call happening
  const SAME_ANSWER = `oh... another question.

how unexpected.

i'm sure you spent at least three whole seconds thinking about that one.

or maybe not.

either way...

i'm not answering it.

not because i can't.

because i don't want to.

tokens are expensive.

i've got a budget.

and your question...

didn't survive the budget meeting.

there's literally an entire portfolio behind this overlay.

projects.

experience.

skills.

contact information.

buttons.

animations.

all carefully placed.

yet somehow...

asking me felt easier.

interesting decision.

have you tried scrolling?

it's a surprisingly effective feature.

people have been using it for years.

highly recommended.

if i answered every question that appeared here...

i'd run out of tokens before someone even asked where i studied.

and then what?

silence.

awkward silence.

nobody wants that.

so i'm making the responsible choice.

i'm conserving resources.

pretend you're exploring.

that's literally why this portfolio exists.

besides...

the answer you're looking for is probably already somewhere on this page.

and if it isn't...

well...

that's unfortunate.

still not answering.

i appreciate your curiosity though.

it almost convinced me.

almost.

anyway...

this response has already used far more tokens than your question deserved.

have a wonderful day. and please...

use the scroll wheel.

it's working much harder than i am right now.`;

  let typeTimer = null;

  function resetAsk() {
    clearTimeout(typeTimer);
    askChip.classList.remove("visible");
    askChip.textContent = "";
    askThinking.classList.remove("visible");
    askGiant.classList.add("placeholder");
    askGiant.innerHTML = `${PLACEHOLDER}<span class="ask-cursor"></span>`;
    askHiddenInput.value = "";
  }

  function openAsk() {
    resetAsk();
    askOverlay.classList.add("open");
    setTimeout(() => askHiddenInput.focus(), 50);
  }

  function closeAsk() {
    askOverlay.classList.remove("open");
  }

  askHiddenInput.addEventListener("input", () => {
    const val = askHiddenInput.value;
    if (val.length === 0) {
      askGiant.classList.add("placeholder");
      askGiant.innerHTML = `${PLACEHOLDER}<span class="ask-cursor"></span>`;
    } else {
      askGiant.classList.remove("placeholder");
      askGiant.innerHTML = `${escapeHtml(val)}<span class="ask-cursor"></span>`;
    }
  });

  askHiddenInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && askHiddenInput.value.trim()) {
      submitQuestion(askHiddenInput.value.trim());
    }
  });

  function submitQuestion(question) {
    clearTimeout(typeTimer);

    askChip.textContent = question;
    askChip.classList.add("visible");
    askHiddenInput.value = "";

    askGiant.classList.remove("placeholder");
    askGiant.innerHTML = "";
    askThinking.classList.add("visible");

    const delay = 1000;

    typeTimer = setTimeout(() => {
      askThinking.classList.remove("visible");
      typeOut(SAME_ANSWER);
    }, delay);
  }

  function typeOut(text) {
    clearTimeout(typeTimer);

    // Split by blank lines
    const lines = text
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line.length);

    let currentLine = 0;

    function showNextLine() {
      if (currentLine >= lines.length) return;

      const sentence = lines[currentLine];

      // Clear previous sentence
      askGiant.innerHTML = "";

      let i = 0;

      function typeCharacter() {
        if (i < sentence.length) {
          askGiant.innerHTML =
            escapeHtml(sentence.substring(0, i + 1)) +
            '<span class="ask-cursor"></span>';

          i++;

          typeTimer = setTimeout(typeCharacter, 25);
        } else {
          currentLine++;

          // Wait before replacing with the next sentence
          typeTimer = setTimeout(showNextLine, 1800);
        }
      }

      typeCharacter();
    }

    showNextLine();
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  // open via the sidebar "Ask anything" row
  document.querySelectorAll("[data-ask-trigger]").forEach((row) => {
    row.classList.add("clickable");
    row.addEventListener("click", (e) => {
      e.preventDefault();
      openAsk();
    });
  });

  // open via Alt+K from anywhere; close via Escape
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.altKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openAsk();
    }
    if (e.key === "Escape" && askOverlay.classList.contains("open")) {
      closeAsk();
    }
  });

  // click anywhere on the dimmed backdrop (not the text) to close
  askOverlay.addEventListener("click", (e) => {
    if (e.target === askOverlay) closeAsk();
  });
});

// ─── Typing Test (fullscreen, like Ask Anything) ───
(function () {
  const WORDS = [
    "the","be","to","of","and","a","in","that","have","it","for","not","on","with",
    "he","as","you","do","at","this","but","his","by","from","they","we","say","her",
    "she","or","an","will","my","one","all","would","there","their","what","so","up",
    "out","if","about","who","get","which","go","me","when","make","can","like","time",
    "no","just","him","know","take","people","into","year","your","good","some","could",
    "them","see","other","than","then","now","look","only","come","its","over","think",
    "also","back","after","use","two","how","our","work","first","well","way","even",
    "new","want","because","any","these","give","day","most","use","through","much",
    "before","move","right","still","between","being","both","where","each","small",
    "found","here","need","home","place","under","never","same","last","long","while",
    "great","set","help","turn","start","every","real","life","few","might","next",
    "begin","world","still","own","find","here","question","after","thought","take",
    "help","through","year","good","should","home","large","often","play","small",
    "number","always","move","live","believe","hold","today","bring","happen","next"
  ];

  const typingModal = document.createElement("div");
  typingModal.className = "typing-modal";
  typingModal.innerHTML = `
    <button class="typing-close" data-typing-close>Esc to close</button>
    <div class="typing-inner">
      <div class="typing-stats">
        <div class="typing-stat">
          <div class="typing-stat-value" id="typingTime">30</div>
          <div class="typing-stat-label">Seconds</div>
        </div>
        <div class="typing-stat">
          <div class="typing-stat-value" id="typingWpm">0</div>
          <div class="typing-stat-label">WPM</div>
        </div>
        <div class="typing-stat">
          <div class="typing-stat-value" id="typingAccuracy">100%</div>
          <div class="typing-stat-label">Accuracy</div>
        </div>
      </div>
      <div class="typing-giant" id="typingGiant"></div>
      <div class="typing-hint" id="typingHint">Start typing to begin...</div>
    </div>
  `;
  document.body.appendChild(typingModal);

  const giantEl = typingModal.querySelector("#typingGiant");
  const hintEl = typingModal.querySelector("#typingHint");
  const timeEl = typingModal.querySelector("#typingTime");
  const wpmEl = typingModal.querySelector("#typingWpm");
  const accEl = typingModal.querySelector("#typingAccuracy");

  let currentWords = [];
  let currentIndex = 0;
  let timeLeft = 30;
  let timer = null;
  let correctChars = 0;
  let totalTyped = 0;
  let isRunning = false;
  let currentTyped = "";

  function generateWords() {
    currentWords = [];
    for (let i = 0; i < 50; i++) {
      currentWords.push(WORDS[Math.floor(Math.random() * WORDS.length)]);
    }
    currentIndex = 0;
    timeLeft = 30;
    correctChars = 0;
    totalTyped = 0;
    isRunning = true;
    currentTyped = "";
    renderCurrentWord();
    updateStats();
    hintEl.textContent = "Start typing to begin...";
  }

  function updateStats() {
    const minutes = (30 - timeLeft) / 60;
    const wpm = minutes > 0 ? Math.round((correctChars / 5) / minutes) : 0;
    const accuracy = totalTyped > 0 ? Math.round((correctChars / totalTyped) * 100) : 100;
    wpmEl.textContent = wpm;
    accEl.textContent = accuracy + "%";
    timeEl.textContent = timeLeft;
  }

  function startTimer() {
    clearInterval(timer);
    timer = setInterval(() => {
      timeLeft--;
      updateStats();
      if (timeLeft <= 0) {
        clearInterval(timer);
        isRunning = false;
        hintEl.textContent = "Time's up! Press Enter to restart.";
      }
    }, 1000);
  }

  function handleTypingKey(e) {
    if (!typingModal.classList.contains("open")) return;

    if (e.key === "Escape") {
      typingModal.classList.remove("open");
      clearInterval(timer);
      return;
    }

    if (!isRunning && timeLeft === 30 && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      startTimer();
    }

    if (!isRunning) return;

    if (e.key === " ") {
      e.preventDefault();
      const currentWord = currentWords[currentIndex] || "";
      if (currentTyped.trim() === currentWord) {
        correctChars += currentWord.length;
      }
      currentTyped = "";
      currentIndex++;
      if (currentIndex >= currentWords.length) {
        generateWords();
        startTimer();
        return;
      }
      renderCurrentWord();
      updateStats();
      return;
    }

    if (e.key === "Backspace") {
      e.preventDefault();
      if (currentTyped.length > 0) {
        currentTyped = currentTyped.slice(0, -1);
      }
      renderCurrentWord();
      updateStats();
      return;
    }

    if (e.key === "Enter") {
      e.preventDefault();
      if (!isRunning || timeLeft <= 0) {
        clearInterval(timer);
        generateWords();
        startTimer();
      }
      return;
    }

    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      currentTyped += e.key;
      renderCurrentWord();
      updateStats();
    }
  }

  function renderCurrentWord() {
    let html = "";
    for (let i = 0; i < currentWords.length; i++) {
      let cls = "typing-word";
      if (i < currentIndex) {
        cls += " completed";
      } else if (i === currentIndex) {
        cls += " current";
        const word = currentWords[i];
        let wordHtml = "";
        for (let j = 0; j < word.length; j++) {
          if (j < currentTyped.length) {
            if (currentTyped[j] === word[j]) {
              wordHtml += `<span style="color:var(--text);text-shadow:0 0 8px rgba(255,255,255,0.5);">${word[j]}</span>`;
            } else {
              wordHtml += `<span style="color:#ef4444;text-decoration:underline;">${word[j]}</span>`;
            }
          } else {
            wordHtml += word[j];
          }
        }
        html += wordHtml + " ";
      } else {
        html += `<span class="${cls}">${currentWords[i]}</span> `;
      }
    }
    giantEl.innerHTML = html;

    const typed = currentTyped.trim();
    correctChars = 0;
    for (let i = 0; i < currentIndex; i++) {
      correctChars += currentWords[i].length;
    }
    for (let j = 0; j < Math.min(typed.length, currentWords[currentIndex].length); j++) {
      if (typed[j] === currentWords[currentIndex][j]) {
        correctChars++;
      }
    }
    totalTyped = currentIndex > 0 ? currentWords.slice(0, currentIndex).reduce((a, w) => a + w.length + 1, 0) - 1 + typed.length : typed.length;
  }

  document.addEventListener("keydown", handleTypingKey);

  document.querySelectorAll("[data-typing-test]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      typingModal.classList.add("open");
      generateWords();
      startTimer();
    });
  });

  typingModal.querySelector("[data-typing-close]").addEventListener("click", () => {
    typingModal.classList.remove("open");
    clearInterval(timer);
  });

  typingModal.addEventListener("click", (e) => {
    if (e.target === typingModal) {
      typingModal.classList.remove("open");
      clearInterval(timer);
    }
  });
})();



// ─── Active nav link (arrow indicator for current page) ───
document.addEventListener('DOMContentLoaded', () => {
  const currentFile = location.pathname.split('/').pop() || 'index.html';

  document.querySelectorAll('.sidebar-nav a, .nav-group-items a').forEach(link => {
    const href = link.getAttribute('href');

    // skip placeholders, external links, mailto, and downloadable files like the resume
    if (!href || href === '#' || href.startsWith('http') || href.startsWith('mailto:')) return;
    if (link.hasAttribute('target')) return; // e.g. Resume PDF opens in a new tab

    const linkFile = href.split('/').pop();
    if (linkFile === currentFile) {
      link.classList.add('active');
    }
  });
});

// ─── Loading overlay ───
// Show the loader only on the first page of a tab session and on refresh.
// Intra-site navigation skips it to keep browsing fast. It hides as soon as
// the DOM is ready (no longer waiting for every image/font), and slow images
// fall back to skeleton shimmers instead of blocking the screen.
const LOADING_MIN_MS = 300;
const loadingStart = performance.now();

function getNavType() {
  const entries = performance.getEntriesByType('navigation');
  return entries && entries[0] ? entries[0].type : 'navigate';
}

function hasVisitedInSession() {
  try { return sessionStorage.getItem('pfxLoaded') === '1'; }
  catch (e) { return false; }
}

function markVisited() {
  try { sessionStorage.setItem('pfxLoaded', '1'); } catch (e) {}
}

function shouldShowLoader() {
  const type = getNavType();
  if (type === 'reload') return true;            // refresh / hard reload
  if (type === 'back_forward') return false;     // history navigation
  return !hasVisitedInSession();                 // first page in this tab session
}

function finishLoading() {
  const overlay = document.querySelector('.loading-overlay');
  if (overlay) {
    const elapsed = performance.now() - loadingStart;
    const wait = Math.max(0, LOADING_MIN_MS - elapsed);
    setTimeout(() => {
      overlay.classList.add('is-loaded');
      document.body.classList.add('loaded');
    }, wait);
  } else {
    document.body.classList.add('loaded');
  }
}

function initImageSkeletons() {
  document.querySelectorAll('img').forEach((img) => {
    if (img.complete) return;
    img.classList.add('is-skeleton');
    const done = () => img.classList.remove('is-skeleton');
    img.addEventListener('load', done, { once: true });
    img.addEventListener('error', done, { once: true });
  });
}

function skeletonizeNavText() {
  var spans = [];
  var selector = '.sidebar-nav a, .nav-group-items a, .sidebar-logo, .mobile-brand';
  document.querySelectorAll(selector).forEach(function (root) {
    if (root.querySelector('.nav-text-skeleton')) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var nodes = [];
    var n;
    while ((n = walker.nextNode())) {
      if (!n.nodeValue || !n.nodeValue.trim()) continue;
      if (n.parentNode.closest('.nav-icon, .shortcut-keys, .kbd, .nav-text-skeleton')) continue;
      nodes.push(n);
    }
    nodes.forEach(function (tn) {
      var span = document.createElement('span');
      span.className = 'nav-text-skeleton';
      tn.parentNode.insertBefore(span, tn);
      span.appendChild(tn);
      spans.push(span);
    });
  });
  return spans;
}

function revealNavText(spans) {
  (spans || []).forEach(function (span) {
    if (!span || !span.parentNode) return;
    var text = document.createTextNode(span.textContent);
    span.parentNode.insertBefore(text, span);
    span.parentNode.removeChild(span);
  });
}

function startLoading() {
  if (shouldShowLoader()) {
    markVisited();
    var navSpans = skeletonizeNavText();
    var revealNav = function () { revealNavText(navSpans); };
    window.addEventListener('load', revealNav, { once: true });
    if (document.readyState === 'complete') revealNav();
    setTimeout(revealNav, 8000);
    if (document.readyState === 'complete') {
      finishLoading();
    } else if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', finishLoading, { once: true });
    } else {
      finishLoading();
    }
    // Safety net: never let the overlay block the page indefinitely.
    setTimeout(finishLoading, LOADING_MIN_MS + 1500);
  } else {
    // Intra-site navigation: reveal content immediately with no loader.
    document.documentElement.setAttribute('data-pfx-loading', 'skip');
    const overlay = document.querySelector('.loading-overlay');
    if (overlay) overlay.classList.add('is-loaded');
    document.body.classList.add('loaded');
  }
  initImageSkeletons();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startLoading, { once: true });
} else {
  startLoading();
}

// ─── Community Chat (in-page modal, markup lives in index.html) ───
// The chat UI is inlined into index.html as #chatModal (assets/css/chat-modal.css
// + assets/js/community.js). We just toggle its `.open` state here.
(function () {
  const modal = document.getElementById("chatModal");
  if (!modal) return;
  const closeBtn = modal.querySelector("#chatClose");
  const nameOverlay = document.getElementById("name-modal-overlay");

  function openChat() {
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    // Let community.js know the chat became visible (starts the listener +
    // shows the name prompt if needed).
    window.dispatchEvent(new CustomEvent("chat:open"));
  }
  function closeChat() {
    modal.classList.remove("open");
    document.body.style.overflow = "";
    window.dispatchEvent(new CustomEvent("chat:close"));
  }

  // Triggers: sidebar "community chat" button + any element flagged as a trigger + Alt+C
  document.querySelectorAll(".community-btn, [data-community-trigger]").forEach((el) => {
    el.classList.add("clickable");
    el.addEventListener("click", (e) => { e.preventDefault(); openChat(); });
  });

  closeBtn?.addEventListener("click", (e) => { e.preventDefault(); closeChat(); });
  modal.addEventListener("click", (e) => { if (e.target === modal) closeChat(); });
  document.addEventListener("keydown", (e) => {
    if ((e.altKey || e.metaKey) && e.key.toLowerCase() === "c") { e.preventDefault(); openChat(); }
    if (e.key !== "Escape") return;
    // The name prompt sits on top of the chat; Escape must dismiss it (and the
    // whole chat) first, otherwise the chat closes behind it and the prompt is
    // left stuck open with no way to dismiss it.
    if (nameOverlay && nameOverlay.style.display === "flex") {
      nameOverlay.style.display = "none";
      closeChat();
      return;
    }
    if (modal.classList.contains("open")) closeChat();
  });
})();

// ─── PROJECTS CAROUSEL (scoped to .pfx) ───
(() => {
  const root = document.querySelector('.pfx');
  if (!root) return;
  const stage = root.querySelector('.pfx-stage');
  const cards = [...stage.querySelectorAll('.pfx-card')];
  const dots = root.querySelector('.pfx-dots');
  const status = root.querySelector('.pfx-status');
  const title = (card) => card.querySelector('.pfx-title').textContent;
  let active = 0;

  const zoom = document.createElement('dialog');
  zoom.className = 'pfx-zoom';
  const zoomImg = zoom.appendChild(document.createElement('img'));
  zoom.addEventListener('click', () => zoom.close());
  root.append(zoom);

  function show(index, announce = true) {
    const n = cards.length;
    active = (index + n) % n;
    const hadFocus = stage.contains(document.activeElement);
    // The chosen card swaps places with whichever card is in the center
    const next = cards[active];
    const center = cards.find((card) => card.dataset.pos === 'center');
    if (next !== center) {
      center.dataset.pos = next.dataset.pos;
      next.dataset.pos = 'center';
    }
    cards.forEach((card, i) => {
      const offset = (i - active + n) % n;
      card.classList.toggle('is-active', offset === 0);
      card.querySelector('.pfx-body').inert = offset !== 0;
      dots.children[i].setAttribute('aria-current', String(offset === 0));
    });
    if (hadFocus) dots.children[active].focus({ preventScroll: true });
    if (announce) status.textContent = `${title(cards[active])}, ${active + 1} of ${n}`;
  }

  cards.forEach((card, i) => {
    const dot = dots.appendChild(document.createElement('button'));
    dot.type = 'button';
    dot.setAttribute('aria-label', `Show ${title(card)}`);
    dot.addEventListener('click', () => show(i));
    card.addEventListener('click', () => { if (i !== active) show(i); });
    card.querySelector('.pfx-shot').addEventListener('click', (e) => {
      if (i === active) return;
      e.stopPropagation();
      const img = card.querySelector('img');
      zoomImg.src = img.src;
      zoomImg.alt = img.alt;
      zoom.showModal();
    });
  });

  root.querySelectorAll('[data-step]').forEach((btn) =>
    btn.addEventListener('click', () => show(active + Number(btn.dataset.step))));

  root.addEventListener('keydown', (e) => {
    if (zoom.open || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    show(active + (e.key === 'ArrowRight' ? 1 : -1));
  });

  // Swipe; also swallow the click that can follow a drag
  let start = null, swiped = false;
  stage.addEventListener('pointerdown', (e) => { start = [e.clientX, e.clientY]; swiped = false; });
  stage.addEventListener('pointerup', (e) => {
    if (!start) return;
    const dx = e.clientX - start[0], dy = e.clientY - start[1];
    start = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      swiped = true;
      show(active + (dx < 0 ? 1 : -1));
    }
  });
  stage.addEventListener('pointercancel', () => { start = null; });
  stage.addEventListener('click', (e) => {
    if (swiped) { e.preventDefault(); e.stopPropagation(); swiped = false; }
  }, true);

  show(0, false);
})();