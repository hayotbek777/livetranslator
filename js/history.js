const STORAGE_KEY = "liveTranslatorHistory";

export function getHistory() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); }
  catch { return []; }
}

export function saveConversation(item) {
  const history = getHistory();
  history.unshift({ ...item, id: crypto.randomUUID?.() ?? String(Date.now()), createdAt: new Date().toISOString() });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history.slice(0, 50)));
  return getHistory();
}

export function deleteConversation(id) {
  const history = getHistory().filter(item => item.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  return history;
}

export function clearHistory() {
  localStorage.removeItem(STORAGE_KEY);
}