export const LANGUAGES = [
  { code: "uz-UZ", name: "O‘zbekcha", flag: "🇺🇿" },
  { code: "en-US", name: "English", flag: "🇬🇧" },
  { code: "ru-RU", name: "Русский", flag: "🇷🇺" },
  { code: "tr-TR", name: "Türkçe", flag: "🇹🇷" },
  { code: "ar-SA", name: "العربية", flag: "🇸🇦" },
  { code: "de-DE", name: "Deutsch", flag: "🇩🇪" },
  { code: "fr-FR", name: "Français", flag: "🇫🇷" },
  { code: "es-ES", name: "Español", flag: "🇪🇸" },
  { code: "zh-CN", name: "中文", flag: "🇨🇳" },
  { code: "ko-KR", name: "한국어", flag: "🇰🇷" },
  { code: "ja-JP", name: "日本語", flag: "🇯🇵" },
  { code: "it-IT", name: "Italiano", flag: "🇮🇹" },
  { code: "pt-PT", name: "Português", flag: "🇵🇹" },
  { code: "hi-IN", name: "हिन्दी", flag: "🇮🇳" }
];

export function languageByCode(code) {
  return LANGUAGES.find(language => language.code === code) ?? LANGUAGES[0];
}