/* SYNQED! landing — vanilla JS, no dependencies */

// Optional: paste a Formspree / Web3Forms (or any JSON-accepting) endpoint here.
// If empty, the form falls back to opening the visitor's mail client (mailto:).
// Example: "https://formspree.io/f/xxxxxxxx"
const FORM_ENDPOINT = "";
const CONTACT_EMAIL = "corrlungs@gmail.com";
const THANKS = "Thank you! We will process your request within 24 hours.";

const PROJECTS =
[
 {
  "title": "Sephora 🔒 Pending publication",
  "desc": "Burj takeover by Sephora",
  "video": null,
  "poster": "assets/p00.jpg"
 },
 {
  "title": "Balmain 1945 Collection",
  "desc": "Client: Balmain\nMusic | Sound Design: SYNQED! (ex. audial team)",
  "video": "https://vimeo.com/748845499",
  "poster": "assets/p01.jpg"
 },
 {
  "title": "POLOSA Fashion Brand",
  "desc": "Sound-Design For @polosa.brand by POGROOZHENIE studio\n\n\n\nProducer / Creative producer - Vasilisa Groova @gr00va\n\nDirector- Kira Pisotskaya @xoxlushkka\n\nCinematography- Daniil Volkov @7olko7\n\nProduction designer - Marina Rzhanova @mriina_r\n\nAssistant production designer - Ermak Sergei\n\nHelp assistant production designer - Kalyagin Sergey @yojaroja\n\nGaffer - Konstantin Ivanov @kost.iva\n\nSpark - Konstantin Staskov @k_staskov\n\nSpark - Andrey Tokarev @andreys.camera\n\n2nd AC - Vladislav Yanovskiy @redagainn\n\n1st AC - Daria Kunova @dkunova.dop\n\n\n\nPhotographer - Alexander Kazakov @alexanderkazakov_visuals\n\nStyle - Olga Shvetsova @nnnnnani_\n\nMakeup and hair artist - Taisiya Prilepskata @heh.mda.mua mua\n\nАssistant/administrator/photo backstage - Ivan Vetyutnev @yakiich\n\nAssistant producer - Victoria Balakova @_victoria__21_\n\nCast - Dasha Malysheva @malysheva_v_\n\nModel - Platon Nazarov @p1pk1n._\n\nVideo Backstage - @youngxsoul.prod\n\n\n\nEditor - Timofey Yasinskiy @r3deye7\n\nColorist - Nikita Bogdashkin @nbogdashkin1\n\nSound-Designer - Nikolay Nechaev @kolyakolis\n\nCleanup - Roman Gogilava @samotdix",
  "video": "https://vimeo.com/1025650135?share=copy",
  "poster": "assets/p02.jpg"
 },
 {
  "title": "Music for Jaquar Cloud",
  "desc": "Sound Design: Rasul Kaziev\nMusic by Rasul Kaziev & Artem Abramyan",
  "video": "https://youtu.be/qG9EGKVPaYQ",
  "poster": "assets/p03.jpg"
 },
 {
  "title": "FITKITCHEN",
  "desc": "Client: FITKITCHEN\nMusic & Sound design: SYNQED! (ex. audial team)",
  "video": "https://vimeo.com/748846040",
  "poster": "assets/p04.jpg"
 },
 {
  "title": "Samsung Galaxy S23",
  "desc": "Full Sound Redesign\nMusic & SFX by SYNQED! \n\nSound Design: Rasul Kaziev\n\nMusic by Rasul Kaziev & Artem Abramyan",
  "video": "https://vimeo.com/1025644269?share=copy",
  "poster": "assets/p05.jpg"
 },
 {
  "title": "Balmain Pre-Fall 2022: Rebel Yell",
  "desc": "Amp up the volume on rebellion and style. \n\nClient: Balmain\nMusic | Sound Design: SYNQED! (ex. audial team)",
  "video": "https://vimeo.com/748841737",
  "poster": "assets/p06.jpg"
 },
 {
  "title": "ECHO - Ai Sci-Fi Short Film",
  "desc": "Sound Design for AI Film\n\nThis is a story about a brilliant scientist who must make the most difficult choice of his life...\n\n\n\nThe film was made using advanced tools including: Midjourney, Runway Gen-3, Kling AI, DaVinci Resolve and After Effects. #aicreativity\n\n\n\nAI unlocks a new era of storytelling, breaking down the boundaries of creativity and erasing the limits once imposed by traditional filmmaking. #aifilm\n\n\n\nCrew:\n\n\n\nDIRECTOR — Magomed Kaziev\n\nSCRIPTWRITER — Radmir Abdulin\n\nPRODUCER — Alina Denissova\n\nCREATIVE PRODUCER — Egor Fedotov\n\nAI ARTIST — Magomed Kaziev\n\nAI SPECIALIST — Daniil Kuznetsov\n\nVFX ARTIST — Yevhen Kunpan\n\nEDITOR — Aleksei Shevchenko\n\nASSISTANT EDITOR — Varvara Annenkova\n\nCOMPOSER — Zaur Parsiaty\n\nSOUND DESIGNER — Rasul Kaziev\n\nCOLORIST — Dmitry Lelyukhin\n\nVOICE ACTOR — Jake Phillips\n\nVOICE ACTRESS — Janice Williams\n\nASSOCIATE PRODUCER — Sofiia Safonova\n\n\n\nLLC AIST\n\n\n\nCEO / Co-Founder — Andrey Tsytsenko\n\nCo-Founder / CBDO — Egor Fedotov\n\nCo-Founder — Denis Yartsev\n\nProduction Director — Alina Denissova",
  "video": "https://vimeo.com/1025648988?share=copy",
  "poster": "assets/p07.jpg"
 },
 {
  "title": "Xiaomi Uniblade",
  "desc": "A product launch video for the Xiaomi Uniblade trimmer. The sound design, crafted with layered textures and rhythmic pulses, amplifies the experience of precision and innovation. Each tone and wave synchronizes with the light's movements, creating an immersive, tactile feel that resonates with the viewer. \n\nClient: Xiaomi India\n\nStudio: @hymotion.co",
  "video": "https://vimeo.com/1025679260?share=copy",
  "poster": "assets/p08.jpg"
 },
 {
  "title": "Askhab",
  "desc": "\"Askhab\" depicts a fashion model in the Caucasus region struggling to reconcile his passion with social expectations of masculinity. Despite facing criticism and pressure to conform, he finds freedom in his hobbies. The video emphasizes the importance of individual expression and acceptance in the face of social norms.\nAdditionally, some of ai tools was used in the post-production.\n\ndir/dop: @magamedia\ndop/dir: @alfred_dop\nSound direction: @rasulrussell @synqed\neditor/ai effects: @magamedia\nstarring: @da_m_nn, @archieie_, @yangsheler, @_i.hams_\ncolor: @tz.colorist @andreyhv\nfonts: @denis_dekor\nphoto by: @rada__ph",
  "video": "https://vimeo.com/831437156",
  "poster": "assets/p09.jpg"
 },
 {
  "title": "Redmi Note 12 Pro Series",
  "desc": "Redmi Note 12 Pro Series | Product Video\n\n\nProduction @hymotion.co\nSound design SYNQED! (ex. audial team)",
  "video": "https://vimeo.com/788168879",
  "poster": "assets/p10.jpg"
 },
 {
  "title": "FASTRACK FS1 PRO",
  "desc": "Brand: Fastrack India\nAgency: @hymotion.co\nProducer: @thisishyatt\nArt Director: @mo_des_egor\nMotion Designer: @mo_des_egor @yanshatilo @stlwthme\nHoudini artist: @alish_rfp\nSound design: @Synqed @rasulrussell",
  "video": "https://vimeo.com/823357292",
  "poster": "assets/p11.jpg"
 },
 {
  "title": "Alec Monopoly NowOpen TV",
  "desc": "Client: Alec Monopoly\nMusic | Sound design: Synqed",
  "video": "https://vimeo.com/749647055",
  "poster": "assets/p12.jpg"
 },
 {
  "title": "LUART.IO",
  "desc": "Music | Sound Design: Synqed\nVisuals: Designed\nClient: luart.io",
  "video": "https://vimeo.com/654483750?embedded=true&source=vimeo_logo&owner=58628752",
  "poster": "assets/p13.jpg"
 },
 {
  "title": "Vibe of the streets",
  "desc": "directed and edited by @magamedia\ndop @denis_grigorian\nexecutive producer @catholicschoolforgirls\nsound by @synqed\nmixing & Mastering - @Lawashprod\ncc @color.form\nmotion designer @avrbv\nphotos edited by @softlyoriental\nstyling @spiderthug @adidasrussia",
  "video": "https://vimeo.com/734775269",
  "poster": "assets/p14.jpg"
 },
 {
  "title": "Mankeel Electric Scooter",
  "desc": "Client: Mankeel\nMusic | Sound design: Synqed",
  "video": "https://vimeo.com/748841763",
  "poster": "assets/p15.jpg"
 },
 {
  "title": "ANYWAY - Short film",
  "desc": "Client: CULT Production\nSound design: Synqed",
  "video": "https://vimeo.com/291447549?embedded=true&source=vimeo_logo&owner=14914933",
  "poster": "assets/p16.jpg"
 },
 {
  "title": "Little trees",
  "desc": "Agency: Setters\nSound design: Synqed",
  "video": "https://vimeo.com/749573167",
  "poster": "assets/p17.jpg"
 },
 {
  "title": "The Intelligent Investor NFT",
  "desc": "Visuals: Designed\nSound Design: Synqed\n\nSold for 3.00 ETH",
  "video": "https://vimeo.com/748798804",
  "poster": "assets/p18.jpg"
 },
 {
  "title": "STLuce: rebrand promo video",
  "desc": "A promo video presenting the new logo of STLuce lighting store. \n\nVisuals: Vimply\nSound design: Synqed",
  "video": "https://vimeo.com/686766843?embedded=true&source=vimeo_logo&owner=86623847",
  "poster": "assets/p19.jpg"
 },
 {
  "title": "WarmCube ™ Technology",
  "desc": "Client: WarmCube\nMusic | Sound Design: Synqed",
  "video": "https://vimeo.com/748840200",
  "poster": "assets/p20.jpg"
 },
 {
  "title": "Nexign",
  "desc": "B2B Image video for BSS provider.\n\nSound Design: Synqed\nVisuals: Vimply\nClient: Nexign",
  "video": "https://vimeo.com/691803567?embedded=true&source=vimeo_logo&owner=21433668",
  "poster": "assets/p21.jpg"
 },
 {
  "title": "Mon Cheri",
  "desc": "Sound design: SYNQED!",
  "video": "https://vimeo.com/748849609",
  "poster": "assets/p22.jpg"
 },
 {
  "title": "VIMPLY HNY 2022",
  "desc": "Our New Year's collaboration with excellent illustrators and a wonderful 3D sculptor.\nHappy 2022!\n\nSound Design: SYNQED!(ex. Audial)\nVisuals: Vimply",
  "video": "https://vimeo.com/664374721?embedded=true&source=vimeo_logo&owner=21433668",
  "poster": "assets/p23.jpg"
 },
 {
  "title": "INVITE Agency promo",
  "desc": "Visuals: INVITE\nMusic | Sound Design: Synqed",
  "video": "https://vimeo.com/748852167",
  "poster": "assets/p24.jpg"
 }
];

(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);

  // scale the 980px design column down on narrow desktop/tablet windows
  const fit = () => {
    const w = document.documentElement.clientWidth;
    document.documentElement.style.setProperty("--z", w > 700 && w < 980 ? (w / 980).toFixed(4) : "1");
  };
  fit(); window.addEventListener("resize", fit);

  document.getElementById("year").textContent = Math.max(new Date().getFullYear(), 2027);

  /* ---------- slider (seamless loop + slow auto-scroll) ---------- */
  const track = $("#track");
  const origCards = Array.from(track.children);
  const mk = () => origCards.map((c) => {
    const k = c.cloneNode(true);
    k.setAttribute("aria-hidden", "true"); k.tabIndex = -1;
    k.querySelectorAll("img").forEach((im) => { im.loading = "lazy"; });
    return k;
  });
  track.prepend(...mk());   // copy A | originals B | copy C
  track.append(...mk());
  let W = 0;
  const measure = () => { W = origCards[0].offsetLeft - track.children[0].offsetLeft; };
  measure();
  track.scrollLeft = W;
  let pos = W;

  const SPEED = 20; // px per second at 1440 (scaled with card size)
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let paused = false, resumeT = 0, last = 0, hover = false, dragging = false;
  const hold = (ms) => { paused = true; clearTimeout(resumeT); if (ms) resumeT = setTimeout(() => { if (!hover && !dragging) paused = false; }, ms); };
  let u = 1; // speed ramp 0..1 (eased with smoothstep); starts at full speed on page load
  const stop = (soft) => { hold(0); if (soft !== true) u = 0; }; // hover eases down, drag/touch/arrows stop at once
  const later = () => hold(2500);

  function wrap() {
    if (!W) return;
    let sl = track.scrollLeft;
    if (sl < W * 0.5) { track.scrollLeft = sl + W; pos += W; }
    else if (sl > W * 2.5) { track.scrollLeft = sl - W; pos -= W; }
  }
  track.addEventListener("scroll", () => {
    if (Math.abs(track.scrollLeft - pos) > 1.5) pos = track.scrollLeft; // user/arrow scroll
    wrap();
  }, { passive: true });

  const RAMP_UP = 1, RAMP_DOWN = 0.5; // seconds
  function tick(t) {
    const dt = Math.min(t - (last || t), 100) / 1000; last = t;
    if (!reduce && !lbOpen() && W) {
      u = paused ? Math.max(0, u - dt / RAMP_DOWN) : Math.min(1, u + dt / RAMP_UP);
      const k = u * u * (3 - 2 * u); // smoothstep
      if (k > 0) {
        pos += SPEED * (track.clientHeight / 670 || 1) * k * dt;
        track.scrollLeft = pos;
        wrap();
      }
    } else if (lbOpen()) u = 0; // reset only after lightbox; on load keep full speed
    requestAnimationFrame(tick);
  }
  const lbOpen = () => !document.getElementById("lb").hidden;
  if (!reduce) requestAnimationFrame(tick);
  window.addEventListener("resize", () => { const f = (track.scrollLeft - W) / (W || 1); measure(); track.scrollLeft = pos = W + f * W; });

  track.addEventListener("mouseenter", () => { hover = true; stop(true); });
  track.addEventListener("mouseleave", () => { hover = false; later(); });
  track.addEventListener("touchstart", stop, { passive: true });
  track.addEventListener("touchend", later, { passive: true });
  track.addEventListener("wheel", () => { stop(); later(); }, { passive: true });
  document.addEventListener("visibilitychange", () => { last = 0; });

  const step = () => Math.max(track.clientWidth * 0.8, 200);
  $(".arrow-l").addEventListener("click", () => { stop(); track.scrollBy({ left: -step(), behavior: "smooth" }); later(); });
  $(".arrow-r").addEventListener("click", () => { stop(); track.scrollBy({ left: step(), behavior: "smooth" }); later(); });

  // mouse drag-to-scroll (touch uses native scrolling)
  let down = false, sx = 0, sl = 0, moved = false;
  track.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse") return;
    down = true; moved = false; sx = e.clientX; sl = track.scrollLeft; dragging = true; stop();
  });
  window.addEventListener("pointermove", (e) => {
    if (!down) return;
    const dx = e.clientX - sx;
    if (Math.abs(dx) > 5) { moved = true; track.classList.add("dragging"); }
    if (moved) track.scrollLeft = sl - dx;
  });
  window.addEventListener("pointerup", () => {
    if (!down) return;
    down = false; dragging = false; track.classList.remove("dragging"); later();
  });
  track.addEventListener("click", (e) => {
    if (moved) { moved = false; return; }
    const card = e.target.closest(".card");
    if (card) openLb(+card.dataset.i);
  }, true);

  /* ---------- brand logos: reveal from blur once, when ~25% visible ---------- */
  (function () {
    const m = Array.from(document.querySelectorAll(".mlogos img"));
    const els = [$(".logos"), $(".logos2"), ...m];
    if (reduce || !("IntersectionObserver" in window)) return;
    els.forEach((el, i) => { el.style.setProperty("--rd", (i < 2 ? i * 0.15 : (i - 2) * 0.2) + "s"); el.classList.add("reveal-pre"); });
    const io = new IntersectionObserver((ents) => {
      if (!ents.some((e) => e.isIntersecting)) return;
      els.forEach((el) => el.classList.add("reveal-in"));
      io.disconnect();
    }, { threshold: 0.25 });
    io.observe(window.matchMedia("(max-width:700px)").matches ? m[0] : els[0]);
  })();

  /* ---------- hide the top menu from the Credits anchor onward ---------- */
  const nav = $(".nav"), credits = document.getElementById("credits");
  const navCheck = () => {
    const y = credits.getBoundingClientRect().top;
    const hide = y <= 40;
    nav.classList.toggle("nav-hidden", hide);
    nav.setAttribute("aria-hidden", hide ? "true" : "false");
  };
  window.addEventListener("scroll", navCheck, { passive: true });
  window.addEventListener("resize", navCheck);
  navCheck();

  /* ---------- lightbox ---------- */
  const lb = $("#lb"), media = $("#lbMedia"), ttl = $("#lbTitle"), desc = $("#lbDesc");
  let cur = -1, lastFocus = null;

  function embedUrl(url) {
    if (!url) return null;
    let m = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (m) return "https://player.vimeo.com/video/" + m[1] + "?autoplay=1";
    m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
    if (m) return "https://www.youtube-nocookie.com/embed/" + m[1] + "?autoplay=1&rel=0";
    return null;
  }

  function render(i) {
    const p = PROJECTS[i];
    cur = i;
    media.textContent = "";
    const src = embedUrl(p.video);
    if (src) {
      media.classList.remove("is-image");
      const f = document.createElement("iframe");
      f.src = src;
      f.allow = "autoplay; fullscreen; picture-in-picture";
      f.allowFullscreen = true;
      f.title = p.title;
      media.appendChild(f);
    } else {
      media.classList.add("is-image");
      const im = document.createElement("img");
      im.src = p.poster; im.alt = p.title;
      media.appendChild(im);
    }
    ttl.textContent = p.title;
    desc.textContent = p.desc;
  }

  function openLb(i) {
    lastFocus = document.activeElement;
    render(i);
    lb.hidden = false;
    document.body.classList.add("lb-open");
    $(".lb-close").focus();
  }
  function closeLb() {
    lb.hidden = true;
    media.textContent = ""; // stops playback
    document.body.classList.remove("lb-open");
    if (lastFocus) lastFocus.focus();
  }
  const go = (d) => render((cur + d + PROJECTS.length) % PROJECTS.length);

  $(".lb-close").addEventListener("click", closeLb);
  $(".lb-prev").addEventListener("click", () => go(-1));
  $(".lb-next").addEventListener("click", () => go(1));
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    else if (e.key === "ArrowLeft") go(-1);
    else if (e.key === "ArrowRight") go(1);
  });
  // swipe in lightbox
  let tx = null;
  lb.addEventListener("touchstart", (e) => { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (tx === null) return;
    const dx = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(dx) > 70) go(dx < 0 ? 1 : -1);
  });

  /* ---------- form ---------- */
  const form = $("#form"), msg = $("#formMsg");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = form.email;
    email.classList.remove("bad");
    if (!email.value.trim() || !email.checkValidity()) {
      email.classList.add("bad"); email.focus();
      msg.textContent = "Please enter a valid email address.";
      return;
    }
    const data = { name: form.name.value.trim(), email: email.value.trim(), message: form.message.value.trim(), budget: form.budget.value.trim() };
    if (FORM_ENDPOINT) {
      const btn = form.querySelector(".send");
      btn.disabled = true; msg.textContent = "";
      try {
        const r = await fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data),
        });
        if (!r.ok) throw new Error(r.status);
        msg.textContent = THANKS; form.reset();
      } catch (err) {
        msg.textContent = "Something went wrong. Please write to " + CONTACT_EMAIL;
      }
      btn.disabled = false;
    } else {
      const body = "Name: " + data.name + "\nEmail: " + data.email + "\nBudget: " + data.budget + "\n\n" + data.message;
      location.href = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent("SYNQED! website request") + "&body=" + encodeURIComponent(body);
      msg.textContent = THANKS;
    }
  });
})();
