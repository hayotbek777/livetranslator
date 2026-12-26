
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
      message: "Manba va tarjima tillari bir xil."
    };
  }

  if (new TextEncoder().encode(input).length > 500) {
    return {
      ok: false,
      text: "",
      message: "Matn juda uzun. 500 baytdan qisqaroq matn kiriting."
    };
  }

  try {
    const params = new URLSearchParams({
      q: input,
      langpair: `${sourceLanguage}|${targetLanguage}`,
      mt: "1"
    });

    const response = await fetch(
      `https://api.mymemory.translated.net/get?${params}`
    );

    if (!response.ok) {
      throw new Error("Server xatosi");
    }

    const data = await response.json();

    if (data.quotaFinished) {
      return {
        ok: false,
        text: "",
        message: "Bepul tarjima limiti tugadi."
      };
    }

    if (data.responseStatus !== 200) {
      return {
        ok: false,
        text: "",
        message: data.responseDetails || "Tarjima amalga oshmadi."
      };
    }

    const translated = decodeHtml(
      data.responseData?.translatedText || ""
    ).trim();

    if (!translated) {
      return {
        ok: false,
        text: "",
        message: "Tarjima natijasi bo‘sh."
      };
    }

    // API ba'zan noto‘g‘ri yoki texnik javob qaytarishi mumkin.
    if (/^c\/dictation$/i.test(translated)) {
      return {
        ok: false,
        text: "",
        message: "Tarjima xizmatidan noto‘g‘ri javob keldi. Qayta urinib ko‘ring."
      };
    }

    return {
      ok: true,
      text: translated,
      message: "Internet orqali tarjima qilindi."
    };

  } catch (error) {
    console.error("Translation error:", error);

    return {
      ok: false,
      text: "",
      message: "Internet bilan bog‘lanib bo‘lmadi. Qayta urinib ko‘ring."
    };
  }
}
