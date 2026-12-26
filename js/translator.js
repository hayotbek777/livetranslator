// Offline demo dictionary only. This is not a full machine-translation engine.
const PHRASES = {
  "uz-UZ|en-US": {
    "salom": "Hello",
    "assalomu alaykum": "Peace be upon you",
    "rahmat": "Thank you",
    "qandaysiz?": "How are you?",
    "men yaxshiman": "I am fine",
    "xayr": "Goodbye",
    "iltimos": "Please",
    "ha": "Yes",
    "yo‘q": "No"
  },
  "en-US|uz-UZ": {
    "hello": "Salom",
    "thank you": "Rahmat",
    "how are you?": "Qandaysiz?",
    "i am fine": "Men yaxshiman",
    "goodbye": "Xayr",
    "please": "Iltimos",
    "yes": "Ha",
    "no": "Yo‘q"
  },
  "uz-UZ|ru-RU": {
    "salom": "Привет",
    "rahmat": "Спасибо",
    "qandaysiz?": "Как вы?",
    "xayr": "До свидания"
  },
  "ru-RU|uz-UZ": {
    "привет": "Salom",
    "спасибо": "Rahmat",
    "как вы?": "Qandaysiz?",
    "до свидания": "Xayr"
  }
};

export async function translateText(text, sourceLanguage, targetLanguage) {
  const input = text.trim();
  if (!input) return { ok: false, text: "", message: "Avval matn kiriting." };
  if (sourceLanguage === targetLanguage) {
    return { ok: true, text: input, message: "Manba va tarjima tillari bir xil." };
  }

  const dictionary = PHRASES[`${sourceLanguage}|${targetLanguage}`] ?? {};
  const translated = dictionary[input.toLocaleLowerCase()];
  if (translated) return { ok: true, text: translated, message: "Mahalliy demo lug‘at" };

  return {
    ok: false,
    text: "",
    message: "Bu ibora demo lug‘atda yo‘q. To‘liq tarjima uchun keyinchalik tarjima API ulanadi."
  };
}