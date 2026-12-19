/* === layouts/_partials/custom/learning-tracker.html === */
(function () {
  var STORAGE_KEY = 'fincz_learn_progress_v1';

  function normalizeUrl(url) {
    if (!url) return '';
    try {
      var u = new URL(url, window.location.origin);
      var p = u.pathname || '/';
      if (p.length > 1 && !p.endsWith('/')) p += '/';
      return p;
    } catch (e) {
      var clean = String(url).split('#')[0].split('?')[0];
      if (clean.length > 1 && !clean.endsWith('/')) clean += '/';
      return clean;
    }
  }

  function defaultState() {
    return {
      version: 1,
      completed: {},
      bookmarks: {},
      lastReadByCourse: {},
      lastVisited: null
    };
  }

  function getState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      var parsed = JSON.parse(raw);
      return {
        version: 1,
        completed: parsed.completed && typeof parsed.completed === 'object' ? parsed.completed : {},
        bookmarks: parsed.bookmarks && typeof parsed.bookmarks === 'object' ? parsed.bookmarks : {},
        lastReadByCourse: parsed.lastReadByCourse && typeof parsed.lastReadByCourse === 'object' ? parsed.lastReadByCourse : {},
        lastVisited: parsed.lastVisited || null
      };
    } catch (e) {
      return defaultState();
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage quota / private mode errors
    }
    window.dispatchEvent(new CustomEvent('fincz:learning-updated', { detail: state }));
  }

  function isCompleted(url) {
    var key = normalizeUrl(url);
    return Boolean(getState().completed[key]);
  }

  function setCompleted(meta, done) {
    var state = getState();
    var key = normalizeUrl(meta.url);
    if (!key) return state;
    if (done) {
      state.completed[key] = {
        url: key,
        title: meta.title || key,
        courseSlug: meta.courseSlug || '',
        courseTitle: meta.courseTitle || '',
        section: meta.section || '',
        completedAt: Date.now()
      };
    } else {
      delete state.completed[key];
    }
    saveState(state);
    return state;
  }

  function toggleCompleted(meta) {
    return setCompleted(meta, !isCompleted(meta.url));
  }

  function isBookmarked(url) {
    var key = normalizeUrl(url);
    return Boolean(getState().bookmarks[key]);
  }

  function setBookmark(meta, saved) {
    var state = getState();
    var key = normalizeUrl(meta.url);
    if (!key) return state;
    if (saved) {
      var prev = state.bookmarks[key] || {};
      state.bookmarks[key] = {
        url: key,
        title: meta.title || prev.title || key,
        courseSlug: meta.courseSlug || prev.courseSlug || '',
        courseTitle: meta.courseTitle || prev.courseTitle || '',
        section: meta.section || prev.section || '',
        scrollPct: typeof meta.scrollPct === 'number' ? meta.scrollPct : (prev.scrollPct || 0),
        headingId: meta.headingId !== undefined ? meta.headingId : (prev.headingId || ''),
        headingText: meta.headingText !== undefined ? meta.headingText : (prev.headingText || ''),
        savedAt: Date.now()
      };
    } else {
      delete state.bookmarks[key];
    }
    saveState(state);
    return state;
  }

  function toggleBookmark(meta) {
    return setBookmark(meta, !isBookmarked(meta.url));
  }

  function removeBookmark(url) {
    var state = getState();
    var key = normalizeUrl(url);
    if (state.bookmarks[key]) {
      delete state.bookmarks[key];
      saveState(state);
    }
    return state;
  }

  function recordVisit(meta) {
    var state = getState();
    var key = normalizeUrl(meta.url);
    if (!key) return state;

    var prevCourse = meta.courseSlug ? state.lastReadByCourse[meta.courseSlug] : null;
    var sameUrl = prevCourse && normalizeUrl(prevCourse.url) === key;

    var entry = {
      url: key,
      title: meta.title || key,
      courseSlug: meta.courseSlug || '',
      courseTitle: meta.courseTitle || '',
      section: meta.section || '',
      totalLessons: meta.totalLessons || (prevCourse && prevCourse.totalLessons) || 0,
      scrollPct: sameUrl ? (prevCourse.scrollPct || 0) : 0,
      headingId: sameUrl ? (prevCourse.headingId || '') : '',
      headingText: sameUrl ? (prevCourse.headingText || '') : '',
      updatedAt: Date.now()
    };

    if (meta.courseSlug) {
      state.lastReadByCourse[meta.courseSlug] = entry;
    }
    state.lastVisited = entry;
    saveState(state);
    return state;
  }

  function updateScroll(url, courseSlug, scrollPct, headingId, headingText) {
    var state = getState();
    var key = normalizeUrl(url);
    if (!key) return;
    var changed = false;

    if (courseSlug && state.lastReadByCourse[courseSlug] && normalizeUrl(state.lastReadByCourse[courseSlug].url) === key) {
      state.lastReadByCourse[courseSlug].scrollPct = scrollPct;
      state.lastReadByCourse[courseSlug].headingId = headingId || '';
      state.lastReadByCourse[courseSlug].headingText = headingText || '';
      state.lastReadByCourse[courseSlug].updatedAt = Date.now();
      changed = true;
    }
    if (state.lastVisited && normalizeUrl(state.lastVisited.url) === key) {
      state.lastVisited.scrollPct = scrollPct;
      state.lastVisited.headingId = headingId || '';
      state.lastVisited.headingText = headingText || '';
      state.lastVisited.updatedAt = Date.now();
      changed = true;
    }
    if (state.bookmarks[key]) {
      state.bookmarks[key].scrollPct = scrollPct;
      state.bookmarks[key].headingId = headingId || '';
      state.bookmarks[key].headingText = headingText || '';
      changed = true;
    }
    if (changed) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (e) {}
    }
  }

  function clearAll() {
    var empty = defaultState();
    saveState(empty);
    return empty;
  }

  window.FinczLearn = {
    normalizeUrl: normalizeUrl,
    getState: getState,
    isCompleted: isCompleted,
    setCompleted: setCompleted,
    toggleCompleted: toggleCompleted,
    isBookmarked: isBookmarked,
    setBookmark: setBookmark,
    toggleBookmark: toggleBookmark,
    removeBookmark: removeBookmark,
    recordVisit: recordVisit,
    updateScroll: updateScroll,
    clearAll: clearAll
  };

  function decorateSidebar() {
    var sidebars = document.querySelectorAll('.hextra-sidebar-container');
    if (!sidebars.length) return;
    var state = getState();

    // Build set of last-read URLs across courses
    var lastReadUrls = {};
    Object.keys(state.lastReadByCourse).forEach(function (slug) {
      var item = state.lastReadByCourse[slug];
      if (item && item.url) {
        lastReadUrls[normalizeUrl(item.url)] = true;
      }
    });

    sidebars.forEach(function (sidebar) {
      var links = sidebar.querySelectorAll('a[href]');
      links.forEach(function (link) {
        var href = link.getAttribute('href');
        if (!href || href.startsWith('#') || href.startsWith('http')) return;
        // Skip links that have a collapsible toggle button (section/module folders)
        if (link.parentElement && link.parentElement.querySelector('.hextra-sidebar-collapsible-button')) {
          return;
        }

        var key = normalizeUrl(href);
        var done = Boolean(state.completed[key]);
        var bm = Boolean(state.bookmarks[key]);
        var isLast = Boolean(lastReadUrls[key]);

        var existing = link.querySelector('.fl-sb-badges');
        if (existing) existing.remove();
        link.classList.remove('fl-sb-has-badge');

        if (!done && !bm && !isLast) return;

        link.classList.add('fl-sb-has-badge');
        var wrap = document.createElement('span');
        wrap.className = 'fl-sb-badges';

        if (bm) {
          var bmSpan = document.createElement('span');
          bmSpan.className = 'fl-sb-badge fl-sb-bm';
          bmSpan.title = 'Bookmarked';
          bmSpan.innerHTML = '<svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z"/></svg>';
          wrap.appendChild(bmSpan);
        }
        if (done) {
          var doneSpan = document.createElement('span');
          doneSpan.className = 'fl-sb-badge fl-sb-done';
          doneSpan.title = 'Completed';
          doneSpan.innerHTML = '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';
          wrap.appendChild(doneSpan);
        } else if (isLast) {
          var lastSpan = document.createElement('span');
          lastSpan.className = 'fl-sb-last';
          lastSpan.title = 'Last read here';
          wrap.appendChild(lastSpan);
        }

        link.appendChild(wrap);
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', decorateSidebar);
  } else {
    decorateSidebar();
  }
  window.addEventListener('fincz:learning-updated', decorateSidebar);
})();

/* === layouts/_partials/custom/continue-learning.html === */
(function () {
      function renderContinueWidget() {
        var root = document.getElementById('fl-continue-widget');
        if (!root || !window.FinczLearn) return;

        var FL = window.FinczLearn;
        var state = FL.getState();
        var mode = root.dataset.mode || '';
        var courseSlug = root.dataset.courseSlug || '';
        var courseTitle = root.dataset.courseTitle || '';
        var totalLessons = parseInt(root.dataset.totalLessons || '0', 10) || 0;
        var firstUrl = root.dataset.firstUrl || '';
        var firstTitle = root.dataset.firstTitle || '';
        var coursesMeta = {};
        try {
          coursesMeta = JSON.parse(root.dataset.coursesMeta || '{}') || {};
        } catch (e) {}

        var progressWrap = document.getElementById('fl-cw-progress-wrap');
        var progressLabel = document.getElementById('fl-cw-progress-label');
        var progressPct = document.getElementById('fl-cw-progress-pct');
        var progressFill = document.getElementById('fl-cw-progress-fill');

        var resumeCard = document.getElementById('fl-cw-resume-card');
        var resumeBadge = document.getElementById('fl-cw-resume-badge');
        var resumeCourse = document.getElementById('fl-cw-resume-course');
        var resumeTitle = document.getElementById('fl-cw-resume-title');
        var resumeSub = document.getElementById('fl-cw-resume-sub');
        var resumeLink = document.getElementById('fl-cw-resume-link');
        var resumeBtnText = document.getElementById('fl-cw-resume-btn-text');

        var bmWrap = document.getElementById('fl-cw-bookmarks-wrap');
        var bmList = document.getElementById('fl-cw-bookmarks-list');
        var clearBtn = document.getElementById('fl-cw-clear-btn');

        var allBookmarks = Object.keys(state.bookmarks).map(function (k) { return state.bookmarks[k]; });
        allBookmarks.sort(function (a, b) { return (b.savedAt || 0) - (a.savedAt || 0); });

        var allCompleted = Object.keys(state.completed).map(function (k) { return state.completed[k]; });

        // Filter for course-landing mode
        var relevantBookmarks = mode === 'course-landing'
          ? allBookmarks.filter(function (b) { return b.courseSlug === courseSlug; })
          : allBookmarks;

        var targetResume = null;
        if (mode === 'course-landing') {
          targetResume = state.lastReadByCourse[courseSlug] || null;
        } else if (mode === 'courses-index') {
          // Pick most recently updated course
          var latestCourse = null;
          Object.keys(state.lastReadByCourse).forEach(function (slug) {
            var item = state.lastReadByCourse[slug];
            if (!latestCourse || (item.updatedAt || 0) > (latestCourse.updatedAt || 0)) {
              latestCourse = item;
            }
          });
          targetResume = latestCourse;
        } else {
          targetResume = state.lastVisited || null;
        }

        // Course-specific completed count
        var completedCount = 0;
        if (mode === 'course-landing') {
          completedCount = allCompleted.filter(function (c) { return c.courseSlug === courseSlug; }).length;
        } else if (targetResume && targetResume.courseSlug) {
          completedCount = allCompleted.filter(function (c) { return c.courseSlug === targetResume.courseSlug; }).length;
          totalLessons = targetResume.totalLessons || (coursesMeta[targetResume.courseSlug] && coursesMeta[targetResume.courseSlug].total) || 0;
        }

        var hasAnyData = Boolean(
          mode === 'bookmarks' ||
          (mode === 'course-landing' && totalLessons > 0) ||
          targetResume ||
          relevantBookmarks.length > 0 ||
          completedCount > 0
        );

        // Decorate course cards on Homepage / Courses Index with % progress
        if (mode === 'home' || mode === 'courses-index') {
          document.querySelectorAll('a.hextra-card[href*="/courses/"]').forEach(function (card) {
            var existing = card.querySelector('.fl-card-progress');
            if (existing) existing.remove();
            var href = card.getAttribute('href') || '';
            var parts = href.replace(/^\/+|\/+$/g, '').split('/');
            if (parts.length < 2 || parts[0] !== 'courses') return;
            var slug = parts[1];
            var meta = coursesMeta[slug];
            if (!meta || !meta.total) return;
            var doneInCourse = allCompleted.filter(function (c) { return c.courseSlug === slug; }).length;
            var hasVisit = Boolean(state.lastReadByCourse[slug]);
            if (doneInCourse === 0 && !hasVisit) return;
            var cPct = Math.min(100, Math.round((doneInCourse / meta.total) * 100));
            var prog = document.createElement('div');
            prog.className = 'fl-card-progress';
            prog.innerHTML =
              '<div class="fl-card-progress-meta"><span>' + doneInCourse + '/' + meta.total + ' lessons</span><span>' + cPct + '%</span></div>' +
              '<div class="fl-card-progress-track"><div class="fl-card-progress-fill" style="width:' + cPct + '%"></div></div>';
            card.appendChild(prog);
          });
        }

        if (!hasAnyData) {
          root.classList.add('fl-cw-hidden');
          return;
        }
        root.classList.remove('fl-cw-hidden');

        if (clearBtn) {
          clearBtn.classList.toggle('fl-cw-hidden', mode === 'course-landing' && !targetResume && relevantBookmarks.length === 0 && completedCount === 0);
          clearBtn.onclick = function () {
            if (window.confirm('Clear all saved learning progress and bookmarks?')) {
              FL.clearAll();
            }
          };
        }

        // Progress Bar
        if (totalLessons > 0 && progressWrap) {
          var pct = Math.min(100, Math.round((completedCount / totalLessons) * 100));
          progressWrap.classList.remove('fl-cw-hidden');
          progressLabel.textContent = completedCount + ' / ' + totalLessons + ' done';
          progressPct.textContent = pct + '%';
          progressFill.style.width = pct + '%';
        } else if (progressWrap) {
          progressWrap.classList.add('fl-cw-hidden');
        }

        // Resume Card
        if (targetResume && resumeCard) {
          resumeCard.classList.remove('fl-cw-hidden');
          resumeBadge.textContent = 'Last Read';
          resumeCourse.textContent = targetResume.courseTitle || (targetResume.section ? targetResume.section.toUpperCase() : '');
          resumeTitle.textContent = targetResume.title || 'Continue Lesson';
          if (targetResume.headingText) {
            resumeSub.textContent = targetResume.headingText + (targetResume.scrollPct ? ' (' + targetResume.scrollPct + '%)' : '');
          } else if (targetResume.scrollPct > 5) {
            resumeSub.textContent = targetResume.scrollPct + '% read';
          } else {
            resumeSub.textContent = 'Resume lesson';
          }
          resumeLink.href = targetResume.url;
          resumeBtnText.textContent = 'Resume';
        } else if (mode === 'course-landing' && firstUrl && resumeCard) {
          resumeCard.classList.remove('fl-cw-hidden');
          resumeBadge.textContent = 'Start';
          resumeCourse.textContent = courseTitle;
          resumeTitle.textContent = firstTitle || 'Lesson 1';
          resumeSub.textContent = 'Begin course';
          resumeLink.href = firstUrl;
          resumeBtnText.textContent = 'Start';
        } else if (resumeCard) {
          resumeCard.classList.add('fl-cw-hidden');
        }

        // Bookmarks List
        var bmCountEl = document.getElementById('fl-cw-bm-count');
        if (bmCountEl) {
          bmCountEl.textContent = relevantBookmarks.length > 0
            ? 'Saved Bookmarks (' + relevantBookmarks.length + ')'
            : 'Saved Bookmarks';
        }
        var maxBookmarks = mode === 'bookmarks' ? 50 : 6;
        if (relevantBookmarks.length > 0 && bmWrap && bmList) {
          bmWrap.classList.remove('fl-cw-hidden');
          bmList.innerHTML = '';
          relevantBookmarks.slice(0, maxBookmarks).forEach(function (bm) {
            var li = document.createElement('li');
            li.className = 'fl-cw-bm-item';

            var link = document.createElement('a');
            link.className = 'fl-cw-bm-link';
            link.href = bm.url;

            var titleSpan = document.createElement('span');
            titleSpan.className = 'fl-cw-bm-title';
            titleSpan.textContent = bm.title || bm.url;
            link.appendChild(titleSpan);

            var metaSpan = document.createElement('span');
            metaSpan.className = 'fl-cw-bm-meta';
            metaSpan.textContent = bm.headingText
              ? bm.headingText
              : (bm.courseTitle || bm.section || 'Saved');
            link.appendChild(metaSpan);

            var remBtn = document.createElement('button');
            remBtn.type = 'button';
            remBtn.className = 'fl-cw-bm-remove';
            remBtn.title = 'Remove bookmark';
            remBtn.setAttribute('aria-label', 'Remove bookmark');
            remBtn.textContent = '×';
            remBtn.addEventListener('click', function () {
              FL.removeBookmark(bm.url);
            });

            li.appendChild(link);
            li.appendChild(remBtn);
            bmList.appendChild(li);
          });
        } else if (bmWrap) {
          bmWrap.classList.add('fl-cw-hidden');
        }

        // All Courses Progress + Empty State in Bookmarks Dashboard Mode
        var allCoursesWrap = document.getElementById('fl-cw-all-courses');
        var coursesGrid = document.getElementById('fl-cw-courses-grid');
        var emptyWrap = document.getElementById('fl-cw-empty');
        if (mode === 'bookmarks' && allCoursesWrap && coursesGrid) {
          var slugs = Object.keys(coursesMeta);
          if (slugs.length > 0) {
            allCoursesWrap.classList.remove('fl-cw-hidden');
            coursesGrid.innerHTML = '';
            slugs.forEach(function (slug) {
              var meta = coursesMeta[slug];
              if (!meta || !meta.total) return;
              var doneCount = allCompleted.filter(function (c) { return c.courseSlug === slug; }).length;
              var cPct = Math.min(100, Math.round((doneCount / meta.total) * 100));
              var item = document.createElement('a');
              item.className = 'fl-cw-course-item';
              item.href = '/courses/' + slug + '/';
              item.innerHTML =
                '<div class="fl-cw-course-name">' + (meta.title || slug) + '</div>' +
                '<div class="fl-card-progress-meta"><span>' + doneCount + ' / ' + meta.total + ' lessons</span><span>' + cPct + '%</span></div>' +
                '<div class="fl-card-progress-track"><div class="fl-card-progress-fill" style="width:' + cPct + '%"></div></div>';
              coursesGrid.appendChild(item);
            });
          } else {
            allCoursesWrap.classList.add('fl-cw-hidden');
          }
          if (emptyWrap) {
            var nothingSaved = !targetResume && relevantBookmarks.length === 0 && allCompleted.length === 0;
            emptyWrap.classList.toggle('fl-cw-hidden', !nothingSaved);
          }
        }
      }

      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', renderContinueWidget);
      } else {
        renderContinueWidget();
      }
      window.addEventListener('fincz:learning-updated', renderContinueWidget);
    })();

/* === layouts/_partials/custom/article-utility-bar.html === */
(function () {
    const playBtn = document.getElementById('btn-play-speech');
    const playIconWrap = document.getElementById('speech-play-icon');
    const stopBtn = document.getElementById('btn-stop-speech');
    const prevBtn = document.getElementById('btn-prev-speech');
    const nextBtn = document.getElementById('btn-next-speech');
    const speechText = document.getElementById('speech-text');
    const playerPanel = document.getElementById('speech-player-panel');
    const statusLabel = document.getElementById('speech-status-label');
    const eqWrap = document.getElementById('speech-eq');
    const counterEl = document.getElementById('speech-counter');
    const etaEl = document.getElementById('speech-eta');
    const progressTrack = document.getElementById('speech-progress-track');
    const progressFill = document.getElementById('speech-progress-fill');
    const printBtn = document.getElementById('btn-print-pdf');
    const speedSelect = document.getElementById('speed-select');

    const ICON_VOLUME =
      '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 8a5 5 0 0 1 0 8"/><path d="M17.7 5a9 9 0 0 1 0 14"/><path d="M6 15h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l3.5 -4.5a.8 .8 0 0 1 1.5 .5v14a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5"/></svg>';
    const ICON_PAUSE =
      '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 5m0 1a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1z"/><path d="M14 5m0 1a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1z"/></svg>';
    const ICON_PLAY =
      '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4v16l13 -8z"/></svg>';

    // 1. PDF / Print Action
    if (printBtn) {
      printBtn.addEventListener('click', function () {
        window.print();
      });
    }

    // 2. Audio Web Speech Synthesis
    if (!('speechSynthesis' in window)) {
      if (playBtn) playBtn.style.display = 'none';
      if (speedSelect && speedSelect.parentElement) speedSelect.parentElement.style.display = 'none';
      return;
    }

    const synth = window.speechSynthesis;
    let chunks = []; // { text, el }
    let currentIndex = 0;
    let isSpeaking = false;
    let isPaused = false;
    let keepAliveTimer = null;
    let watchdogTimer = null;
    let lastChunkStartAt = 0;
    let selectedVoice = null;
    let currentUtterance = null;
    let wakeLock = null;
    let silentAudio = null;
    let silentAudioUrl = null;
    let activeHighlightedEl = null;
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    // Create tiny 1-second silent WAV Blob URL so mobile browsers keep media session active on screen-off
    function ensureSilentAudio() {
      if (silentAudio) return silentAudio;
      try {
        const sampleRate = 8000;
        const numSamples = sampleRate;
        const buffer = new ArrayBuffer(44 + numSamples);
        const view = new DataView(buffer);
        const writeStr = (offset, str) => {
          for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
        };
        writeStr(0, 'RIFF');
        view.setUint32(4, 36 + numSamples, true);
        writeStr(8, 'WAVE');
        writeStr(12, 'fmt ');
        view.setUint32(16, 16, true);
        view.setUint16(20, 1, true);
        view.setUint16(22, 1, true);
        view.setUint32(24, sampleRate, true);
        view.setUint32(28, sampleRate, true);
        view.setUint16(32, 1, true);
        view.setUint16(34, 8, true);
        writeStr(36, 'data');
        view.setUint32(40, numSamples, true);
        for (let i = 0; i < numSamples; i++) view.setUint8(44 + i, 128);

        const blob = new Blob([buffer], { type: 'audio/wav' });
        silentAudioUrl = URL.createObjectURL(blob);
        silentAudio = new Audio(silentAudioUrl);
        silentAudio.loop = true;
        silentAudio.volume = 0.01;
        silentAudio.setAttribute('playsinline', '');
      } catch {
        silentAudio = null;
      }
      return silentAudio;
    }

    function startBackgroundKeepAliveMedia() {
      const audio = ensureSilentAudio();
      if (audio) {
        audio.play().catch(() => {});
      }
      if ('mediaSession' in navigator) {
        const titleEl = document.querySelector('article h1');
        const imgEl = document.querySelector('article img');
        const articleTitle = titleEl ? titleEl.innerText.trim() : document.title;
        try {
          navigator.mediaSession.metadata = new MediaMetadata({
            title: articleTitle,
            artist: 'Fincz Learn Audio',
            album: 'Fincz Learn',
            artwork: imgEl && imgEl.src ? [{ src: imgEl.src, sizes: '512x512' }] : [],
          });
          navigator.mediaSession.playbackState = 'playing';
          navigator.mediaSession.setActionHandler('play', () => resumeSpeech());
          navigator.mediaSession.setActionHandler('pause', () => pauseSpeech());
          navigator.mediaSession.setActionHandler('stop', () => stopPlayback());
          navigator.mediaSession.setActionHandler('previoustrack', () => jumpChunk(-1));
          navigator.mediaSession.setActionHandler('nexttrack', () => jumpChunk(1));
        } catch {
          // Ignore unsupported MediaSession fields
        }
      }
    }

    function pauseBackgroundKeepAliveMedia() {
      if (silentAudio && !silentAudio.paused) {
        silentAudio.pause();
      }
      if ('mediaSession' in navigator) {
        try {
          navigator.mediaSession.playbackState = 'paused';
        } catch {}
      }
    }

    function stopBackgroundKeepAliveMedia() {
      if (silentAudio) {
        silentAudio.pause();
        silentAudio.currentTime = 0;
      }
      if ('mediaSession' in navigator) {
        try {
          navigator.mediaSession.playbackState = 'none';
        } catch {}
      }
    }

    async function requestWakeLock() {
      if ('wakeLock' in navigator) {
        try {
          wakeLock = await navigator.wakeLock.request('screen');
        } catch {
          wakeLock = null;
        }
      }
    }

    function releaseWakeLock() {
      if (wakeLock) {
        wakeLock.release().catch(() => {});
        wakeLock = null;
      }
    }

    function getBestVoice() {
      const allVoices = synth.getVoices() || [];
      const contentEl = document.querySelector('article .content') || document.querySelector('article');
      const hasHindi = contentEl ? /[\u0900-\u097F]/.test(contentEl.innerText || '') : true;

      let selected = null;
      if (hasHindi) {
        selected = allVoices.find(
          (v) =>
            (v.lang && (v.lang.startsWith('hi') || v.lang.startsWith('ur'))) ||
            v.name.toLowerCase().includes('hindi')
        );
      } else {
        selected = allVoices.find((v) => v.lang && v.lang.startsWith('en-IN'));
        if (!selected) {
          selected = allVoices.find((v) => v.lang && v.lang.startsWith('en'));
        }
      }
      if (!selected && allVoices.length) {
        selected = allVoices.find((v) => v.default) || allVoices[0];
      }
      return selected;
    }

    function initVoice() {
      selectedVoice = getBestVoice();
    }

    initVoice();
    if (speechSynthesis.onvoiceschanged !== undefined) {
      speechSynthesis.onvoiceschanged = initVoice;
    }

    function getSpeed() {
      return speedSelect ? parseFloat(speedSelect.value) || 1.0 : 1.0;
    }

    if (speedSelect) {
      speedSelect.addEventListener('change', function () {
        updateProgressUI();
        if (isSpeaking && !isPaused) {
          synth.cancel();
          speakNextChunk();
        }
      });
    }

    function cleanSpeechText(text) {
      if (!text) return '';
      return text
        .replace(/https?:\/\/\S+/g, '')
        .replace(/\[\d+\]/g, '')
        .replace(/[*#_~`>]+/g, '')
        .replace(/^\s*[-•]\s*/gm, '')
        .replace(/([।?!])\s*/g, '$1 ')
        .replace(/\s+/g, ' ')
        .trim();
    }

    function getArticleChunks() {
      const result = [];

      const titleEl = document.querySelector('article h1');
      if (titleEl && titleEl.innerText) {
        const cleanTitle = cleanSpeechText(titleEl.innerText);
        if (cleanTitle) result.push({ text: cleanTitle + '।', el: titleEl });
      }

      const articleContent = document.querySelector('article .content') || document.querySelector('article .prose');
      if (articleContent) {
        const nodes = articleContent.querySelectorAll('p, h2, h3, h4, blockquote, li');
        nodes.forEach((node) => {
          if (
            node.closest('.article-utility-bar') ||
            node.closest('.featured-image-wrapper') ||
            node.closest('pre') ||
            node.closest('.hextra-code-block')
          ) {
            return;
          }

          const raw = node.innerText || '';
          const cleaned = cleanSpeechText(raw);
          if (!cleaned || cleaned.length < 2) return;

          const isHeading = /^H[2-4]$/i.test(node.tagName);
          const finalText = isHeading && !/[।?!.]$/.test(cleaned) ? cleaned + '।' : cleaned;

          if (finalText.length <= 200) {
            result.push({ text: finalText, el: node });
          } else {
            const sentences = finalText.match(/[^।?!.]+[।?!.]*/g) || [finalText];
            let chunk = '';
            for (const s of sentences) {
              const trimmed = s.trim();
              if (!trimmed) continue;
              if (chunk && (chunk + ' ' + trimmed).length > 200) {
                result.push({ text: chunk.trim(), el: node });
                chunk = trimmed;
              } else {
                chunk = chunk ? chunk + ' ' + trimmed : trimmed;
              }
            }
            if (chunk.trim()) result.push({ text: chunk.trim(), el: node });
          }
        });
      }

      return result;
    }

    function clearHighlight() {
      if (activeHighlightedEl) {
        activeHighlightedEl.classList.remove('fl-aub-highlight');
        activeHighlightedEl = null;
      }
    }

    function highlightCurrentElement() {
      clearHighlight();
      const item = chunks[currentIndex];
      if (!item || !item.el) return;
      if (item.el.tagName === 'H1') return;
      activeHighlightedEl = item.el;
      activeHighlightedEl.classList.add('fl-aub-highlight');
    }

    function updateProgressUI() {
      const total = chunks.length;
      const done = Math.min(currentIndex + 1, total);
      const pct = total ? Math.round((done / total) * 100) : 0;

      if (counterEl) counterEl.textContent = `${done} / ${total}`;
      if (progressFill) progressFill.style.width = `${pct}%`;
      if (progressTrack) progressTrack.setAttribute('aria-valuenow', String(pct));

      if (etaEl && total) {
        const remainingChars = chunks.slice(currentIndex).reduce((acc, c) => acc + (c.text ? c.text.length : 0), 0);
        const charsPerMin = 850 * getSpeed();
        const mins = Math.max(1, Math.ceil(remainingChars / charsPerMin));
        etaEl.textContent = `~${mins}m left`;
      }
    }

    function startTimers() {
      if (!isMobile) {
        if (keepAliveTimer) clearInterval(keepAliveTimer);
        keepAliveTimer = setInterval(() => {
          if (synth.speaking && !synth.paused) {
            synth.pause();
            synth.resume();
          }
        }, 10000);
      }
      if (watchdogTimer) clearInterval(watchdogTimer);
      watchdogTimer = setInterval(() => {
        if (isSpeaking && !isPaused && !synth.speaking && Date.now() - lastChunkStartAt > 2500) {
          speakNextChunk();
        }
      }, 3000);
    }

    function stopTimers() {
      if (keepAliveTimer) {
        clearInterval(keepAliveTimer);
        keepAliveTimer = null;
      }
      if (watchdogTimer) {
        clearInterval(watchdogTimer);
        watchdogTimer = null;
      }
    }

    function stopPlayback() {
      stopTimers();
      synth.cancel();
      stopBackgroundKeepAliveMedia();
      releaseWakeLock();
      clearHighlight();
      currentUtterance = null;
      isSpeaking = false;
      isPaused = false;
      chunks = [];
      currentIndex = 0;

      if (speechText) speechText.textContent = 'Listen';
      if (playIconWrap) playIconWrap.innerHTML = ICON_VOLUME;
      if (playerPanel) playerPanel.classList.add('fl-aub-hidden');
      if (progressFill) progressFill.style.width = '0%';
    }

    function pauseSpeech() {
      if (!isSpeaking || isPaused) return;
      isPaused = true;
      synth.cancel();
      stopTimers();
      pauseBackgroundKeepAliveMedia();
      releaseWakeLock();
      if (speechText) speechText.textContent = 'Resume';
      if (playIconWrap) playIconWrap.innerHTML = ICON_PLAY;
      if (statusLabel) statusLabel.textContent = 'Paused';
      if (eqWrap) eqWrap.classList.add('fl-aub-eq-paused');
    }

    function resumeSpeech() {
      if (!isSpeaking) {
        startSpeech();
        return;
      }
      if (!isPaused) return;
      isPaused = false;
      if (speechText) speechText.textContent = 'Pause';
      if (playIconWrap) playIconWrap.innerHTML = ICON_PAUSE;
      if (statusLabel) statusLabel.textContent = 'Playing...';
      if (eqWrap) eqWrap.classList.remove('fl-aub-eq-paused');
      startBackgroundKeepAliveMedia();
      requestWakeLock();
      startTimers();
      speakNextChunk();
    }

    function jumpChunk(delta) {
      if (!isSpeaking || !chunks.length) return;
      const target = Math.max(0, Math.min(chunks.length - 1, currentIndex + delta));
      currentIndex = target;
      updateProgressUI();
      highlightCurrentElement();
      if (!isPaused) {
        synth.cancel();
        speakNextChunk();
      }
    }

    function speakNextChunk() {
      if (!isSpeaking || isPaused) return;

      if (currentIndex >= chunks.length) {
        stopPlayback();
        return;
      }

      updateProgressUI();
      highlightCurrentElement();

      const text = chunks[currentIndex].text;
      const utterance = new SpeechSynthesisUtterance(text);
      currentUtterance = utterance;
      lastChunkStartAt = Date.now();

      if (!selectedVoice) initVoice();
      utterance.lang = selectedVoice?.lang || 'hi-IN';
      utterance.rate = getSpeed();
      utterance.pitch = 1.0;
      if (selectedVoice) utterance.voice = selectedVoice;

      utterance.onend = function () {
        if (!isSpeaking || isPaused) return;
        currentIndex++;
        setTimeout(speakNextChunk, 60);
      };

      utterance.onerror = function (e) {
        if (!isSpeaking || isPaused) return;
        if (e.error !== 'canceled' && e.error !== 'interrupted') {
          currentIndex++;
          setTimeout(speakNextChunk, 60);
        }
      };

      synth.speak(currentUtterance);
    }

    function startSpeech() {
      initVoice();
      chunks = getArticleChunks();
      if (!chunks.length) return;

      synth.cancel();
      currentIndex = 0;
      isSpeaking = true;
      isPaused = false;

      if (speechText) speechText.textContent = 'Pause';
      if (playIconWrap) playIconWrap.innerHTML = ICON_PAUSE;
      if (statusLabel) statusLabel.textContent = 'Playing...';
      if (eqWrap) eqWrap.classList.remove('fl-aub-eq-paused');
      if (playerPanel) playerPanel.classList.remove('fl-aub-hidden');

      startBackgroundKeepAliveMedia();
      requestWakeLock();
      startTimers();
      speakNextChunk();
    }

    if (playBtn) {
      playBtn.addEventListener('click', function () {
        synth.getVoices();
        if (!isSpeaking) {
          startSpeech();
        } else if (isPaused) {
          resumeSpeech();
        } else {
          pauseSpeech();
        }
      });
    }

    if (stopBtn) stopBtn.addEventListener('click', stopPlayback);
    if (prevBtn) prevBtn.addEventListener('click', () => jumpChunk(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => jumpChunk(1));

    if (progressTrack) {
      progressTrack.addEventListener('click', function (e) {
        if (!isSpeaking || !chunks.length) return;
        const rect = progressTrack.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        currentIndex = Math.min(chunks.length - 1, Math.floor(ratio * chunks.length));
        updateProgressUI();
        highlightCurrentElement();
        if (!isPaused) {
          synth.cancel();
          speakNextChunk();
        }
      });
    }

    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible' && isSpeaking && !isPaused) {
        requestWakeLock();
        startBackgroundKeepAliveMedia();
        if (!synth.speaking) {
          speakNextChunk();
        }
      }
    });

    window.addEventListener('beforeunload', function () {
      synth.cancel();
      stopTimers();
      stopBackgroundKeepAliveMedia();
      releaseWakeLock();
      if (silentAudioUrl) URL.revokeObjectURL(silentAudioUrl);
    });
  })();

  // Bookmark, Completion & Scroll-Position Resume Tracking
  (function () {
    function initLearningControls() {
      const bar = document.getElementById('fl-article-utility-bar');
      if (!bar || !window.FinczLearn) return;

    const FL = window.FinczLearn;
    const meta = {
      url: bar.dataset.url || window.location.pathname,
      title: bar.dataset.title || document.title,
      section: bar.dataset.section || '',
      courseSlug: bar.dataset.courseSlug || '',
      courseTitle: bar.dataset.courseTitle || '',
      totalLessons: parseInt(bar.dataset.totalLessons || '0', 10) || 0
    };

    const bmBtn = document.getElementById('btn-bookmark-lesson');
    const bmLabel = document.getElementById('fl-bm-label');
    const bmIcon = document.getElementById('fl-bm-icon');
    const doneBtn = document.getElementById('btn-complete-lesson');
    const doneLabel = document.getElementById('fl-done-label');
    const resumeBanner = document.getElementById('fl-resume-banner');
    const resumeText = document.getElementById('fl-resume-text');
    const resumeJumpBtn = document.getElementById('fl-btn-resume-jump');
    const resumeDismissBtn = document.getElementById('fl-btn-resume-dismiss');

    // Read any prior saved scroll position before recording this visit
    const prevState = FL.getState();
    const normUrl = FL.normalizeUrl(meta.url);
    const prevBookmark = prevState.bookmarks[normUrl];
    const prevCourse = meta.courseSlug ? prevState.lastReadByCourse[meta.courseSlug] : null;
    const priorEntry =
      prevBookmark && prevBookmark.scrollPct > 8
        ? prevBookmark
        : prevCourse && FL.normalizeUrl(prevCourse.url) === normUrl && prevCourse.scrollPct > 8
          ? prevCourse
          : null;

    // Record visit (FinczLearn preserves same-URL scrollPct/headingId)
    FL.recordVisit(meta);

    function getCurrentReadingPosition() {
      const docEl = document.documentElement;
      const scrollTop = window.scrollY || docEl.scrollTop || 0;
      const maxScroll = Math.max(1, docEl.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, Math.round((scrollTop / maxScroll) * 100)));

      const headings = document.querySelectorAll('article .content h2, article .content h3');
      let nearestId = '';
      let nearestText = '';
      for (let i = 0; i < headings.length; i++) {
        const rect = headings[i].getBoundingClientRect();
        if (rect.top <= 140) {
          nearestId = headings[i].id || '';
          nearestText = (headings[i].textContent || '').replace(/#$/, '').trim();
        } else {
          break;
        }
      }
      return { scrollPct: pct, headingId: nearestId, headingText: nearestText };
    }

    function syncButtonsUI() {
      const bm = FL.isBookmarked(meta.url);
      const done = FL.isCompleted(meta.url);

      if (bmBtn && bmLabel && bmIcon) {
        bmBtn.setAttribute('aria-pressed', bm ? 'true' : 'false');
        bmBtn.classList.toggle('fl-aub-btn-bookmarked', bm);
        bmLabel.textContent = bm ? 'Bookmarked' : 'Bookmark';
        bmIcon.setAttribute('fill', bm ? 'currentColor' : 'none');
      }

      if (doneBtn && doneLabel) {
        doneBtn.setAttribute('aria-pressed', done ? 'true' : 'false');
        doneBtn.classList.toggle('fl-aub-btn-completed', done);
        doneLabel.textContent = done ? 'Completed' : 'Done';
      }

      if (meta.courseSlug && meta.totalLessons > 0) {
        const cpStats = document.getElementById('fl-aub-cp-stats');
        const cpFill = document.getElementById('fl-aub-cp-fill');
        const state = FL.getState();
        const completedCount = Object.keys(state.completed).filter(function (k) {
          return state.completed[k] && state.completed[k].courseSlug === meta.courseSlug;
        }).length;
        const pct = Math.min(100, Math.round((completedCount / meta.totalLessons) * 100));
        if (cpStats) cpStats.textContent = completedCount + ' / ' + meta.totalLessons + ' • ' + pct + '%';
        if (cpFill) cpFill.style.width = pct + '%';
      }
    }

    if (bmBtn) {
      bmBtn.addEventListener('click', function () {
        const pos = getCurrentReadingPosition();
        FL.toggleBookmark(Object.assign({}, meta, pos));
        syncButtonsUI();
      });
    }

    if (doneBtn) {
      doneBtn.addEventListener('click', function () {
        FL.toggleCompleted(meta);
        syncButtonsUI();
      });
    }

    window.addEventListener('fincz:learning-updated', syncButtonsUI);
    syncButtonsUI();

    // Show Smart Resume Banner if returning mid-lesson
    if (priorEntry && priorEntry.scrollPct > 8 && priorEntry.scrollPct < 96 && resumeBanner && resumeJumpBtn) {
      if (priorEntry.headingText) {
        resumeText.textContent = 'Last: ' + priorEntry.headingText;
      } else {
        resumeText.textContent = 'Read ' + priorEntry.scrollPct + '%';
      }
      resumeBanner.classList.remove('fl-aub-hidden');

      resumeJumpBtn.addEventListener('click', function () {
        let targetEl = null;
        if (priorEntry.headingId) {
          targetEl = document.getElementById(priorEntry.headingId);
        }
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
          window.scrollTo({ top: Math.round((priorEntry.scrollPct / 100) * maxScroll), behavior: 'smooth' });
        }
        resumeBanner.classList.add('fl-aub-hidden');
      });

      if (resumeDismissBtn) {
        resumeDismissBtn.addEventListener('click', function () {
          resumeBanner.classList.add('fl-aub-hidden');
        });
      }
    }

    // Throttled scroll position saver
    let scrollTimer = null;
    function saveCurrentScroll() {
      const pos = getCurrentReadingPosition();
      FL.updateScroll(meta.url, meta.courseSlug, pos.scrollPct, pos.headingId, pos.headingText);
    }

    window.addEventListener('scroll', function () {
      if (scrollTimer) return;
      scrollTimer = setTimeout(function () {
        scrollTimer = null;
        saveCurrentScroll();
      }, 700);
    }, { passive: true });

    window.addEventListener('pagehide', saveCurrentScroll);
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initLearningControls);
    } else {
      initLearningControls();
    }
  })();

/* === layouts/_partials/custom/content-end.html === */
(function () {
        function initLessonEndCard() {
          var card = document.getElementById('fl-lesson-end-card');
          if (!card || !window.FinczLearn) return;
          var FL = window.FinczLearn;
          var meta = {
            url: card.dataset.url || window.location.pathname,
            title: card.dataset.title || document.title,
            section: card.dataset.section || 'courses',
            courseSlug: card.dataset.courseSlug || '',
            courseTitle: card.dataset.courseTitle || ''
          };
          var nextUrl = card.dataset.nextUrl || '';
          var info = document.getElementById('fl-lec-info');
          var bmBtn = document.getElementById('fl-lec-bm-btn');
          var bmText = document.getElementById('fl-lec-bm-text');
          var nextBtn = document.getElementById('fl-lec-next-btn');
          var nextText = document.getElementById('fl-lec-next-text');
          var doneBtn = document.getElementById('fl-lec-done-btn');
          var doneText = document.getElementById('fl-lec-done-text');

          function syncEndCard() {
            var done = FL.isCompleted(meta.url);
            var bm = FL.isBookmarked(meta.url);

            if (info) {
              info.classList.toggle('fl-lec-hidden', !done);
            }
            if (bmBtn && bmText) {
              bmBtn.classList.toggle('is-bookmarked', bm);
              bmBtn.setAttribute('aria-pressed', bm ? 'true' : 'false');
              bmText.textContent = bm ? 'Bookmarked' : 'Bookmark';
            }
            if (nextText) {
              nextText.textContent = done ? 'Next Lesson' : 'Complete & Next';
            }
            if (doneBtn && doneText) {
              doneBtn.classList.toggle('is-done', done);
              doneText.textContent = done ? 'Done' : 'Mark Complete';
            }
          }

          if (bmBtn) {
            bmBtn.addEventListener('click', function () {
              FL.toggleBookmark(meta);
              syncEndCard();
            });
          }

          if (nextBtn) {
            nextBtn.addEventListener('click', function () {
              FL.setCompleted(meta, true);
              if (nextUrl) {
                window.location.href = nextUrl;
              }
            });
          }

          if (doneBtn) {
            doneBtn.addEventListener('click', function () {
              FL.toggleCompleted(meta);
              syncEndCard();
            });
          }

          window.addEventListener('fincz:learning-updated', syncEndCard);
          syncEndCard();
        }

        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', initLessonEndCard);
        } else {
          initLessonEndCard();
        }
      })();
