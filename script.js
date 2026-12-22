const B = document.body, R = B.dataset.root || "";
const SITE = { email: "jose@theshepherdsproject.org", logo: "assets/logos/tsp-logo.png", logoSquare: "assets/logos/tsp-logo-square.png",
  social: [["Facebook", ""], ["Instagram", ""], ["YouTube", ""]] };
const esc = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");
const paras = t => String(t).split(/\n\s*\n/).map(p => `<p>${esc(p.trim()).replace(/\n/g,"<br>")}</p>`).join("");
const src = f => /^(https?:|data:)/.test(f) ? f : R + "assets/images/" + f;
const img = (f, label, cls="") => f ? `<img class="${cls}" src="${esc(src(f))}" alt="${esc(label)}" loading="lazy">`
  : `<div class="ph ${cls}">Photo: ${esc(label)}</div>`;
const gallery = (list, label) => list && list.length ? `<div class="gallery">${list.map((f,i)=>img(f, `${label} ${i+1}`)).join("")}</div>` : "";
const video = v => !v ? "" : v.includes("youtu")
  ? `<iframe loading="lazy" title="Ministry video" allowfullscreen src="https://www.youtube-nocookie.com/embed/${esc(v.split(/v=|youtu\.be\/|embed\//).pop().split(/[?&]/)[0])}"></iframe>`
  : `<video controls preload="metadata" playsinline src="${R}assets/videos/${esc(v)}"></video>`;
const logo = f => `<img class="logo" src="${R+f}" alt="The Shepherd's Project" onerror="this.outerHTML='<span class=wordmark>The Shepherd\\'s Project</span>'">`;
const brand = `<p class="brand"><strong>GO. GIVE. PRAY.</strong><br>Serving Those Who Serve.</p>`;
const prayers = l => !l.length ? "" : `<aside class="prayer"><h3>Prayer requests</h3><ul>${l.map(p=>`<li>${esc(p)}</li>`).join("")}</ul></aside>`;
const section = (id, n, name, body) => `<section id="${id}" class="${id}"><div class="wrap"><p class="label">${n} · ${name}</p>${body}</div></section>`;
const footer = () => `<footer>${logo(SITE.logoSquare)}${brand}<p><a href="mailto:${SITE.email}">${SITE.email}</a></p>
<p>${SITE.social.map(([n,u])=>u?`<a href="${u}">${n}</a>`:`<span>${n} (coming soon)</span>`).join(" &nbsp; ")}</p>
<p><a href="${R}archive.html">Newsletter archive</a></p><small>© ${new Date().getFullYear()} The Shepherd's Project</small></footer>`;

function render(c, ed) {
  const h=c.hero, w=c.welcome, p=c.pastor, f=c.family, v=c.invitation;
  document.getElementById("app").innerHTML = `
<header class="hero" ${h.photo?`style="--photo:url('${esc(new URL(src(h.photo),location.href).href)}')"`:""}>
 <div class="wrap">${logo(SITE.logo)}<p>${esc(ed.label)}</p><h1>${h.headline.map(esc).join("<br>")}</h1><p class="intro">${esc(h.intro)}</p>
 <a class="btn" href="#welcome">Explore This Edition</a>${brand}${h.photo?"":'<p class="note">Hero photograph goes here</p>'}</div></header>
<nav aria-label="Sections">${[["welcome","Welcome"],["stories","Stories"],["horizon","Horizon"],["pastor","Pastor"],["family","Family"],["invitation","Invitation"]].map(([i,n])=>`<a href="#${i}">${n}</a>`).join("")}</nav>
${section("welcome","01","A Welcome From the Field", `<h2>A Welcome From the Field</h2>${w.photo?img(w.photo,"José in ministry"):img("","José or ministry image (optional)")}
 <article>${paras(w.text)}<blockquote><h3>The Heart of This Month</h3><p>“${esc(w.quote)}”</p></blockquote><p class="sign">${esc(w.signature)}</p></article>`)}
${section("stories","02","Small Stories, Big Impact", `<h2>Small Stories, Big Impact</h2><div class="stories-grid">${c.stories.map(s=>`<article class="card">${img(s.photo,s.title)}<h3>${esc(s.title)}</h3><p>${esc(s.teaser)}</p>
 <details><summary class="btn">Read Full Story</summary>${paras(s.text)}${gallery(s.gallery,s.title)}${video(s.video)}<button class="close">Close story</button></details></article>`).join("")}</div>`)}
${section("horizon","03","TSP on the Horizon", `<h2>TSP on the Horizon</h2><div class="three">${c.projects.map(x=>`<article class="card">${img(x.photo,x.title)}<p class="date">${esc(x.date)}</p><h3>${esc(x.title)}</h3>${paras(x.text)}</article>`).join("")}</div>`)}
${section("pastor","04","Pastor of the Month", `<div class="split">${img(p.photo,"Pastor of the Month")}<div><h2>${esc(p.name)}</h2><p class="date">${esc(p.church)}<br>${esc(p.location)}</p>${paras(p.bio)}<h3>Ministry testimony</h3>${paras(p.testimony)}${prayers(p.prayers)}</div></div>`)}
${section("family","05","Family Update", `<h2>Family Update</h2>${img(f.photo,"Our family")}<article>${paras(f.text)}<p class="sign">${esc(f.signature)}</p></article>${gallery(f.gallery,"Colombia photo")}${prayers(f.prayers)}`)}
${section("invitation","06","The Invitation", `<h2>Be Part of the Blessing</h2><div class="letter">${paras(v.intro)}</div><div class="ways">
 <div><h3>GO</h3><h4>${esc(v.goTitle)}</h4>${paras(v.go)}<a class="btn line" href="mailto:${SITE.email}?subject=Visiting%20Honduras">Ask about visiting</a></div>
 <div class="give"><h3>GIVE</h3><h4>${esc(v.giveTitle)}</h4>${paras(v.give)}<address>The Shepherd's Project<br>30 Choctaw Circle<br>Lonoke, AR 72086</address>
 <a class="btn" href="${esc(v.donationLink || `mailto:${SITE.email}?subject=Giving%20to%20TSP`)}">${v.donationLink?"Give online":"Ask about giving"}</a></div>
 <div><h3>PRAY</h3><h4>${esc(v.prayTitle)}</h4>${paras(v.pray)}<a class="btn line" href="mailto:${SITE.email}?subject=Praying%20with%20TSP">Tell us you're praying</a></div></div>
 <div class="letter">${paras(v.closing).replace(SITE.email,`<a href="mailto:${SITE.email}">${SITE.email}</a>`)}</div>`)}
${footer()}`;
  document.querySelectorAll(".close").forEach(b => b.onclick = () => { const d=b.closest("details"); d.open=false; d.closest(".card").scrollIntoView(); });
}

if (B.dataset.page === "archive") {
  document.getElementById("app").innerHTML = `<section><div class="wrap"><h1>Newsletter archive</h1><ul>${EDITIONS.map(e=>`<li><a href="newsletters/${e.id}/index.html">${esc(e.label)}: ${esc(e.title)}</a></li>`).join("")}</ul><p><a href="index.html">Latest edition</a></p></div></section>${footer()}`;
} else {
  const ed = EDITIONS.find(e => e.id === B.dataset.edition) || EDITIONS[0];
  if (window.CONTENT) render(CONTENT, ed);
  else { const s=document.createElement("script"); s.src=`${R}newsletters/${ed.id}/content.js`; s.onload=()=>render(CONTENT,ed); document.body.append(s); }
}
