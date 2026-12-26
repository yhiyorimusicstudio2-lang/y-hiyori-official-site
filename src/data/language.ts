import type { Language } from "./translations";

const STORAGE_KEY = "language";
const isLanguage = (value: string | null): value is Language =>
  value === "ja" || value === "ko" || value === "en";

// 最初に表示する言語。
// 1. 前に JP / KR / EN ボタンで選んだ言語
// 2. 端末（ブラウザ）の言語設定: 日本語 → ja、韓国語 → ko、それ以外 → en
// 検索エンジンのロボットは英語設定で来るため、元の日本語ページを見せる。
export function detectLanguage(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLanguage(saved)) return saved;
  } catch {
    // 保存領域が使えない環境では端末の言語設定だけで決める
  }

  if (/bot|crawl|spider/i.test(navigator.userAgent)) return "ja";

  const primary = navigator.language.toLowerCase().split("-")[0];
  return primary === "ja" || primary === "ko" ? primary : "en";
}

export function saveLanguage(language: Language) {
  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // 保存できなくても、その場の切り替えは有効
  }
}
