import { LANGUAGES, languageByCode } from "./languages.js";
import { translateText } from "./translator.js";
import { SpeechController } from "./speech.js";
import { getHistory, saveConversation, deleteConversation, clearHistory } from "./history.js";

const $ = selector => document.querySelector(selector);
const sourceSelect = $("#sourceLanguage");
const targetSelect = $("#targetLanguage");
const sourceText = $("#sourceText");
const translatedText = $("#translatedText");
let currentMode = "face";
let listening = false;

function populateLanguages() {
  for (const language of LANGUAGES) {
    const optionA = new Option(`${language.flag}  ${language.name}`, language.code);
    const optionB = new Option(`${language.flag}  ${language.name}`, language.code);
    sourceSelect.add(optionA);
    targetSelect.add(optionB);
  }
  sourceSelect.value = "uz-UZ";
  targetSelect.value = "en-US";
  updateLanguageLabels();
}

function updateLanguageLabels() {
  const source = languageByCode(sourceSelect.value);
  const target = languageByCode(targetSelect.value);
  $("#sourceFlag").textContent = source.flag;
  $("#targetFlag").textContent = target.flag;
  $("#sourceHeading").textContent = `${source.flag} Sizning nutqingiz`;
  $("#targetHeading").textContent = `${target.flag} Tarjima`;
}

function toast(message) {
  const element = $("#toast");
  element.textContent = message;
  element.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => element.classList.remove("show"), 2300);
}

async function translate() {
  const result = await translateText(sourceText.value, sourceSelect.value, targetSelect.value);
  translatedText.textContent = result.text || result.message;
  $("#translationStatus").textContent = result.message;
  if (result.ok && sourceText.value.trim()) {
    renderHistory(saveConversation({
      source: sourceText.value.trim(),
      translated: result.text,
      sourceLanguage: sourceSelect.value,
      targetLanguage: targetSelect.value
    }));
  }
}

function renderHistory(items = getHistory()) {
  const list = $("#historyList");
  list.replaceChildren();
  if (!items.length) {
    const empty = document.createElement("div");
    empty.className = "empty-history";
    empty.innerHTML = "<span>◷</span><p>Hozircha suhbatlar yo‘q.</p><small>Tarjimalaringiz shu yerda saqlanadi.</small>";
    list.append(empty);
    return;
  }
  for (const item of items) {
    const article = document.createElement("article");
    article.className = "history-item";
    const content = document.createElement("div");
    const meta = document.createElement("div");
    meta.className = "history-meta";
    meta.textContent = `${languageByCode(item.sourceLanguage).name} → ${languageByCode(item.targetLanguage).name} · ${new Date(item.createdAt).toLocaleString()}`;
    const original = document.createElement("p");
    original.textContent = item.source;
    const translated = document.createElement("p");
    translated.textContent = item.translated;
    content.append(meta, original, translated);
    const remove = document.createElement("button");
    remove.className = "history-delete";
    remove.textContent = "✕";
    remove.setAttribute("aria-label", "Tarix yozuvini o‘chirish");
    remove.addEventListener("click", () => renderHistory(deleteConversation(item.id)));
    article.append(content, remove);
    list.append(article);
  }
}

function copyText(text) {
  if (!text.trim()) return toast("Nusxalash uchun matn yo‘q.");
  navigator.clipboard?.writeText(text).then(() => toast("Nusxalandi."))
    .catch(() => toast("Nusxalash uchun brauzer ruxsati kerak."));
}

const speech = new SpeechController({
  onResult: text => { sourceText.value = text; updateCount(); },
  onState: state => {
    listening = state;
    $("#micButton").classList.toggle("listening", state);
    $("#micLabel").textContent = state ? "Tinglanmoqda..." : "Gapirishni boshlash";
  },
  onError: message => toast(message)
});

function updateCount() { $("#sourceCount").textContent = `${sourceText.value.length} belgi`; }

populateLanguages();
renderHistory();

sourceSelect.addEventListener("change", updateLanguageLabels);
targetSelect.addEventListener("change", updateLanguageLabels);
$("#swapLanguages").addEventListener("click", () => {
  const oldSource = sourceSelect.value;
  sourceSelect.value = targetSelect.value;
  targetSelect.value = oldSource;
  updateLanguageLabels();
});
$("#translateButton").addEventListener("click", translate);
sourceText.addEventListener("input", updateCount);
$("#micButton").addEventListener("click", () => {
  if (listening) speech.stop();
  else speech.start(sourceSelect.value);
});
$("#speakResult").addEventListener("click", () => {
  const text = translatedText.textContent;
  if (!text || text === "Tarjima shu yerda paydo bo‘ladi...") return toast("Avval tarjima qiling.");
  speech.speak(text, targetSelect.value);
});
$("#copySource").addEventListener("click", () => copyText(sourceText.value));
$("#copyResult").addEventListener("click", () => copyText(translatedText.textContent));
$("#clearText").addEventListener("click", () => {
  sourceText.value = "";
  translatedText.textContent = "Tarjima shu yerda paydo bo‘ladi...";
  $("#translationStatus").textContent = "Tarjima kutilmoqda";
  updateCount();
});
$("#clearHistory").addEventListener("click", () => {
  clearHistory();
  renderHistory([]);
  toast("Tarix tozalandi.");
});
$("#themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("light");
  localStorage.setItem("liveTranslatorTheme", document.body.classList.contains("light") ? "light" : "dark");
});
if (localStorage.getItem("liveTranslatorTheme") === "light") document.body.classList.add("light");

document.querySelectorAll(".mode-button").forEach(button => {
  button.addEventListener("click", () => {
    currentMode = button.dataset.mode;
    document.querySelectorAll(".mode-button").forEach(item => item.classList.toggle("active", item === button));
    $("#translationGrid").classList.toggle("remote-mode", currentMode === "remote");
    toast(currentMode === "face" ? "Face to Face rejimi tanlandi." : "Remote rejimi tanlandi.");
  });
});