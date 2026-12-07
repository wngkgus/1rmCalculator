// node tools/build-guides.js  → guide-*.html, guide.html, sitemap.xml, rss.xml 생성 + 메뉴 통일
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const articles = require("./articles.js");
const SITE = "https://1rmcalculator.kr";
const DATE = "2026-12-07";
const ADS = '<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8486261077444389" crossorigin="anonymous"></script>';
const NAV = '<header class="top"><nav class="nav" aria-label="주 메뉴"><a class="brand" href="/">1RM 계산기</a><a href="/#calculator">계산기</a><a href="/guide">운동 가이드</a><a href="/weight-training">기록 활용법</a><a href="/about">사이트 소개</a><a href="/contact">문의</a></nav></header>';
const FOOTER = '<footer class="footer"><div class="footerin"><b>1RM 계산기</b><p class="small">계산 결과와 가이드는 참고용 정보이며 의료 조언이나 개인 운동 처방이 아닙니다.</p><p class="small"><a href="/guide">운동 가이드</a> · <a href="/about">사이트 소개</a> · <a href="/privacy">개인정보처리방침</a> · <a href="/terms">이용 안내</a> · <a href="/contact">문의</a></p></div></footer>';
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

function page({ title, desc, url, body, ld }) {
  return `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${SITE}${url}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${SITE}${url}"><meta property="og:type" content="article">${ADS}<link rel="icon" href="favicon.ico"><link rel="stylesheet" href="style.css">${ld ? `<script type="application/ld+json">${JSON.stringify(ld)}</script>` : ""}</head><body>${NAV}<main class="wrap">${body}</main>${FOOTER}</body></html>\n`;
}

articles.forEach((a, i) => {
  const url = "/" + a.slug;
  const others = articles.filter(o => o !== a);
  const related = [others[i % others.length], others[(i + 3) % others.length], others[(i + 6) % others.length]];
  const body = `<article class="card content section guide-article"><p class="crumb"><a href="/">홈</a> › <a href="/guide">운동 가이드</a></p><h1>${a.title}</h1><p class="meta">작성·검토 2026년 12월 7일 · 1RM 계산기 운영자</p>${a.body}
<div class="note"><b>안전 안내</b> 이 글은 일반적인 운동 정보이며 개인별 진단이나 처방을 대신하지 않습니다. 통증, 부상, 지병이 있다면 전문가와 상담하세요.</div>
<h2>함께 읽으면 좋은 글</h2><ul class="related">${related.map(r => `<li><a href="/${r.slug}">${r.title}</a></li>`).join("")}</ul>
<p><a class="btnlink" href="/#calculator">내 기록으로 1RM 계산하기 →</a></p></article>`;
  const ld = { "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.desc, datePublished: DATE, dateModified: DATE, inLanguage: "ko", mainEntityOfPage: SITE + url, author: { "@type": "Organization", name: "1RM 계산기" }, publisher: { "@type": "Organization", name: "1RM 계산기" } };
  fs.writeFileSync(path.join(root, a.slug + ".html"), page({ title: `${a.title} | 1RM 계산기`, desc: a.desc, url, body, ld }));
});

// 가이드 목록
const groups = [
  ["1RM 이해와 측정", ["guide-1rm-formulas", "guide-1rm-test", "guide-percentage-training", "guide-rpe-rir"]],
  ["종목별 자세와 기록", ["guide-bench-press", "guide-squat", "guide-deadlift", "guide-overhead-press"]],
  ["프로그램과 기록 관리", ["guide-beginner-routine", "guide-progressive-overload", "guide-plateau", "guide-warmup-sets", "guide-training-log"]],
];
const bySlug = Object.fromEntries(articles.map(a => [a.slug, a]));
bySlug["weight-training"] = { slug: "weight-training", title: "추정 1RM을 훈련 기록에 활용하는 법", desc: "추정 1RM을 훈련 기록에 활용하는 순서, 기록 조건과 해석 한계를 설명합니다." };
groups[2][1].push("weight-training");
const hubBody = `<section class="card content section"><h1>운동 가이드</h1><p>1RM 계산 결과를 실제 훈련에 연결할 수 있도록 공식의 원리, 직접 측정 방법, 종목별 자세, 프로그램 진행과 기록 관리 방법을 정리했습니다. 모든 글은 계산기와 함께 쓰기 좋게 예시 숫자와 표를 포함하며, 내용이 바뀌면 작성일을 갱신합니다.</p>
${groups.map(([h, slugs]) => `<h2>${h}</h2><div class="guide-list">${slugs.map(s => `<a class="guide-item" href="/${s}"><b>${bySlug[s].title}</b><span>${bySlug[s].desc}</span></a>`).join("")}</div>`).join("")}
<p><a class="btnlink" href="/#calculator">1RM 계산기 바로가기 →</a></p></section>`;
fs.writeFileSync(path.join(root, "guide.html"), page({ title: "운동 가이드 | 1RM 계산기", desc: "1RM 공식, 직접 측정, 퍼센트 훈련, RPE, 벤치프레스·스쿼트·데드리프트·오버헤드프레스 자세, 루틴과 정체기 극복까지 근력 운동 가이드 모음입니다.", url: "/guide", body: hubBody }));

// 기존 페이지 메뉴 통일
for (const f of ["index.html", "weight-training.html", "about.html", "privacy.html", "terms.html", "contact.html"]) {
  const p = path.join(root, f);
  let s = fs.readFileSync(p, "utf8");
  s = s.replace(/<header class="top">[\s\S]*?<\/header>/, NAV);
  if (f !== "index.html") s = s.replace(/<footer class="footer">[\s\S]*?<\/footer>/, FOOTER);
  if (f === "index.html" && !s.includes('id="guides"')) {
    const featured = ["guide-1rm-formulas", "guide-1rm-test", "guide-percentage-training", "guide-rpe-rir", "guide-bench-press", "guide-squat"];
    const block = `<section class="card content section" id="guides"><h2>운동 가이드</h2><p>계산 결과를 훈련에 활용하는 방법을 주제별로 정리했습니다.</p><div class="guide-list">${featured.map(s2 => `<a class="guide-item" href="/${s2}"><b>${bySlug[s2].title}</b><span>${bySlug[s2].desc}</span></a>`).join("")}</div><p><a class="btnlink" href="/guide">가이드 전체 보기 →</a></p></section>`;
    s = s.replace(/<\/main>/, block + "</main>");
  }
  fs.writeFileSync(p, s);
}

// sitemap
const urls = ["/", "/guide", ...articles.map(a => "/" + a.slug), "/weight-training", "/about", "/privacy", "/terms", "/contact"];
fs.writeFileSync(path.join(root, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${SITE}${u}</loc><lastmod>${DATE}</lastmod></url>`).join("\n")}\n</urlset>\n`);

// rss
const rd = new Date(DATE + "T09:00:00+09:00").toUTCString();
fs.writeFileSync(path.join(root, "rss.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>1RM 계산기 운동 가이드</title><link>${SITE}/</link><description>1RM 계산과 근력 운동 기록·자세·프로그램 가이드</description><language>ko-KR</language>\n${articles.map(a => `<item><title>${esc(a.title)}</title><link>${SITE}/${a.slug}</link><guid>${SITE}/${a.slug}</guid><description>${esc(a.desc)}</description><pubDate>${rd}</pubDate></item>`).join("\n")}\n</channel></rss>\n`);
console.log("built", articles.length, "articles");
