
const DICTIONARY = {
  "uz-UZ|en-US": {
    "salom": "Hello",
    "assalomu alaykum": "Peace be upon you",
    "rahmat": "Thank you",
    "xayr": "Goodbye",
    "ha": "Yes",
    "yo‘q": "No",
    "qandaysiz?": "How are you?",
    "men yaxshiman": "I am fine"
  },
  "en-US|uz-UZ": {
    "hello": "Salom",
    "hi": "Salom",
    "thank you": "Rahmat",
    "goodbye": "Xayr",
    "yes": "Ha",
    "no": "Yo‘q",
    "how are you?": "Qandaysiz?"
  },
  "uz-UZ|ru-RU": {
    "salom": "Привет",
    "rahmat": "Спасибо",
    "xayr": "До свидания"
  },
  "ru-RU|uz-UZ": {
    "привет": "Salom",
    "спасибо": "Rahmat",
    "до свидания": "Xayr"
  }
};

function decodeHtml(text) {
  const element = document.createElement("textarea");
  element.innerHTML = text;
  return element.value;
}

export async function translateText(text, sourceLanguage, targetLanguage) {
  const input = text.trim();

  if (!input) {
    return {
      ok: false,
      text: "",
      message: "Avval matn kiriting."
    };
  }

  if (sourceLanguage === targetLanguage) {
    return {
      ok: true,
      text: input,
      message: "Tillar bir xil."
    };
  }

  // Avval mahalliy lug‘atni tekshiramiz.
  const dictionary = DICTIONARY[
    `${sourceLanguage}|${targetLanguage}`
  ] || {};

  const localResult = dictionary[input.toLocaleLowerCase()];

  if (localResult) {
    return {
      ok: true,
      text: localResult,
      message: "Lug‘atdan tarjima qilindi."
    };
  }

  if (new TextEncoder().encode(input).length > 500) {
    return {
      ok: false,
      text: "",
      message: "Matn 500 baytdan oshmasligi kerak."
    };
  }

  try {
    const params = new URLSearchParams({
      q: input,
      langpair: `${sourceLanguage.split("-")[0]}|${targetLanguage.split("-")[0]}`
    });

    const response = await fetch(
      `https://api.mymemory.translated.net/get?${params}`
    );

    if (!response.ok) {
      throw new Error("API server xatosi");
    }

    const data = await response.json();

    if (data.quotaFinished) {
      throw new Error("Bepul tarjima limiti tugadi.");
    }

    if (data.responseStatus !== 200) {
      throw new Error("Tarjima xizmati javob bermadi.");
    }

    const result = decodeHtml(
      data.responseData?.translatedText || ""
    ).trim();

    if (
      !result ||
      /^c\/dictation$/i.test(result) ||
      /MYMEMORY WARNING/i.test(result)
    ) {
      throw new Error("Tarjima natijasi noto‘g‘ri.");
    }

    return {
      ok: true,
      text: result,
      message: "Internet orqali tarjima qilindi."
    };

  } catch (error) {
    console.error("Tarjima xatosi:", error);

    return {
      ok: false,
      text: "",
      message: error.message || "Tarjima amalga oshmadi."
    };
  }
}
