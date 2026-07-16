(function () {
  const STORAGE_KEY = 'gamingtoolkit-language';
  const DEFAULT_LANGUAGE = 'es';
  const SOURCE_LANGUAGE = 'es';
  const SUPPORTED = ['es', 'en', 'pt', 'fr'];
  const GOOGLE_COMBO = '.goog-te-combo';

  if (window.__gamingToolkitLanguageReady) return;
  window.__gamingToolkitLanguageReady = true;

  function savedLanguage() {
    const saved = localStorage.getItem(STORAGE_KEY);
    return SUPPORTED.includes(saved) ? saved : DEFAULT_LANGUAGE;
  }

  function setCookie(name, value) {
    const maxAge = 60 * 60 * 24 * 365;
    document.cookie = `${name}=${value}; path=/; max-age=${maxAge}; SameSite=Lax`;

    const host = window.location.hostname;
    if (host && host !== 'localhost' && host !== '127.0.0.1') {
      document.cookie = `${name}=${value}; path=/; domain=.${host}; max-age=${maxAge}; SameSite=Lax`;
    }
  }

  function setTranslateCookie(language) {
    const target = SUPPORTED.includes(language) ? language : DEFAULT_LANGUAGE;
    setCookie('googtrans', `/${SOURCE_LANGUAGE}/${target}`);
  }

  function syncSelectors(language) {
    document.querySelectorAll('[data-language-select]').forEach((select) => {
      select.value = language;
    });

    document.querySelectorAll('[data-language-option]').forEach((button) => {
      const isActive = button.getAttribute('data-language-option') === language;
      button.setAttribute('aria-pressed', String(isActive));
      button.classList.toggle('bg-primary', isActive);
      button.classList.toggle('text-white', isActive);
      button.classList.toggle('shadow', isActive);
      button.classList.toggle('text-violet-100', !isActive);
    });
  }

  function hideGoogleChrome() {
    if (document.getElementById('gamingtoolkit-translate-style')) return;

    const style = document.createElement('style');
    style.id = 'gamingtoolkit-translate-style';
    style.textContent = `
      .goog-te-banner-frame,
      .skiptranslate iframe,
      #goog-gt-tt,
      .goog-te-balloon-frame,
      .VIpgJd-ZVi9od-aZ2wEe-wOHMyf,
      .VIpgJd-ZVi9od-ORHb-OEVmcd {
        display: none !important;
        visibility: hidden !important;
      }

      body {
        top: 0 !important;
      }

      #google_translate_element {
        position: fixed;
        width: 1px;
        height: 1px;
        overflow: hidden;
        opacity: 0;
        pointer-events: none;
      }
    `;
    document.head.appendChild(style);
  }

  function ensureWidgetContainer() {
    let container = document.getElementById('google_translate_element');
    if (!container) {
      container = document.createElement('div');
      container.id = 'google_translate_element';
      container.setAttribute('aria-hidden', 'true');
      document.body.appendChild(container);
    }
    return container;
  }

  function applyGoogleCombo(language) {
    const combo = document.querySelector(GOOGLE_COMBO);
    if (!combo) return false;

    combo.value = language;
    combo.dispatchEvent(new Event('change'));
    return true;
  }

  function applyLanguage(language, reloadWhenNeeded) {
    const target = SUPPORTED.includes(language) ? language : DEFAULT_LANGUAGE;

    localStorage.setItem(STORAGE_KEY, target);
    document.documentElement.lang = target;
    syncSelectors(target);
    setTranslateCookie(target);

    if (!applyGoogleCombo(target) && reloadWhenNeeded) {
      window.location.reload();
    }
  }

  function wireSelectors() {
    document.querySelectorAll('[data-language-select]').forEach((select) => {
      if (select.dataset.languageWired === 'true') return;
      select.dataset.languageWired = 'true';
      select.addEventListener('change', (event) => {
        applyLanguage(event.currentTarget.value, true);
      });
    });

    document.querySelectorAll('[data-language-option]').forEach((button) => {
      if (button.dataset.languageWired === 'true') return;
      button.dataset.languageWired = 'true';
      button.addEventListener('click', (event) => {
        const language = event.currentTarget.getAttribute('data-language-option');
        applyLanguage(language, true);
      });
    });
  }

  window.gamingToolkitTranslateInit = function () {
    ensureWidgetContainer();
    new window.google.translate.TranslateElement(
      {
        pageLanguage: SOURCE_LANGUAGE,
        includedLanguages: SUPPORTED.join(','),
        autoDisplay: false,
        layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
      },
      'google_translate_element'
    );

    setTimeout(() => applyLanguage(savedLanguage(), false), 500);
    setTimeout(() => applyLanguage(savedLanguage(), false), 1200);
  };

  function loadGoogleTranslate() {
    if (window.google?.translate?.TranslateElement) {
      window.gamingToolkitTranslateInit();
      return;
    }

    if (document.querySelector('script[data-google-translate]')) return;

    const script = document.createElement('script');
    script.src = 'https://translate.google.com/translate_a/element.js?cb=gamingToolkitTranslateInit';
    script.async = true;
    script.dataset.googleTranslate = 'true';
    document.head.appendChild(script);
  }

  function init() {
    const language = savedLanguage();
    hideGoogleChrome();
    ensureWidgetContainer();
    syncSelectors(language);
    setTranslateCookie(language);
    document.documentElement.lang = language;
    wireSelectors();
    loadGoogleTranslate();
  }

  document.addEventListener('astro:page-load', init);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
