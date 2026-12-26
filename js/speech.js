
export class SpeechController {
  constructor({ onResult, onState, onError, onFinalResult }) {
    this.onResult = onResult;
    this.onState = onState;
    this.onError = onError;
    this.onFinalResult = onFinalResult;
    this.recognition = null;

    this.supported =
      "SpeechRecognition" in window ||
      "webkitSpeechRecognition" in window;
  }

  start(language) {
    const Recognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!Recognition) {
      this.onError?.("Chrome yoki Edge brauzeridan foydalaning.");
      return;
    }

    this.stop();

    this.recognition = new Recognition();
    this.recognition.lang = language;
    this.recognition.interimResults = true;
    this.recognition.continuous = false;

    this.recognition.onstart = () => {
      this.onState?.(true);
    };

    this.recognition.onend = () => {
      this.onState?.(false);
    };

    this.recognition.onerror = event => {
      this.onState?.(false);

      if (event.error === "not-allowed") {
        this.onError?.("Mikrofon ruxsati berilmadi.");
      } else {
        this.onError?.(`Nutq xatosi: ${event.error}`);
      }
    };

    this.recognition.onresult = event => {
      let text = "";
      let finalText = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;

        text += transcript;

        if (event.results[i].isFinal) {
          finalText += transcript;
        }
      }

      if (text) {
        this.onResult?.(text);
      }

      if (finalText.trim()) {
        this.onFinalResult?.(finalText.trim());
      }
    };

    try {
      this.recognition.start();
    } catch (error) {
      this.onError?.("Mikrofonni ishga tushirib bo‘lmadi.");
    }
  }

  stop() {
    if (this.recognition) {
      try {
        this.recognition.stop();
      } catch {}

      this.recognition = null;
    }
  }

  speak(text, language) {
    if (!("speechSynthesis" in window)) {
      this.onError?.("Brauzeringiz ovoz chiqarishni qo‘llab-quvvatlamaydi.");
      return;
    }

    if (!text || !text.trim()) {
      this.onError?.("O‘qish uchun matn yo‘q.");
      return;
    }

    const synth = window.speechSynthesis;

    synth.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    utterance.lang = language;
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = 1;

    const voices = synth.getVoices();

    const voice = voices.find(v =>
      v.lang.toLowerCase() === language.toLowerCase()
    );

    if (voice) {
      utterance.voice = voice;
    }

    utterance.onerror = event => {
      console.error("Ovoz chiqarish xatosi:", event.error);
      this.onError?.("Ovoz chiqarishda xatolik yuz berdi.");
    };

    synth.speak(utterance);
  }

  stopSpeaking() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }
}
