const STATIC_ROUTES = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/start-here', priority: '0.9', changefreq: 'weekly' },
  { path: '/find-help', priority: '1.0', changefreq: 'weekly' },
  { path: '/resources', priority: '0.9', changefreq: 'weekly' },
  { path: '/grounding', priority: '0.9', changefreq: 'monthly' },
  { path: '/mental-health-professionals', priority: '0.9', changefreq: 'daily' },
  { path: '/mental-health-professionals/submit', priority: '0.8', changefreq: 'monthly' },
  { path: '/learn', priority: '0.9', changefreq: 'weekly' },
  { path: '/learn/guides/the-cptsd-journey', priority: '0.95', changefreq: 'monthly' },
  { path: '/learn/guides/ptsd-vs-cptsd-icd11', priority: '0.9', changefreq: 'monthly' },
  { path: '/learn/guides/emotional-flashbacks-loop', priority: '0.9', changefreq: 'monthly' },
  { path: '/learn/guides/three-phases-of-trauma-recovery', priority: '0.9', changefreq: 'monthly' },
  { path: '/learn/guides/nervous-system-and-4f-responses', priority: '0.9', changefreq: 'monthly' },
  { path: '/live', priority: '0.8', changefreq: 'monthly' },
  { path: '/support', priority: '0.8', changefreq: 'monthly' },
  { path: '/stories', priority: '0.8', changefreq: 'daily' },
  { path: '/stories/submit', priority: '0.6', changefreq: 'monthly' },
  { path: '/blog', priority: '0.8', changefreq: 'daily' },
  { path: '/community', priority: '0.7', changefreq: 'monthly' },
  { path: '/featured', priority: '0.7', changefreq: 'weekly' },
  { path: '/about', priority: '0.7', changefreq: 'monthly' },
  { path: '/privacy', priority: '0.4', changefreq: 'yearly' },
  { path: '/terms', priority: '0.4', changefreq: 'yearly' },
];

const EMPTY_FEED = {
  generatedAt: '',
  articles: [],
  learnSections: [],
  stories: [],
  resources: [],
  featured: [],
  professionals: [],
};

function esc(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderMarkdown(md) {
  const safe = esc(String(md || '').replace(/\r\n/g, '\n'));
  const blocks = safe.split(/\n{2,}/);
  return blocks
    .map((block) => {
      const b = block.trim();
      if (!b) return '';
      if (b.startsWith('### ')) return `<h3 class="text-xl font-bold text-[#231f28] mt-6 mb-2">${inlineMd(b.slice(4))}</h3>`;
      if (b.startsWith('## ')) return `<h2 class="text-2xl font-bold text-[#231f28] mt-8 mb-3">${inlineMd(b.slice(3))}</h2>`;
      if (b.startsWith('# ')) return `<h2 class="text-2xl font-bold text-[#231f28] mt-8 mb-3">${inlineMd(b.slice(2))}</h2>`;
      const lines = b.split('\n');
      if (lines.every((l) => /^[\*\-]\s+/.test(l.trim()))) {
        const items = lines.map((l) => `<li class="leading-relaxed">${inlineMd(l.trim().replace(/^[\*\-]\s+/, ''))}</li>`).join('');
        return `<ul class="list-disc pl-6 space-y-2 my-4 text-[#231f28]">${items}</ul>`;
      }
      if (lines.every((l) => /^&gt;\s?/.test(l.trim()))) {
        const q = lines.map((l) => inlineMd(l.trim().replace(/^&gt;\s?/, ''))).join('<br/>');
        return `<blockquote class="bg-[#f3efe9] border-l-4 border-[#56427d] p-4 rounded-xl my-4 text-[#231f28]">${q}</blockquote>`;
      }
      return `<p class="text-[#231f28] leading-relaxed my-4">${lines.map(inlineMd).join('<br/>')}</p>`;
    })
    .join('\n');
}

function inlineMd(s) {
  return s
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-[#56427d] underline">$1</a>');
}

function renderShell({ title, description, canonicalPath, bodyHtml }) {
  const fullTitle = title.includes('CPTSD.in') ? title : `${title} | CPTSD.in`;
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(fullTitle)}</title>
  <meta name="description" content="${esc(description)}" />
  <link rel="canonical" href="https://cptsd.in${esc(canonicalPath)}" />
  <meta name="theme-color" content="#56427d" />
  <link rel="icon" type="image/svg+xml" href="/logo-final.svg" />
  <style>
    body{margin:0;font-family:'Plus Jakarta Sans',system-ui,-apple-system,sans-serif;background:#faf8f5;color:#231f28;line-height:1.65;}
    h1,h2,h3{font-family:'Noto Serif',Georgia,serif;letter-spacing:-0.02em;line-height:1.25;}
    a{color:#56427d;text-decoration:none;}
    a:hover{text-decoration:underline;}
    .wrap{max-width:52rem;margin:0 auto;padding:2.5rem 1.25rem;}
    .card{background:#fff;border-radius:1rem;padding:2rem;box-shadow:0 12px 32px rgba(45,36,56,0.06);}
    .btn{display:inline-flex;align-items:center;padding:0.65rem 1.25rem;border-radius:0.75rem;font-weight:600;font-size:0.875rem;text-decoration:none;}
    .btn-primary{background:linear-gradient(135deg,#56427d,#6e5896);color:#fff;}
    .btn-secondary{background:#f3efe9;color:#231f28;}
    .pill{display:inline-block;padding:0.25rem 0.7rem;border-radius:9999px;font-size:0.75rem;font-weight:600;background:#dfeee6;color:#1b5242;}
  </style>
</head>
<body>
  <div style="background:#eae3d8;text-align:center;padding:0.5rem 1rem;font-size:0.82rem;">
    <strong>In crisis or feeling unsafe right now?</strong> Call <strong>Tele-MANAS (14416)</strong> or see <a href="/find-help#helplines" style="font-weight:600;text-decoration:underline;">Indian helplines on Find Help</a>.
  </div>
  <header style="background:rgba(250,248,245,0.92);backdrop-filter:blur(12px);border-bottom:1px solid rgba(214,207,196,0.4);position:sticky;top:0;z-index:20;">
    <nav style="max-width:80rem;margin:0 auto;padding:0 1.25rem;height:4rem;display:flex;align-items:center;justify-content:space-between;gap:1rem;">
      <a href="/" style="display:flex;align-items:center;gap:0.5rem;font-family:'Noto Serif',serif;font-weight:600;font-size:1.2rem;color:#231f28;text-decoration:none;">
        <img src="/logo-final.svg" alt="CPTSD.in" width="32" height="32" />
        <span>CPTSD.in</span>
      </a>
      <div style="display:flex;align-items:center;gap:1.1rem;font-size:0.875rem;flex-wrap:wrap;">
        <a href="/learn" style="color:#554f5d;">Learn</a>
        <a href="/resources" style="color:#554f5d;">Resources</a>
        <a href="/grounding" style="color:#554f5d;">Grounding</a>
        <a href="/mental-health-professionals" style="color:#554f5d;">Therapists</a>
        <a href="/find-help" class="btn btn-primary" style="padding:0.45rem 0.9rem;">Find Help</a>
      </div>
    </nav>
  </header>
  <main class="wrap">${bodyHtml}</main>
  <footer style="background:#f3efe9;margin-top:3rem;padding:2rem 1.25rem;text-align:center;font-size:0.8rem;color:#554f5d;">
    CPTSD.in is an independent, non-commercial community public resource (not a clinic or legal entity). Contact <a href="mailto:hello@cptsd.in">hello@cptsd.in</a>.
  </footer>
</body>
</html>`;
}

async function fetchCmsFeed(env, ctx) {
  const cmsOrigin = (env.CMS_ORIGIN || 'https://cms.cptsd.in').replace(/\/+$/, '');
  const cacheKey = new Request(`${cmsOrigin}/api/public/content?v=1`, { method: 'GET' });
  const cache = caches.default;

  const cached = await cache.match(cacheKey);
  if (cached) {
    try {
      return await cached.json();
    } catch {
      // fall through
    }
  }

  try {
    const res = await fetch(`${cmsOrigin}/api/public/content`, {
      headers: { Accept: 'application/json' },
    });
    if (res.ok) {
      const text = await res.text();
      const cacheRes = new Response(text, {
        status: 200,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Cache-Control': 'public, max-age=300',
        },
      });
      if (ctx && typeof ctx.waitUntil === 'function') {
        ctx.waitUntil(cache.put(cacheKey, cacheRes.clone()));
      }
      return JSON.parse(text);
    }
  } catch {
    // Graceful fallback if CMS is temporarily restarting
  }
  return EMPTY_FEED;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const { pathname } = url;
    const cmsOrigin = (env.CMS_ORIGIN || 'https://cms.cptsd.in').replace(/\/+$/, '');

    // 1. Cached Public CMS JSON endpoint
    if (pathname === '/api/cms/content' && request.method === 'GET') {
      const data = await fetchCmsFeed(env, ctx);
      return new Response(JSON.stringify(data), {
        status: 200,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Cache-Control': 'public, max-age=120, s-maxage=300',
        },
      });
    }

    // 2. Proxy form POSTs directly to cms.cptsd.in
    if (
      request.method === 'POST' &&
      (pathname === '/api/professionals/submit' || pathname === '/api/stories')
    ) {
      const target =
        pathname === '/api/professionals/submit'
          ? `${cmsOrigin}/api/public/professionals/submit`
          : `${cmsOrigin}/api/public/stories`;
      const body = await request.text();
      const clientIp = request.headers.get('cf-connecting-ip') || '';
      try {
        const upstream = await fetch(target, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Forwarded-For': clientIp,
          },
          body,
        });
        const respText = await upstream.text();
        return new Response(respText, {
          status: upstream.status,
          headers: { 'Content-Type': 'application/json; charset=utf-8' },
        });
      } catch {
        return new Response(
          JSON.stringify({ error: 'Unable to reach submission service right now. Please try again shortly.' }),
          { status: 503, headers: { 'Content-Type': 'application/json; charset=utf-8' } }
        );
      }
    }

    // 3. Dynamic Sitemap combining static Astro pages + live CMS slugs
    if (pathname === '/sitemap.xml') {
      const feed = await fetchCmsFeed(env, ctx);
      const today = new Date().toISOString().slice(0, 10);
      const entries = STATIC_ROUTES.map(
        (r) =>
          `<url><loc>https://cptsd.in${r.path}</loc><lastmod>${today}</lastmod><changefreq>${r.changefreq}</changefreq><priority>${r.priority}</priority></url>`
      );

      for (const a of feed.articles || []) {
        const prefix = a.isLearnResource ? '/learn/' : '/blog/';
        const mod = (a.updatedAt || a.publishedAt || today).slice(0, 10);
        entries.push(
          `<url><loc>https://cptsd.in${prefix}${encodeURIComponent(a.slug)}</loc><lastmod>${mod}</lastmod><changefreq>monthly</changefreq><priority>0.75</priority></url>`
        );
      }
      for (const st of feed.stories || []) {
        const mod = (st.updatedAt || st.createdAt || today).slice(0, 10);
        entries.push(
          `<url><loc>https://cptsd.in/stories/${encodeURIComponent(st.id)}</loc><lastmod>${mod}</lastmod><changefreq>monthly</changefreq><priority>0.65</priority></url>`
        );
      }
      for (const p of feed.professionals || []) {
        const mod = (p.updatedAt || today).slice(0, 10);
        entries.push(
          `<url><loc>https://cptsd.in/mental-health-professionals/${encodeURIComponent(p.slug)}</loc><lastmod>${mod}</lastmod><changefreq>weekly</changefreq><priority>0.8</priority></url>`
        );
      }

      const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>`;
      return new Response(xml, {
        status: 200,
        headers: {
          'Content-Type': 'application/xml; charset=utf-8',
          'Cache-Control': 'public, max-age=600, s-maxage=1800',
        },
      });
    }

    // 4. Try static Astro assets FIRST (instant ~30-60ms edge response!)
    const assetRes = await env.ASSETS.fetch(request);
    if (assetRes.status !== 404) {
      return assetRes;
    }

    // 5. Dynamic edge-rendered CMS detail pages
    const cleanPath = pathname.replace(/\/+$/, '');

    // /blog/:slug or /learn/:slug (excluding /learn/guides/* which came from ASSETS)
    const articleMatch = cleanPath.match(/^\/(blog|learn)\/([^/]+)$/);
    if (articleMatch) {
      const slug = decodeURIComponent(articleMatch[2]);
      const feed = await fetchCmsFeed(env, ctx);
      const article = (feed.articles || []).find((a) => a.slug === slug);
      if (article) {
        const bodyHtml = `
          <div style="margin-bottom:1.25rem;font-size:0.85rem;">
            <a href="${articleMatch[1] === 'learn' ? '/learn' : '/blog'}">← Back to ${articleMatch[1] === 'learn' ? 'Learn' : 'Blog'}</a>
          </div>
          <article class="card">
            <span class="pill">CPTSD.in Psychoeducation</span>
            <h1 style="font-size:2rem;margin:0.9rem 0 0.5rem;">${esc(article.title)}</h1>
            ${article.publishedAt ? `<p style="font-size:0.82rem;color:#554f5d;margin-top:0;">Published ${esc(new Date(article.publishedAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }))}</p>` : ''}
            <div style="margin-top:1.5rem;">${renderMarkdown(article.content)}</div>
            <div style="margin-top:2rem;padding:1.25rem;border-radius:0.85rem;background:#f3efe9;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1rem;">
              <p style="margin:0;font-size:0.9rem;">Need a calm reset or verified Indian support?</p>
              <div style="display:flex;gap:0.6rem;">
                <a href="/grounding" class="btn btn-primary">2-Min Grounding</a>
                <a href="/find-help" class="btn btn-secondary">Find Help</a>
              </div>
            </div>
          </article>`;
        return new Response(
          renderShell({
            title: article.seoTitle || article.title,
            description: article.seoDescription || article.excerpt || article.title,
            canonicalPath: cleanPath,
            bodyHtml,
          }),
          { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=120, s-maxage=300' } }
        );
      }
    }

    // /stories/:id
    const storyMatch = cleanPath.match(/^\/stories\/([^/]+)$/);
    if (storyMatch && storyMatch[1] !== 'submit') {
      const id = decodeURIComponent(storyMatch[1]);
      const feed = await fetchCmsFeed(env, ctx);
      const story = (feed.stories || []).find((s) => s.id === id);
      if (story) {
        const bodyHtml = `
          <div style="margin-bottom:1.25rem;font-size:0.85rem;"><a href="/stories">← Back to Community Stories</a></div>
          <article class="card">
            <span class="pill">Anonymous Community Story</span>
            <h1 style="font-size:2rem;margin:0.9rem 0 0.4rem;">${esc(story.title || 'Community Story')}</h1>
            <p style="font-size:0.85rem;color:#554f5d;margin-top:0;">Shared by ${esc(story.pseudonym)}</p>
            <div style="margin-top:1.5rem;">${renderMarkdown(story.body)}</div>
          </article>`;
        return new Response(
          renderShell({
            title: story.title || 'Community Story',
            description: String(story.body || '').slice(0, 155),
            canonicalPath: cleanPath,
            bodyHtml,
          }),
          { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=120, s-maxage=300' } }
        );
      }
    }

    // /mental-health-professionals/:slug
    const proMatch = cleanPath.match(/^\/mental-health-professionals\/([^/]+)$/);
    if (proMatch && proMatch[1] !== 'submit') {
      const slug = decodeURIComponent(proMatch[1]);
      const feed = await fetchCmsFeed(env, ctx);
      const p = (feed.professionals || []).find((x) => x.slug === slug || x._id === slug);
      if (p) {
        const loc = [p.location?.city, p.location?.state, p.location?.country].filter(Boolean).join(', ') || 'Online / India';
        const fee = p.sessionFee?.amount !== undefined
          ? (p.sessionFee.amount === 0 ? 'Pro bono / Free' : `₹${p.sessionFee.amount} per session`)
          : (p.sessionFee?.notes || 'Contact practitioner for fees');
        const contactLinks = [
          p.contact?.website ? `<a href="${esc(p.contact.website)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Visit Website / Book ↗</a>` : '',
          p.contact?.email ? `<a href="mailto:${esc(p.contact.email)}" class="btn btn-secondary">Email: ${esc(p.contact.email)}</a>` : '',
          p.contact?.phone ? `<a href="tel:${esc(p.contact.phone)}" class="btn btn-secondary">Call: ${esc(p.contact.phone)}</a>` : '',
        ].filter(Boolean).join(' ');

        const bodyHtml = `
          <div style="margin-bottom:1.25rem;font-size:0.85rem;"><a href="/mental-health-professionals">← Back to Directory</a></div>
          <article class="card">
            <span class="pill">${p.verified ? 'Verified Credentials' : 'Self-Reported Opt-In Listing'}</span>
            <h1 style="font-size:2rem;margin:0.9rem 0 0.35rem;">${esc(p.name)}</h1>
            ${p.qualification?.degree ? `<p style="color:#56427d;font-weight:600;margin:0 0 0.5rem;">${esc(p.qualification.degree)}${p.qualification.licenseNumber ? ` · ${esc(p.qualification.licenseNumber)}` : ''}</p>` : ''}
            <p style="font-size:0.9rem;color:#554f5d;margin-top:0;">${esc(loc)} · Mode: ${esc(p.modeOfDelivery || 'ONLINE')} · ${esc(fee)}</p>
            <div style="margin:1.5rem 0;">${renderMarkdown(p.about || '')}</div>
            ${p.languages?.length ? `<p style="font-size:0.9rem;"><strong>Languages:</strong> ${esc(p.languages.join(', '))}</p>` : ''}
            ${p.specializations?.length ? `<p style="font-size:0.9rem;"><strong>Focus & Modalities:</strong> ${esc(p.specializations.map((s) => s.replace(/_/g, ' ')).join(', '))}</p>` : ''}
            <div style="margin-top:1.75rem;display:flex;flex-wrap:wrap;gap:0.75rem;">${contactLinks}</div>
            <p style="margin-top:1.75rem;font-size:0.78rem;color:#554f5d;background:#f3efe9;padding:0.9rem 1rem;border-radius:0.75rem;">
              <strong>Community disclaimer:</strong> CPTSD.in is an independent informational directory (not a clinic or referral agency). Please verify credentials and personal fit directly with the practitioner.
            </p>
          </article>`;
        return new Response(
          renderShell({
            title: `${p.name} - Trauma-Informed Directory`,
            description: String(p.about || p.name).slice(0, 155),
            canonicalPath: cleanPath,
            bodyHtml,
          }),
          { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=120, s-maxage=300' } }
        );
      }
    }

    // 6. Clean 404 fallback
    return new Response(
      renderShell({
        title: 'Page Not Found',
        description: 'This page could not be found on CPTSD.in.',
        canonicalPath: pathname,
        bodyHtml: `<div class="card" style="text-align:center;"><h1>Page not found</h1><p>The page you are looking for may have moved. Try starting from our homepage, visual guides, or Indian helplines.</p><div style="display:flex;justify-content:center;gap:0.75rem;margin-top:1.5rem;flex-wrap:wrap;"><a href="/" class="btn btn-primary">Go Home</a><a href="/find-help" class="btn btn-secondary">Find Help in India</a></div></div>`,
      }),
      { status: 404, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
    );
  },
};
