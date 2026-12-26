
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

  // MyMemory API 500 baytgacha matn qabul qiladi.
  if (new TextEncoder().encode(input).length > 500) {
    return {
      ok: false,
      text: "",
      message: "Matn juda uzun. Iltimos, 500 baytdan qisqaroq matn kiriting."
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
      throw new Error("Server bilan bog‘lanishda xatolik.");
    }

    const data = await response.json();

    if (data.quotaFinished) {
      return {
        ok: false,
        text: "",
        message: "Kunlik bepul tarjima limiti tugadi."
      };
    }

    if (
      data.responseStatus !== 200 ||
      !data.responseData?.translatedText
    ) {
      return {
        ok: false,
        text: "",
        message: data.responseDetails || "Tarjima amalga oshmadi."
      };
    }

    return {
      ok: true,
      text: data.responseData.translatedText,
      message: "Internet orqali tarjima qilindi."
    };

  } catch (error) {
    return {
      ok: false,
      text: "",
      message: "Internet bilan bog‘lanib bo‘lmadi. Qayta urinib ko‘ring."
    };
  }
}
