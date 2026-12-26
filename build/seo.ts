import type { Plugin } from "vite";
import { calculateAge } from "../src/data/profile.ts";
import { releases, type Release } from "../src/data/releases.ts";

/*
 * SNSのシェア画像には「https://〜」から始まる完全なURLが必要です。
 * 公開URLは SITE_URL → Vercel → Netlify の順に環境変数から取得します。
 */
function getSiteUrl() {
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const url = process.env.SITE_URL || (vercel && `https://${vercel}`) || process.env.URL || "";
  return url.replace(/\/+$/, "");
}

const escapeHtml = (text: string) =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

// SNSは「#」以降を読まないため、曲ごとに専用HTMLを出力し、
// 開いた人は配信ページ（/#release/slug）へ移動させる。
function renderSharePage(release: Release, siteUrl: string) {
  const title = escapeHtml(`${release.title} — ${release.artist}`);
  const description = escapeHtml(`${release.artist}「${release.title}」配信リンク`);
  const target = `/#release/${encodeURIComponent(release.slug)}`;

  return `<!doctype html>
<html lang="ja">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <meta property="og:type" content="music.song" />
    <meta property="og:site_name" content="y-Hiyori" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${siteUrl}/release/${encodeURIComponent(release.slug)}/" />
    <meta property="og:image" content="${siteUrl}${encodeURI(release.cover)}" />
    <meta name="twitter:card" content="summary" />
    <script>location.replace(${JSON.stringify(target)});</script>
  </head>
  <body>
    <a href="${target}">${title}</a>
  </body>
</html>
`;
}

export function seo(): Plugin {
  const siteUrl = getSiteUrl();

  return {
    name: "site-seo",
    transformIndexHtml: (html) =>
      html
        .replaceAll("%AGE%", String(calculateAge()))
        .replaceAll("%SITE_URL%", siteUrl),
    generateBundle() {
      if (!siteUrl) {
        this.warn("公開URLが不明なため、SNSのシェア画像が表示されません。SITE_URL を設定してください。");
      }
      for (const release of releases) {
        this.emitFile({
          type: "asset",
          fileName: `release/${release.slug}/index.html`,
          source: renderSharePage(release, siteUrl),
        });
      }
    },
  };
}
