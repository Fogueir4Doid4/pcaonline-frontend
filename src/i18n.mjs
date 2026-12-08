import { messages } from "./messages.mjs";

export const fallbackLocale = "pt-BR";
const preferenceKey = "pcaonline.locale";

function supportedLocale(value) {
  if (typeof value !== "string") return undefined;
  const language = value.toLowerCase().split("-")[0];
  return Object.keys(messages).find((locale) => locale.toLowerCase().split("-")[0] === language);
}

export function chooseLocale(preferred, browserLocales = []) {
  return supportedLocale(preferred) ?? browserLocales.map(supportedLocale).find(Boolean) ?? fallbackLocale;
}

export function translate(locale, key, values = {}) {
  const message = messages[locale]?.[key] ?? messages[fallbackLocale][key];
  return message.replace(/\{(\w+)\}/g, (placeholder, name) => values[name] ?? placeholder);
}

export function initializeLanguage(render) {
  const picker = document.getElementById("locale");
  let currentLocale;

  function savedPreference() {
    try {
      return localStorage.getItem(preferenceKey);
    } catch {
      // Continue with the current page language when storage is blocked.
      return currentLocale;
    }
  }

  function apply(locale) {
    if (locale === currentLocale) return;
    currentLocale = locale;
    document.documentElement.lang = locale;
    picker.value = locale;
    const t = (key, values) => translate(locale, key, values);
    for (const element of document.querySelectorAll("[data-i18n]")) {
      element.textContent = t(element.dataset.i18n);
    }
    for (const element of document.querySelectorAll("[data-i18n-label]")) {
      element.setAttribute("aria-label", t(element.dataset.i18nLabel));
    }
    render(locale, t);
  }

  function browserLocales() {
    return navigator.languages?.length ? navigator.languages : [navigator.language];
  }

  picker.addEventListener("change", () => {
    const locale = chooseLocale(picker.value, browserLocales());
    try {
      localStorage.setItem(preferenceKey, locale);
    } catch {
      // The selection still applies to the open page.
    }
    apply(locale);
  });
  window.addEventListener("storage", (event) => {
    if (event.key === preferenceKey || event.key === null) {
      apply(chooseLocale(event.newValue, browserLocales()));
    }
  });
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) apply(chooseLocale(savedPreference(), browserLocales()));
  });

  apply(chooseLocale(savedPreference(), browserLocales()));
  picker.disabled = false;
}
