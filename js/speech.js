export class SpeechController {
  constructor({ onResult, onState, onError }) {
    this.onResult = onResult;
    this.onState = onState;
    this.onError = onError;
    this.recognition = null;
    this.supported = "SpeechRecognition" in window || "webkitSpeechRecognition" in window;
  }

  start(language) {
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) {
      this.onError?.("Bu brauzer nutqni aniqlashni qo‘llab-quvvatlamaydi. Chrome yoki Edge brauzerini sinab ko‘ring.");
      return;
    }
    this.stop();
    this.recognition = new Recognition();
    this.recognition.lang = language;
    this.recognition.interimResults = true;
    this.recognition.continuous = false;
    this.recognition.onstart = () => this.onState?.(true);
    this.recognition.onend = () => this.onState?.(false);
    this.recognition.onerror = event => {
      this.onState?.(false);
      this.onError?.(event.error === "not-allowed" ? "Mikrofon ruxsati berilmadi." : `Nutq aniqlash xatosi: ${event.error}`);
    };
    this.recognition.onresult = event => {
      const text = Array.from(event.results).map(result => result[0].transcript).join("");
      this.onResult?.(text);
    };
    try { this.recognition.start(); }
    catch (error) { this.onError?.("Mikrofonni ishga tushirib bo‘lmadi. Qayta urinib ko‘ring."); }
  }

  stop() {
    if (this.recognition) {
      try { this.recognition.stop(); } catch {}
      this.recognition = null;
    }
  }

  speak(text, language) {
    if (!("speechSynthesis" in window)) {
      this.onError?.("Bu brauzer ovoz chiqarishni qo‘llab-quvvatlamaydi.");
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language;
    window.speechSynthesis.speak(utterance);
  }
}