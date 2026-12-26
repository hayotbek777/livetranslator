
async function translate() {
  const result = await translateText(
    sourceText.value,
    sourceSelect.value,
    targetSelect.value
  );

  translatedText.textContent = result.text || result.message;
  $("#translationStatus").textContent = result.message;

  if (result.ok && sourceText.value.trim()) {
    renderHistory(saveConversation({
      source: sourceText.value.trim(),
      translated: result.text,
      sourceLanguage: sourceSelect.value,
      targetLanguage: targetSelect.value
    }));

    // Tarjimani avtomatik ovoz chiqarib o‘qish
    speech.speak(result.text, targetSelect.value);
  }
}
