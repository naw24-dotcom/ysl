const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const mainScreen = document.getElementById("mainScreen");
const whyScreen = document.getElementById("whyScreen");
const whyText = document.getElementById("whyText");
const whyHint = document.getElementById("whyHint");
const submitBtn = document.getElementById("submitBtn");
const letterScreen = document.getElementById("letterScreen");
const nextBtn = document.getElementById("nextBtn");
const envScreen = document.getElementById("envScreen");
const catScreen = document.getElementById("catScreen");

let timerRunning = false;
let timerId = null;
let mobileClickCount = 0;
let yesClicked = false; // Yes dabne ke baad cat screen nahi aani chahiye

function isMobile() {
  return window.innerWidth <= 768;
}

/* ---------- NO button logic (same as before) ---------- */
function handleInteraction(e) {
  if (yesClicked) return;
  if (isMobile()) {
    if (e.type === "mouseenter") return;
    e.preventDefault();
    mobileClickCount++;
    if (mobileClickCount >= 1) showCat();
    else {
      yesBtn.style.transform = `scale(${1 + mobileClickCount * 0.4})`;
      noBtn.style.transform = `scale(${1 - mobileClickCount * 0.2})`;
    }
  } else {
    moveButtonSmoothly();
  }
}

function moveButtonSmoothly() {
  if (!timerRunning) {
    timerRunning = true;
    timerId = setTimeout(showCat, 2000);
  }
  if (noBtn.style.position !== "fixed") {
    const rect = noBtn.getBoundingClientRect();
    noBtn.style.position = "fixed";
    noBtn.style.left = rect.left + "px";
    noBtn.style.top = rect.top + "px";
  }
  const currentLeft = parseFloat(noBtn.style.left) || 0;
  const currentTop = parseFloat(noBtn.style.top) || 0;
  const minJump = 100,
    maxJump = 250;
  const dirX = Math.random() < 0.5 ? -1 : 1;
  const dirY = Math.random() < 0.5 ? -1 : 1;
  let newX =
    currentLeft + (minJump + Math.random() * (maxJump - minJump)) * dirX;
  let newY =
    currentTop + (minJump + Math.random() * (maxJump - minJump)) * dirY;
  const btnWidth = noBtn.offsetWidth,
    btnHeight = noBtn.offsetHeight,
    pad = 20;
  if (newX < pad) newX = window.innerWidth - btnWidth - pad;
  if (newX + btnWidth > window.innerWidth - pad) newX = pad;
  if (newY < pad) newY = window.innerHeight - btnHeight - pad;
  if (newY + btnHeight > window.innerHeight - pad) newY = pad;
  noBtn.style.left = newX + "px";
  noBtn.style.top = newY + "px";
}

noBtn.addEventListener("mouseenter", handleInteraction);
noBtn.addEventListener("click", handleInteraction);
noBtn.addEventListener("touchstart", handleInteraction);

/* ---------- YES -> WHY screen ---------- */
yesBtn.addEventListener("click", () => {
  yesClicked = true;
  if (timerId) clearTimeout(timerId);
  mainScreen.style.display = "none";
  whyScreen.classList.add("show");
  whyText.focus();
});

/* ---------- SUBMIT -> GOOGLE SHEET -> LETTER ---------- */
// Apni Google Apps Script ka .../exec wala URL yahan paste karo
const SHEET_URL =
  "https://script.google.com/macros/s/AKfycbzZXzF5OqFaeb9-LjXMfkaLtjKmwTGvigXHS5lSFHmq5btobykn9kDxlOymowTP9Ae5PA/exec";
const MIN_WORDS = 20;

function countWords(t) {
  return t.trim().split(/\s+/).filter(Boolean).length;
}

whyText.addEventListener("input", () => {
  const n = countWords(whyText.value);
  whyHint.textContent = n < MIN_WORDS ? n + " / " + MIN_WORDS + " words" : "";
});

submitBtn.addEventListener("click", async () => {
  const text = whyText.value.trim();
  const words = countWords(text);

  if (words < MIN_WORDS) {
    whyHint.textContent =
      "Kam az kam " + MIN_WORDS + " words likho 🥺 (" + words + " likhe hain)";
    whyText.classList.remove("shake");
    void whyText.offsetWidth;
    whyText.classList.add("shake");
    return;
  }

  // URL abhi paste nahi kiya to saaf batao
  if (!/^https:\/\/script\.google\.com\//.test(SHEET_URL)) {
    whyHint.textContent =
      "script.js mein SHEET_URL abhi sahi paste nahi hua (https://script.google.com/.../exec hona chahiye)";
    console.error("SHEET_URL galat hai:", SHEET_URL);
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = "Yashal Behj Raha Hun ...";

  try {
    const ctrl = new AbortController();
    const to = setTimeout(() => ctrl.abort(), 10000);
    await fetch(SHEET_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ answer: text, words: words }),
      signal: ctrl.signal,
    });
    clearTimeout(to);
  } catch (err) {
    console.error("Sheet par bhejne mein error:", err);
    whyHint.textContent =
      "Bhej nahi paya (" +
      (err.name === "AbortError" ? "der lag gayi" : err.message) +
      "). Internet ya link check karo 🥺";
    submitBtn.disabled = false;
    submitBtn.textContent = "Submit to Daddy";
    return;
  }

  whyHint.textContent = "";
  whyScreen.classList.remove("show");
  letterScreen.classList.add("show");
  startHearts();
  setTimeout(
    () => document.getElementById("bigEnv").classList.add("open"),
    500,
  );
  setTimeout(() => document.getElementById("paper").classList.add("out"), 1500);
  setTimeout(
    () => document.getElementById("bigEnv").classList.add("gone"),
    2700,
  );
  revealLetter();
});

function revealLetter() {
  const lines = document.querySelectorAll("#paper p");
  const startDelay = 3100; // envelope khulne aur letter nikalne ke baad
  const gap = 2200; // har line ke beech
  lines.forEach((p, i) => {
    setTimeout(
      () => {
        p.classList.add("in");
        p.scrollIntoView({ behavior: "smooth", block: "center" });
      },
      startDelay + i * gap,
    );
  });
  setTimeout(
    () => {
      nextBtn.classList.add("show");
      nextBtn.scrollIntoView({ behavior: "smooth", block: "center" });
    },
    startDelay + lines.length * gap + 600,
  );
}

function startHearts() {
  const box = document.getElementById("hearts");
  setInterval(() => {
    const h = document.createElement("span");
    h.textContent = "❤";
    h.style.left = Math.random() * 100 + "%";
    h.style.fontSize = 14 + Math.random() * 20 + "px";
    h.style.animationDuration = 6 + Math.random() * 5 + "s";
    box.appendChild(h);
    setTimeout(() => h.remove(), 11500);
  }, 700);
}

/* ---------- NEXT -> ENVELOPES ---------- */
nextBtn.addEventListener("click", () => {
  letterScreen.classList.remove("show");
  envScreen.classList.add("show");
  buildEnvelopes();
});

/* ---------- CAT ---------- */
function showCat() {
  if (yesClicked) return;
  mainScreen.style.display = "none";
  catScreen.style.display = "flex";
  setTimeout(resetGame, 5000);
}

function resetGame() {
  catScreen.style.display = "none";
  mainScreen.style.display = "flex";
  timerRunning = false;
  mobileClickCount = 0;
  if (timerId) clearTimeout(timerId);
  noBtn.style.position = "relative";
  noBtn.style.left = "auto";
  noBtn.style.top = "auto";
  noBtn.style.transform = "scale(1)";
  yesBtn.style.transform = "scale(1)";
}

/* ==================== TWIN CLOCK (Anadyr + Hengyang) ==================== */
const TZ_ME = "Asia/Anadyr";
const TZ_HER = "Asia/Shanghai"; // Hengyang, Hunan China ke ek hi timezone mein hai

function zoneParts(tz, d) {
  const p = {};
  new Intl.DateTimeFormat("en-GB", {
    timeZone: tz,
    hour12: false,
    weekday: "short",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
  })
    .formatToParts(d)
    .forEach((x) => (p[x.type] = x.value));
  p.h = parseInt(p.hour, 10) % 24;
  p.m = parseInt(p.minute, 10);
  p.s = parseInt(p.second, 10);
  return p;
}
function partsToMs(p) {
  return Date.UTC(+p.year, +p.month - 1, +p.day, p.h, p.m, p.s);
}
function skyOf(h) {
  if (h < 5 || h >= 21) return "night";
  if (h < 8) return "dawn";
  if (h < 17) return "day";
  return "dusk";
}
const SKY_ICON = { night: "🌙", dawn: "🌅", day: "☀️", dusk: "🌇" };

// Message Yashal ke ghante (Hengyang) ke hisaab se
function clockMsg(h) {
  if (h < 5) return "Tum so rahi ho abhi 😴 meethe khwab, Yashal";
  if (h < 8) return "Subah ho gayi ☀️ aaj ka din bohat acha guzre";
  if (h < 12) return "Padhai ka waqt 📚 main yahin se cheer kar raha hun";
  if (h < 14) return "Khana khaya? 🍜 time par kha lena";
  if (h < 18) return "Din chal raha hai 🌤️ paani piyo, aaram bhi karo";
  if (h < 22) return "Shaam ho gayi 🌆 din kaisa raha mera?";
  return "Raat ho gayi 🌙 ab aaram karo, so jao";
}

function clockFaceSVG() {
  let ticks = "";
  for (let i = 0; i < 12; i++) {
    ticks +=
      '<line x1="50" y1="9" x2="50" y2="' + (i % 3 === 0 ? 17 : 14) +
      '" transform="rotate(' + i * 30 + ' 50 50)" class="tc-tick"/>';
  }
  return (
    '<svg viewBox="0 0 100 100" class="tc-face" aria-hidden="true">' +
    '<circle cx="50" cy="50" r="47" class="tc-rim"/>' +
    ticks +
    '<line class="tc-hand tc-h" x1="50" y1="52" x2="50" y2="29"/>' +
    '<line class="tc-hand tc-m" x1="50" y1="54" x2="50" y2="18"/>' +
    '<line class="tc-hand tc-s" x1="50" y1="57" x2="50" y2="13"/>' +
    '<circle cx="50" cy="50" r="3.2" class="tc-dot"/>' +
    "</svg>"
  );
}
function clockCardHTML(key, name, who) {
  return (
    '<div class="tc-card" data-who="' + key + '">' +
    '<span class="tc-orb"></span>' +
    '<div class="tc-who">' + who + "</div>" +
    '<div class="tc-name">' + name + "</div>" +
    clockFaceSVG() +
    '<div class="tc-time"></div>' +
    '<div class="tc-day"></div>' +
    "</div>"
  );
}

let twinClockTimer = null;
function startTwinClock() {
  const el = document.getElementById("twinClock");
  if (!el) return;
  el.innerHTML =
    '<div class="tc-row">' +
    clockCardHTML("me", "Anadyr 🇷🇺", "main yahan") +
    '<div class="tc-link"><i>❤</i></div>' +
    clockCardHTML("her", "Hengyang 🇨🇳", "tum wahan") +
    "</div>" +
    '<div class="tc-msg"></div>' +
    '<div class="tc-gap"></div>';
  updateTwinClock();
  if (!twinClockTimer) twinClockTimer = setInterval(updateTwinClock, 1000);
}

function paintCard(card, p) {
  const sky = skyOf(p.h);
  card.dataset.sky = sky;
  card.querySelector(".tc-orb").textContent = SKY_ICON[sky];
  card
    .querySelector(".tc-h")
    .setAttribute("transform", "rotate(" + ((p.h % 12) * 30 + p.m * 0.5) + " 50 50)");
  card
    .querySelector(".tc-m")
    .setAttribute("transform", "rotate(" + (p.m * 6 + p.s * 0.1) + " 50 50)");
  card
    .querySelector(".tc-s")
    .setAttribute("transform", "rotate(" + p.s * 6 + " 50 50)");
  const h12 = p.h % 12 || 12;
  card.querySelector(".tc-time").textContent =
    h12 + ":" + String(p.m).padStart(2, "0") + " " + (p.h < 12 ? "AM" : "PM");
  card.querySelector(".tc-day").textContent = p.weekday;
}

function updateTwinClock() {
  const el = document.getElementById("twinClock");
  if (!el) return;
  const now = new Date();
  const me = zoneParts(TZ_ME, now);
  const her = zoneParts(TZ_HER, now);
  paintCard(el.querySelector('[data-who="me"]'), me);
  paintCard(el.querySelector('[data-who="her"]'), her);
  el.querySelector(".tc-msg").textContent = clockMsg(her.h);
  const diff = Math.round((partsToMs(me) - partsToMs(her)) / 3600000);
  el.querySelector(".tc-gap").textContent =
    Math.abs(diff) + " ghante ka farq, par dil ek hi jagah 💗";
}

/* ==================== OPEN TRACKING (envelope kab khula) ==================== */
// Apna khud ka device track na ho: ek baar site kholo ...?me=1 ke saath.
try {
  if (new URLSearchParams(location.search).get("me") === "1") {
    localStorage.setItem("no_track", "1");
  }
} catch (e) {}

function trackOpen(title) {
  try {
    if (localStorage.getItem("no_track") === "1") return;
  } catch (e) {}
  if (!/^https:\/\/script\.google\.com\//.test(SHEET_URL)) return;
  fetch(SHEET_URL, {
    method: "POST",
    mode: "no-cors",
    keepalive: true,
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ type: "open", title: title }),
  }).catch(() => {});
}

/* ==================== ENVELOPES ==================== */
const ENVELOPES = [
  { seal: "📚", label: "Our Library", type: "library" },
  { seal: "✉️", label: "Write Me a Letter", type: "write" },
  { seal: "🎵", label: "Favourite Songs", type: "songs" },
  { seal: "💋", label: "Open When You Want a Kiss", type: "kiss" },
  {
    seal: "💭",
    label: "When You Miss Me",
    type: "msg",
    title: "When You Miss Me",
    text: `My love,If you're reading this, I guess you miss me right now. I wish I could be there to hold your hand, look into your eyes, and remind you how special you are to me.
Until I can be beside you, remember that distance doesn't change what you mean to me. No matter how far apart we are, you always have a special place in my heart.
So smile for me, okay? And whenever you miss me, read this again and imagine me whispering:
"I'm always a little closer to you than you think."
I love you. ❤️`,
  },
  {
    seal: "🌧️",
    label: "When Youre Feeling Down",
    type: "msg",
    title: "When Youre Feeling Down",
    text: "Pata hai aaj ka din acha nahi tha. Ye din bhi guzar jayega. Paani piyo, thora aaram karo. Main tumhare saath hoon.",
  },
  {
    seal: "😤",
    label: "When Youre Mad at Me",
    type: "msg",
    title: "When Youre Mad at Me",
    text: "Agar meri koi baat buri lagi ho to maaf kar dena. Naraz ho to bhi baat kar lena, main sunne ke liye hamesha hoon.",
  },
    {
    seal: "❤️",
    label: "My Beautiful Bandri ❤️",
    type: "msg",
    title: "My Beautiful Bandri ❤️",
    text: "My sweetest girl, You know, ever since you went to China, something feels missing in my life. Every day, I wish I could talk to you, hear your voice, and see your beautiful smile. I know you went there to study and build a beautiful future for yourself, and I genuinely want you to achieve everything you've ever dreamed of.Just remember that there's someone here who loves you more than words can explain and always prays for your happiness.I LOVE YOU SO MUCH! ❤️",
  },
  {
    seal: "🥺",
    label: "What If We Fight? 🥺",
    type: "msg",
    title: "What If We Fight? 🥺",
    text: "My love, I don't know how many arguments or misunderstandings we might have in the future, but there's one thing I always wish for: please never let a small problem become bigger than our love.If I make a mistake, tell me, and I'll try to understand. If you make a mistake, I'll try to understand you too. I don't expect us to be perfect, but I hope we never stop choosing each other.I don't want to lose you over something small. Please stay with me, my love. ❤️",
  },
  {
    seal: "🌸",
    label: "Your Dreams Are My Dreams 🌸",
    type: "msg",
    title: "Your Dreams Are My Dreams 🌸",
    text: "My princess,I know you're working hard in China for your studies and your future. I want you to achieve every single dream you've ever had. I want to see you successful, happy, and proud of yourself.Never feel alone, because my prayers are always with you. Whenever you feel tired, take some rest, and whenever you feel sad, remember that you can always talk to me.I hope one day you look back and feel proud of everything you've achieved. Keep shining, my princess! ❤️",
  },
  {
    seal: "🫶",
    label: "You Are My Peace 🫶",
    type: "msg",
    title: "You Are My Peace 🫶",
    text: "My sweetest girl,I believe everyone needs someone they can talk to when life gets difficult. Someone who makes them feel better without even trying. For me, that person is you.Sometimes just talking to you for a few minutes makes all my worries disappear. Your presence means more to me than you probably realize.I may not always be able to express my feelings perfectly, but please know that you hold a very special place in my heart.Thank you for being in my life. ❤️",
  },
  {
    seal: "🌷",
    label: "I Am Always Here For You 🌷",
    type: "msg",
    title: "I Am Always Here For You 🌷",
    text: "My love,If you ever have a bad day in China, feel stressed because of your studies, or feel sad for any reason, please don't think you're alone.I want you to share your happiness, your worries, and even your smallest problems with me. You don't always have to be strong. It's okay to feel sad sometimes, and it's okay to have difficult days.I want to be there for you not only when you're happy but also when life isn't going the way you planned.Always remember, you have me. ❤️",
  },
  {
    seal: "💖",
    label: "My Mommy,💖",
    type: "msg",
    title: "My Mommy,💖",
    text: "My mommy,I don't know if I'll ever be able to express everything I feel for you, but I want you to know that you've brought such a beautiful feeling into my life.I want to make countless memories with you, visit beautiful places together, laugh over silly things, and enjoy all the little moments of life by your side.I just hope you always stay with me and never think that you're just an ordinary girl in my life.You're my love, my happiness, and one of the most beautiful choices I've ever made.FOREVER YOURS, MY LOVE! ❤️♾️",
  },
    {
    seal: "💌",
    label: "A Little Request From Your Love ❤️",
    type: "msg",
    title: "A Little Request From Your Love ❤️",
    text: "My Dearest Love,I have a little request for you, my princess. 🥹❤️ Please start going to the gym and take some time to work on your fitness and health. I want you to become stronger, healthier, and more confident. I want you to take care of your body and feel good about yourself. I know you're already beautiful to me, and nothing about your appearance changes how much I love you. But I would really love to see you becoming the healthiest and fittest version of yourself. Please do it for yourself, for your health, and maybe a little bit for me too. 😂❤️ I want to see you healthy, happy, confident, and glowing. Don't take this as pressure, baby. It's just a little request from someone who loves you so much. And remember, I'll always love you, in every shape and every form. LOVE YOU, MY GYM GIRL! ❤️🏋️‍♀️",
  },
  {
    seal: "🖤",
    label: "A Letter About My Trust in You 🖤",
    type: "msg",
    title: "A Letter About My Trust in You 🖤",
    text: "Yashal,There's something I really want you to understand about me. I'm not someone who easily trusts people, and honestly, trusting anyone has never been easy for me. I don't know why, but I've always found it difficult to let someone get this close to my heart.But somehow, I managed to trust you, and that means a lot to me. It took me a lot of courage to open my heart to you and let you become such an important part of my life.I just want you to understand that if this trust ever breaks, I don't think I'll be able to build it again so easily. I might forgive things, but trusting someone like that again would be extremely difficult for me.So please, whatever happens between us, always try to protect what we have. If something is wrong, talk to me. If you're upset, tell me. If you have doubts, share them with me. I would rather hear a difficult truth from you than live with a beautiful lie.And there's one more thing I want to tell you. I haven't shared a lot about my life, my past, and the things I've been through. There are so many things about me that you still don't know. Not because I don't want you to know, but because I need time to open up completely.Someday, I want to sit with you and tell you everything about my life, every little detail, every story, and everything I've kept inside for so long.I want you to know the real me, not just the person you see every day.PLEASE BE PATIENT WITH ME, UNDERSTAND ME, AND NEVER MAKE ME REGRET TRUSTING YOU. 🖤.You're someone I genuinely don't want to lose. 🖤",
  },
  {
    seal: "💌",
    label: "Little Things I Love About You",
    type: "little",
  },
  { seal: "🎓", label: "So Proud of You, Yashal 🎓", type: "proud" },
];

let envBuilt = false;
function buildEnvelopes() {
  if (envBuilt) return;
  envBuilt = true;
  startTwinClock();
  const grid = document.getElementById("envGrid");
  ENVELOPES.forEach((e, i) => {
    const b = document.createElement("button");
    b.className = "env " + ["v1", "v2", "v3", "v4"][i % 4];
    b.style.animationDelay = i * 0.15 + "s";
    b.innerHTML =
      '<div class="env-body"><div class="env-back"></div><div class="env-paper"><svg class="hrt" viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.3C.8 8 3 4.5 6.6 4.5c2 0 3.6 1.1 5.4 3.2 1.8-2.1 3.4-3.2 5.4-3.2 3.6 0 5.8 3.5 4.2 7.2C19.5 16.4 12 21 12 21z"/></svg></div><div class="env-front"></div><div class="env-flap"></div><svg class="env-seal" viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.3C.8 8 3 4.5 6.6 4.5c2 0 3.6 1.1 5.4 3.2 1.8-2.1 3.4-3.2 5.4-3.2 3.6 0 5.8 3.5 4.2 7.2C19.5 16.4 12 21 12 21z"/></svg></div>' +
      '<div class="env-label">' +
      e.label +
      "</div>";
    b.addEventListener("click", () => {
      b.classList.add("open");
      trackOpen(e.label);
      setTimeout(() => {
        if (e.type === "library") openLibrary();
        else if (e.type === "kiss") openKiss();
        else if (e.type === "write") openWrite();
        else if (e.type === "songs") openSongs();
        else if (e.type === "proud") openProud();
        else if (e.type === "little") openLittle();
        else openMessage(e.title, e.text);
        setTimeout(() => b.classList.remove("open"), 400);
      }, 650);
    });
    grid.appendChild(b);
  });
  // floating hearts
  const box = document.getElementById("envHearts");
  setInterval(() => {
    const h = document.createElement("span");
    h.textContent = "❤";
    h.style.left = Math.random() * 100 + "%";
    h.style.fontSize = 14 + Math.random() * 20 + "px";
    h.style.animationDuration = 6 + Math.random() * 5 + "s";
    box.appendChild(h);
    setTimeout(() => h.remove(), 11500);
  }, 900);
}


/* ==================== LIBRARY (isi page ke andar) ==================== */
const libraryScreen = document.getElementById("libraryScreen");
const littleScreen = document.getElementById("littleScreen");
const LIB_WORDS = ["Zero","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten"];

function libProgress(id) {
  try {
    const s = JSON.parse(localStorage.getItem(BOOK_REGISTRY[id].key));
    return s && typeof s.ch === "number" ? s.ch + 1 : 0;
  } catch (e) {
    return 0;
  }
}

function buildLibrary() {
  const box = document.getElementById("libShelves");
  box.innerHTML = "";
  if (typeof LIBRARY === "undefined" || typeof BOOK_REGISTRY === "undefined") {
    box.textContent = "library-data.js file nahi mili.";
    return;
  }
  let d = 0;
  LIBRARY.forEach((sr) => {
    const sec = document.createElement("section");
    sec.className = "lib-series";
    sec.innerHTML = '<h2></h2><div class="lib-shelf"></div>';
    sec.querySelector("h2").textContent = sr.series;
    const shelf = sec.querySelector(".lib-shelf");
    sr.books.forEach((b) => {
      const n = b.id && BOOK_REGISTRY[b.id] ? BOOK_REGISTRY[b.id].chapters().length : 0;
      const open = n > 0;
      const el = document.createElement(open ? "button" : "div");
      if (open) el.type = "button";
      el.className = "lib-book " + (open ? "open" : "soon");
      el.style.setProperty("--d", d++ * 0.08 + "s");
      el.innerHTML =
        '<div class="lib-cover ' + (open ? "lib-c-" + b.id : "lib-c-soon") + '">' +
        (open ? "" : '<span class="lib-ribbon">COMING SOON</span>') +
        '<span class="lib-ser"></span><h3></h3><span class="lib-fl">❦</span><span class="lib-no"></span></div><div class="lib-meta"></div>';
      el.querySelector(".lib-ser").textContent = sr.series.toUpperCase();
      el.querySelector("h3").textContent = b.title;
      el.querySelector(".lib-no").textContent = "BOOK " + String(LIB_WORDS[b.no] || b.no).toUpperCase();
      const meta = el.querySelector(".lib-meta");
      if (open) {
        const p = libProgress(b.id);
        meta.innerHTML = n + (n === 1 ? " chapter" : " chapters") + "<br>";
        const chip = document.createElement("span");
        chip.className = "lib-chip";
        chip.textContent = p ? "Continue · Ch " + p : "Start reading";
        meta.appendChild(chip);
        el.addEventListener("click", () => openReader(b.id)); // purana wala reader, isi page mein
      } else meta.textContent = "Coming soon";
      shelf.appendChild(el);
    });
    box.appendChild(sec);
  });
}

function openLibrary() {
  buildLibrary();
  libraryScreen.scrollTop = 0;
  libraryScreen.classList.add("show");
}
document.getElementById("libraryBack").addEventListener("click", () => {
  libraryScreen.classList.remove("show");
});


/* ==================== WRITE A LETTER -> GOOGLE SHEET ==================== */
// SHEET_URL upar wala hi use hota hai. Letter "type: letter" ke saath jata hai.
const writeScreen = document.getElementById("writeScreen");
const writeText = document.getElementById("writeText");
const writeHint = document.getElementById("writeHint");
const writeSend = document.getElementById("writeSend");
const WRITE_DRAFT_KEY = "janu_letter_draft_v1";
const WRITE_MIN_WORDS = 3;

function openWrite() {
  try {
    writeText.value = localStorage.getItem(WRITE_DRAFT_KEY) || "";
  } catch (e) {}
  writeScreen.classList.remove("sent");
  writeHint.textContent = "";
  writeScreen.scrollTop = 0;
  writeScreen.classList.add("show");
}
writeText.addEventListener("input", () => {
  try {
    localStorage.setItem(WRITE_DRAFT_KEY, writeText.value); // draft save, kho na jaye
  } catch (e) {}
  writeHint.textContent = "";
});
document.getElementById("writeBack").addEventListener("click", () => {
  writeScreen.classList.remove("show");
});
document.getElementById("writeAgain").addEventListener("click", () => {
  writeText.value = "";
  writeScreen.classList.remove("sent");
});

writeSend.addEventListener("click", async () => {
  const text = writeText.value.trim();
  const words = countWords(text);
  if (words < WRITE_MIN_WORDS) {
    writeHint.textContent = "Pehle kuch likho to sahi 🥺";
    return;
  }
  if (!/^https:\/\/script\.google\.com\//.test(SHEET_URL)) {
    writeHint.textContent = "SHEET_URL sahi nahi hai (script.js check karo)";
    return;
  }
  writeSend.disabled = true;
  writeSend.textContent = "Sending...";
  try {
    const ctrl = new AbortController();
    const to = setTimeout(() => ctrl.abort(), 10000);
    await fetch(SHEET_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ type: "letter", answer: text, words: words }),
      signal: ctrl.signal,
    });
    clearTimeout(to);
  } catch (err) {
    console.error("Letter bhejne mein error:", err);
    writeHint.textContent =
      "Bhej nahi paya (" +
      (err.name === "AbortError" ? "der lag gayi" : err.message) +
      "). Internet check karo, tumhara letter safe hai 🥺";
    writeSend.disabled = false;
    writeSend.textContent = "Send letter 💌";
    return;
  }
  try {
    localStorage.removeItem(WRITE_DRAFT_KEY);
  } catch (e) {}
  writeSend.disabled = false;
  writeSend.textContent = "Send letter 💌";
  writeScreen.classList.add("sent");
  writeScreen.scrollTop = 0;
});

/* ==================== LITTLE THINGS (iframe) ==================== */
function openLittle() {
  const f = document.getElementById("littleFrame");
  if (!f.getAttribute("src")) f.src = "little-things.html";
  littleScreen.classList.add("show");
}
window.addEventListener("message", (e) => {
  if (e.data === "closeLittle") littleScreen.classList.remove("show");
});

/* ==================== MESSAGE MODAL ==================== */
const msgModal = document.getElementById("msgModal");
function openMessage(title, text) {
  document.getElementById("msgTitle").textContent = title;
  document.getElementById("msgText").textContent = text;
  msgModal.classList.add("show");
}
document
  .getElementById("msgClose")
  .addEventListener("click", () => msgModal.classList.remove("show"));

/* ==================== READER ==================== */
const readerScreen = document.getElementById("readerScreen");
const readerBody = document.getElementById("readerBody");
const readerArticle = document.getElementById("readerArticle");
const chapterSelect = document.getElementById("chapterSelect");
const progressBar = document.getElementById("progressBar");
const prevChap = document.getElementById("prevChap");
const nextChap = document.getElementById("nextChap");
const endNote = document.getElementById("endNote");

const START_KEY = "janu_started_v1";
const PREF_KEY = "janu_reader_prefs_v1"; // theme + font size (sab kitabon ke liye ek)
const LAST_KEY = "janu_last_book_v1"; // aakhri kaun si kitab parhi
const END_NOTE_STORY = "The End 🖤"; // <- "Meri Kahani" ke end ka text yahan badlo

// Kitabein: nayi kitab add karni ho to yahan ek entry aur ek js file (jaise mir.js)
function getBooks() {
  const b = {};
  if (typeof CHAPTERS !== "undefined" && CHAPTERS.length) {
    b.story = {
      title: typeof NOVEL_TITLE !== "undefined" ? NOVEL_TITLE : "My Story",
      chapters: CHAPTERS,
      key: "janu_reader_v1",
      endNote: END_NOTE_STORY,
    };
  }
  if (typeof MIR_CHAPTERS !== "undefined" && MIR_CHAPTERS.length) {
    b.mir = {
      title: "MIR",
      chapters: MIR_CHAPTERS,
      key: "janu_reader_mir_v1",
      endNote: "End of Book One... 🖤 Thank you for reading.",
    };
  }
  return b;
}

let curBook = "story";
let rState = { ch: 0, scroll: 0, theme: "sepia", size: 20 };
function book() {
  return getBooks()[curBook];
}

function loadState() {
  rState = { ch: 0, scroll: 0, theme: "sepia", size: 20 };
  try {
    const s = JSON.parse(localStorage.getItem(book().key));
    if (s && typeof s === "object") Object.assign(rState, s);
  } catch (e) {}
  try {
    const p = JSON.parse(localStorage.getItem(PREF_KEY));
    if (p) {
      rState.theme = p.theme || rState.theme;
      rState.size = p.size || rState.size;
    }
  } catch (e) {}
  if (rState.ch >= book().chapters.length || rState.ch < 0) rState.ch = 0;
}
function saveState() {
  try {
    localStorage.setItem(
      book().key,
      JSON.stringify({ ch: rState.ch, scroll: rState.scroll }),
    );
    localStorage.setItem(
      PREF_KEY,
      JSON.stringify({ theme: rState.theme, size: rState.size }),
    );
    localStorage.setItem(LAST_KEY, curBook);
  } catch (e) {}
}
function markStarted() {
  try {
    localStorage.setItem(START_KEY, "1");
  } catch (e) {}
}

// Markers: ==highlight==  ^^bada text^^  ~~chhota text~~ (mix ho sakte hain)
function mirParagraph(text) {
  const p = document.createElement("p");
  const parts = text.split(/(\^\^|~~|==)/);
  const on = { "^^": false, "~~": false, "==": false };
  let total = 0, bigChars = 0;
  parts.forEach((part) => {
    if (part in on) { on[part] = !on[part]; return; }
    if (!part) return;
    total += part.length;
    if (!on["^^"] && !on["~~"] && !on["=="]) {
      p.appendChild(document.createTextNode(part));
      return;
    }
    const span = document.createElement("span");
    if (on["^^"]) { span.classList.add("mir-big"); bigChars += part.length; }
    if (on["~~"]) span.classList.add("mir-small");
    if (on["=="]) span.classList.add("mir-hl");
    span.textContent = part;
    p.appendChild(span);
  });
  if (total && bigChars === total) p.classList.add("mir-line-big");
  return p;
}

function renderChapter(i, restoreScroll) {
  const chs = book().chapters;
  rState.ch = i;
  const ch = chs[i];
  readerArticle.innerHTML = "";

  // Chapter opening artwork: a themed, responsive visual header for every chapter.
  const titleText = String(ch.title || `Chapter ${i + 1}`);
  const titleLower = titleText.toLowerCase();
  const chapterSymbol = /love|heart|kiss|romance|desire/i.test(titleLower) ? "♡"
    : /night|dark|shadow|secret/i.test(titleLower) ? "☾"
    : /war|fight|blood|anger/i.test(titleLower) ? "✦"
    : /home|family|mother|father/i.test(titleLower) ? "⌂" : "❦";
  const art = document.createElement("section");
  art.className = "chapter-art";
  const artLabel = document.createElement("span");
  artLabel.className = "chapter-art-kicker";
  artLabel.textContent = `CHAPTER ${String(i + 1).padStart(2, "0")}`;
  const artSymbol = document.createElement("span");
  artSymbol.className = "chapter-art-symbol";
  artSymbol.setAttribute("aria-hidden", "true");
  artSymbol.textContent = chapterSymbol;
  const artTitle = document.createElement("h2");
  artTitle.textContent = titleText;
  art.append(artLabel, artSymbol, artTitle);
  if (ch.image) {
    const chapterImage = document.createElement("img");
    chapterImage.className = "chapter-art-image";
    chapterImage.src = ch.image;
    chapterImage.alt = `Artwork for ${titleText}`;
    chapterImage.loading = "lazy";
    art.classList.add("has-image");
    art.appendChild(chapterImage);
  }
  readerArticle.appendChild(art);

  ch.text.split(/\n\s*\n/).forEach((t) => {
    readerArticle.appendChild(mirParagraph(t.trim()));
  });
  chapterSelect.value = String(i);
  const pickerLabel = document.getElementById("chapterPickerLabel");
  
if (pickerLabel) {
  const cleanTitle = ch.title.replace(
    /^\s*(?:chapter\s*)?\d+\s*[.·:—-]*\s*/i,
    ""
  );
  pickerLabel.textContent = `Chapter ${i + 1} — ${cleanTitle}`;
}

  document.querySelectorAll(".chapter-picker-item").forEach((item) => {
    const active = Number(item.dataset.chapter) === i;
    item.classList.toggle("active", active);
    item.setAttribute("aria-selected", String(active));
  });
  prevChap.disabled = i === 0;
  nextChap.disabled = i === chs.length - 1;
  endNote.textContent = i === chs.length - 1 ? book().endNote : "";
  readerBody.scrollTop = restoreScroll ? rState.scroll : 0;
  requestAnimationFrame(() => updateProgress());
  saveState();
}

function updateProgress() {
  const max = readerBody.scrollHeight - readerBody.clientHeight;
  const percent = Math.max(0, Math.min(100, max > 0 ? (readerBody.scrollTop / max) * 100 : 100));
  progressBar.style.width = percent + "%";
  const progressText = document.getElementById("progressText");
  if (progressText) progressText.textContent = `CHAPTER ${rState.ch + 1} OF ${book().chapters.length}  ·  ${Math.round(percent)}% READ`;
}
function applyTheme() {
  readerScreen.setAttribute("data-theme", rState.theme);
  document
    .querySelectorAll(".theme-btn")
    .forEach((b) => b.classList.toggle("active", b.dataset.t === rState.theme));
}
function applySize() {
  readerArticle.style.fontSize = rState.size + "px";
}

// openReader('story') ya openReader('mir'); bina naam ke = aakhri chuni hui kitab
function openReader(name) {
  const books = getBooks();
  if (typeof name === "string") {
    if (!books[name]) {
      openMessage(
        "Book not found",
        "Is kitab ki js file (chapters.js ya mir.js) index.html ke saath folder mein honi chahiye.",
      );
      return;
    }
    curBook = name;
  }
  if (!books[curBook]) {
    openMessage("Book not found", "chapters.js / mir.js file nahi mili.");
    return;
  }
  markStarted(); // ab agli baar letter wala hissa skip ho jayega
  loadState();
  chapterSelect.innerHTML = "";
  const chapterPickerMenu = document.getElementById("chapterPickerMenu");
  chapterPickerMenu.innerHTML = "";
  book().chapters.forEach((c, i) => {
    const o = document.createElement("option");
    o.value = i;
    o.textContent = c.title;
    chapterSelect.appendChild(o);

    const item = document.createElement("button");
    item.type = "button";
    item.className = "chapter-picker-item";
    item.dataset.chapter = i;
    item.setAttribute("role", "option");
    item.innerHTML = `<span class="chapter-picker-number">${String(i + 1).padStart(2, "0")}</span><span class="chapter-picker-name"></span><span class="chapter-picker-check">✓</span>`;
    item.querySelector(".chapter-picker-name").textContent = c.title;
    item.addEventListener("click", () => {
      renderChapter(i, false);
      closeChapterPicker();
    });
    chapterPickerMenu.appendChild(item);
  });
  applyTheme();
  applySize();
  readerScreen.classList.add("show");
  renderChapter(rState.ch, true);
}

let saveTimer = null;
readerBody.addEventListener("scroll", () => {
  updateProgress();
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    rState.scroll = readerBody.scrollTop;
    saveState();
  }, 300);
});
function closeChapterPicker() {
  const picker = document.getElementById("chapterPicker");
  picker.classList.remove("open");
  document.getElementById("chapterPickerToggle").setAttribute("aria-expanded", "false");
}
document.getElementById("chapterPickerToggle").addEventListener("click", () => {
  const picker = document.getElementById("chapterPicker");
  const isOpen = picker.classList.toggle("open");
  document.getElementById("chapterPickerToggle").setAttribute("aria-expanded", String(isOpen));
});
document.addEventListener("click", (event) => {
  const picker = document.getElementById("chapterPicker");
  if (picker && !picker.contains(event.target)) closeChapterPicker();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeChapterPicker();
});
chapterSelect.addEventListener("change", () =>
  renderChapter(parseInt(chapterSelect.value, 10), false),
);
window.addEventListener("pagehide", () => {
  if (readerScreen.classList.contains("show")) {
    rState.scroll = readerBody.scrollTop;
    saveState();
  }
});
window.addEventListener("resize", () => requestAnimationFrame(updateProgress));

prevChap.addEventListener("click", () => renderChapter(rState.ch - 1, false));
nextChap.addEventListener("click", () => renderChapter(rState.ch + 1, false));
document.getElementById("fontMinus").addEventListener("click", () => {
  rState.size = Math.max(14, rState.size - 2);
  applySize();
  updateProgress();
  saveState();
});
document.getElementById("fontPlus").addEventListener("click", () => {
  rState.size = Math.min(34, rState.size + 2);
  applySize();
  updateProgress();
  saveState();
});
document.querySelectorAll(".theme-btn").forEach((b) =>
  b.addEventListener("click", () => {
    rState.theme = b.dataset.t;
    applyTheme();
    saveState();
  }),
);
document.getElementById("readerBack").addEventListener("click", () => {
  rState.scroll = readerBody.scrollTop;
  saveState();
  readerScreen.classList.remove("show");

  if (libraryScreen.classList.contains("show")) {
    buildLibrary(); // library upar hi khuli hai, bas progress refresh
  } else if (welcomeScreen.classList.contains("show")) {
    updateWelcomeText();
  } else {
    envScreen.classList.add("show");
  }
});
/* ==================== DOBARA AANE PAR: BOOK WALA BUTTON ==================== */
const welcomeScreen = document.getElementById("welcomeScreen");

function hasStarted() {
  try {
    return localStorage.getItem(START_KEY) === "1";
  } catch (e) {
    return false;
  }
}

function updateWelcomeText() {
  const bk = book();
  loadState();
  document.getElementById("novelTitle").textContent = bk.title;
  const ch = bk.chapters[rState.ch];
  document.getElementById("novelSub").textContent = ch
    ? "Continue where you left off · " + ch.title
    : "Start reading";
}

function showWelcome() {
  const books = getBooks();
  let last = null;
  try {
    last = localStorage.getItem(LAST_KEY);
  } catch (e) {}
  curBook = books[last] ? last : books.story ? "story" : Object.keys(books)[0];
  if (!curBook) return; // koi kitab hi nahi mili
  yesClicked = true; // No wali billi/timer band
  if (timerId) clearTimeout(timerId);
  mainScreen.style.display = "none";
  updateWelcomeText();
  welcomeScreen.classList.add("show");
  const box = document.getElementById("welcomeHearts");
  setInterval(() => {
    const h = document.createElement("span");
    h.textContent = "❤";
    h.style.left = Math.random() * 100 + "%";
    h.style.fontSize = 14 + Math.random() * 20 + "px";
    h.style.animationDuration = 6 + Math.random() * 5 + "s";
    box.appendChild(h);
    setTimeout(() => h.remove(), 11500);
  }, 900);
}

document
  .getElementById("novelBtn")
  .addEventListener("click", () => {
  openReader(curBook);
});
document.getElementById("welcomeEnv").addEventListener("click", () => {
  welcomeScreen.classList.remove("show");
  envScreen.classList.add("show");
  buildEnvelopes();
});
document.getElementById("welcomeReset").addEventListener("click", () => {
  try {
    localStorage.removeItem(START_KEY);
  } catch (e) {}
  location.reload();
});

if (hasStarted()) showWelcome();

const params = new URLSearchParams(window.location.search);

if (params.get("return") === "envelopes") {
  mainScreen.style.display = "none";
  welcomeScreen.classList.remove("show");
  envScreen.classList.add("show");
  buildEnvelopes();

  history.replaceState(null, "", window.location.pathname);
}

/* ==================== SONGS PLAYER ==================== */
const songsScreen = document.getElementById("songsScreen");
const audio = document.getElementById("audio");
const songList = document.getElementById("songList");
const playBtn = document.getElementById("playSong");
const miniPlay = document.getElementById("miniPlay");
const miniPlayer = document.getElementById("miniPlayer");
const seek = document.getElementById("seek");
const nowTitle = document.getElementById("nowTitle");
const nowHint = document.getElementById("nowHint");
const heartBtn = document.getElementById("heartBtn");
let songIdx = -1,
  songsBuilt = false;
const LIKE_KEY = "janu_liked_v1";

const ICON_PLAY =
  '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
const ICON_PAUSE =
  '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>';
let repeatOn = false;
const songsBg = document.getElementById("songsBg");

// play/pause ka icon sab jagah (main, mini, list row) ek saath sync
function syncPlayUI() {
  const playing = !audio.paused;
  playBtn.innerHTML = playing ? ICON_PAUSE : ICON_PLAY;
  miniPlay.innerHTML = playing ? ICON_PAUSE : ICON_PLAY;
  songsScreen.classList.toggle("is-playing", playing);
  document.querySelectorAll(".song").forEach((el, k) => {
    const rp = el.querySelector(".row-play");
    if (rp) rp.innerHTML = k === songIdx && playing ? ICON_PAUSE : ICON_PLAY;
  });
}

function fmt(t) {
  if (!isFinite(t)) return "0:00";
  return Math.floor(t / 60) + ":" + String(Math.floor(t % 60)).padStart(2, "0");
}
function getLikes() {
  try {
    return JSON.parse(localStorage.getItem(LIKE_KEY)) || [];
  } catch (e) {
    return [];
  }
}
// gaane ka apna cover, warna songs.js ka DEFAULT_COVER (agar diya ho)
function coverOf(s) {
  return (
    (s && s.cover) ||
    (typeof DEFAULT_COVER !== "undefined" && DEFAULT_COVER) ||
    ""
  );
}
function setCover(el, s) {
  const c = coverOf(s);
  if (c) {
    el.style.backgroundImage = 'url("' + c + '")';
    el.classList.add("has-img");
  } else {
    el.style.backgroundImage = "";
    el.classList.remove("has-img");
  }
}
function updateMini() {
  miniPlayer.classList.toggle(
    "show",
    songIdx >= 0 && !songsScreen.classList.contains("show"),
  );
}

function openSongs() {
  if (!songsBuilt) {
    songsBuilt = true;
    if (typeof SONGS === "undefined" || !SONGS.length) {
      songList.textContent = "songs.js file nahi mili ya khali hai.";
    } else {
      SONGS.forEach((s, i) => {
        const b = document.createElement("button");
        b.className = "song";
        b.innerHTML =
          '<span class="thumb">\u266A</span>' +
          '<span class="song-txt"><b></b><small></small></span>' +
          '<span class="row-play"></span>';
        const th = b.querySelector(".thumb");
        th.style.setProperty("--h", (330 + i * 37) % 360);
        if (coverOf(s)) {
          th.style.backgroundImage = 'url("' + coverOf(s) + '")';
          th.classList.add("has-img");
        }
        b.querySelector(".row-play").innerHTML = ICON_PLAY;
        b.querySelector("b").textContent = s.title;
        b.querySelector("small").textContent =
          (s.artist || "") + (s.link && !s.file ? " · link" : "");
        b.addEventListener("click", () => playSong(i));
        songList.appendChild(b);
      });
      document.getElementById("plCount").textContent = "(" + SONGS.length + ")";
    }
  }
  if (songIdx < 0) {
    // abhi koi gaana nahi chuna: default photo dikhao (agar di ho)
    setCover(document.getElementById("cover"), null);
    songsBg.style.backgroundImage = coverOf(null)
      ? 'url("' + coverOf(null) + '")'
      : "";
  }
  songsScreen.classList.add("show");
  updateMini();
}

function playSong(i) {
  const s = SONGS[i];
  if (!s) return;
  if (!s.file) {
    // sirf link hai -> naye tab mein kholo
    if (s.link) window.open(s.link, "_blank", "noopener");
    return;
  }
  // wohi gaana dobara dabaya: play/pause toggle karo
  if (i === songIdx && audio.src) {
    if (audio.paused) audio.play();
    else audio.pause();
    return;
  }
  songIdx = i;
  nowTitle.textContent = s.title;
  document.getElementById("nowArtist").textContent = s.artist || "";
  document.getElementById("miniTitle").textContent = s.title;
  document.getElementById("miniArtist").textContent = s.artist || "";
  setCover(document.getElementById("cover"), s);
  setCover(document.getElementById("miniCover"), s);
  songsBg.style.backgroundImage = coverOf(s) ? 'url("' + coverOf(s) + '")' : "";
  heartBtn.classList.toggle("on", getLikes().includes(i));
  heartBtn.textContent = getLikes().includes(i) ? "♥" : "♡";
  nowHint.textContent = "";
  audio.src = s.file;
  seek.value = 0;
  seek.style.setProperty("--p", "0%");
  document.getElementById("curTime").textContent = "0:00";
  audio.play().catch(() => {
    nowHint.textContent =
      "Gaana nahi chal paya, file ka naam/folder check karo";
  });
  document
    .querySelectorAll(".song")
    .forEach((el, k) => el.classList.toggle("active", k === i));
  // lock screen / notification controls (mobile aur desktop)
  if ("mediaSession" in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: s.title,
      artist: s.artist || "",
    });
    navigator.mediaSession.setActionHandler("play", () => audio.play());
    navigator.mediaSession.setActionHandler("pause", () => audio.pause());
    navigator.mediaSession.setActionHandler("previoustrack", () =>
      stepSong(-1),
    );
    navigator.mediaSession.setActionHandler("nexttrack", () => stepSong(1));
  }
  updateMini();
}

function stepSong(d) {
  if (typeof SONGS === "undefined" || !SONGS.length) return;
  let i = songIdx,
    tries = 0;
  do {
    i = (i + d + SONGS.length) % SONGS.length;
    tries++;
  } while (!SONGS[i].file && tries <= SONGS.length);
  if (SONGS[i].file) playSong(i);
}

function togglePlay() {
  if (songIdx < 0) {
    stepSong(1);
    return;
  }
  if (audio.paused) audio.play();
  else audio.pause();
}
playBtn.addEventListener("click", togglePlay);
miniPlay.addEventListener("click", (e) => {
  e.stopPropagation();
  togglePlay();
});
miniPlayer.addEventListener("click", openSongs);
document
  .getElementById("nextSong")
  .addEventListener("click", () => stepSong(1));
document
  .getElementById("prevSong")
  .addEventListener("click", () => stepSong(-1));
heartBtn.addEventListener("click", () => {
  if (songIdx < 0) return;
  let l = getLikes();
  l = l.includes(songIdx) ? l.filter((x) => x !== songIdx) : l.concat(songIdx);
  try {
    localStorage.setItem(LIKE_KEY, JSON.stringify(l));
  } catch (e) {}
  heartBtn.classList.toggle("on", l.includes(songIdx));
  heartBtn.textContent = l.includes(songIdx) ? "♥" : "♡";
});
audio.addEventListener("play", syncPlayUI);
audio.addEventListener("pause", syncPlayUI);
audio.addEventListener("ended", () => {
  if (repeatOn) {
    audio.currentTime = 0;
    audio.play();
  } else stepSong(1);
});
audio.addEventListener("error", () => {
  if (audio.src)
    nowHint.textContent =
      "Gaana nahi mila: songs folder aur file ka naam check karo";
});
audio.addEventListener("loadedmetadata", () => {
  document.getElementById("durTime").textContent = fmt(audio.duration);
});
audio.addEventListener("timeupdate", () => {
  document.getElementById("curTime").textContent = fmt(audio.currentTime);
  if (audio.duration) {
    seek.value = (audio.currentTime / audio.duration) * 100;
    seek.style.setProperty("--p", seek.value + "%");
  }
});
seek.addEventListener("input", () => {
  seek.style.setProperty("--p", seek.value + "%");
  if (audio.duration) audio.currentTime = (seek.value / 100) * audio.duration;
});
document.getElementById("songsBack").addEventListener("click", () => {
  songsScreen.classList.remove("show");
  updateMini();
});
const repeatBtn = document.getElementById("repeatBtn");
repeatBtn.addEventListener("click", () => {
  repeatOn = !repeatOn;
  repeatBtn.classList.toggle("on", repeatOn);
  repeatBtn.setAttribute("aria-pressed", String(repeatOn));
});
document.getElementById("miniPrev").addEventListener("click", (e) => {
  e.stopPropagation();
  stepSong(-1);
});
document.getElementById("miniNext").addEventListener("click", (e) => {
  e.stopPropagation();
  stepSong(1);
});
syncPlayUI();

/* ===== NOVEL READER HEART ANIMATION ===== */

(function () {
  const leftSide = document.querySelector("#readerHearts .left");
  const rightSide = document.querySelector("#readerHearts .right");

  if (!leftSide || !rightSide) return;

  function createReaderHeart() {
    const side = Math.random() < 0.5 ? leftSide : rightSide;

    const heart = document.createElement("span");
    heart.className = "reader-heart";
    heart.textContent = "♥";

    heart.style.left = Math.random() * 65 + "%";
    heart.style.fontSize = 15 + Math.random() * 19 + "px";
    heart.style.animationDuration = 4 + Math.random() * 3 + "s";

    side.appendChild(heart);

    setTimeout(() => heart.remove(), 7500);
  }

  // پہلے 6 دل فوراً
  for (let i = 0; i < 6; i++) {
    setTimeout(createReaderHeart, i * 180);
  }

  // مسلسل نئے دل
  setInterval(() => {
    createReaderHeart();
  }, 350);
})();

/* ==================== PROUD / APPRECIATION PAGE (Yashal) ==================== */
const proudScreen = document.getElementById("proudScreen");
const prScroll = document.getElementById("prScroll");
const prLightbox = document.getElementById("prLightbox");
const prLbImg = document.getElementById("prLbImg");
const prLbCap = document.getElementById("prLbCap");
const PR_PHOTOS = [
  { src: "yashal1.jpg", cap: "The opening ceremony, 2026" },
  { src: "yashal2.jpg", cap: "Speaking for the whole class" },
  { src: "yashal3.jpg", cap: "Calm, focused, graceful" },
  { src: "yashal4.jpg", cap: "Standing tall" },
];
let prObserver = null;
let prHeartTimer = null;
let prLbIdx = -1;

function prReducedMotion() {
  return window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function prConfetti(n) {
  if (prReducedMotion()) return;
  const box = document.getElementById("prConfetti");
  const EM = ["🎉", "✨", "💖", "🎓", "🌸", "⭐", "🎊"];
  for (let i = 0; i < n; i++) {
    const s = document.createElement("span");
    s.textContent = EM[Math.floor(Math.random() * EM.length)];
    s.style.left = Math.random() * 100 + "%";
    s.style.fontSize = 16 + Math.random() * 18 + "px";
    s.style.animationDuration = 3 + Math.random() * 3 + "s";
    s.style.animationDelay = Math.random() * 0.9 + "s";
    box.appendChild(s);
    setTimeout(() => s.remove(), 8000);
  }
}

function openProud() {
  proudScreen.classList.add("show", "ready");
  proudScreen.setAttribute("aria-hidden", "false");
  prScroll.scrollTop = 0;
  const items = proudScreen.querySelectorAll(".pr-reveal");
  if ("IntersectionObserver" in window) {
    if (!prObserver) {
      prObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add("in");
              prObserver.unobserve(en.target);
            }
          });
        },
        { root: prScroll, threshold: 0.12 },
      );
    }
    items.forEach((el) => {
      if (!el.classList.contains("in")) prObserver.observe(el);
    });
  } else {
    items.forEach((el) => el.classList.add("in"));
  }
  // halke floating hearts (sirf jab ye page khula ho)
  const box = document.getElementById("prHearts");
  if (!prHeartTimer && !prReducedMotion()) {
    prHeartTimer = setInterval(() => {
      const hh = document.createElement("span");
      hh.textContent = "❤";
      hh.style.left = Math.random() * 100 + "%";
      hh.style.fontSize = 14 + Math.random() * 20 + "px";
      hh.style.animationDuration = 6 + Math.random() * 5 + "s";
      box.appendChild(hh);
      setTimeout(() => hh.remove(), 11500);
    }, 900);
  }
  setTimeout(() => prConfetti(26), 450);
}

function closeProud() {
  closeLightbox();
  proudScreen.classList.remove("show");
  proudScreen.setAttribute("aria-hidden", "true");
  if (prHeartTimer) {
    clearInterval(prHeartTimer);
    prHeartTimer = null;
  }
}

function openLightbox(i) {
  prLbIdx = (i + PR_PHOTOS.length) % PR_PHOTOS.length;
  prLbImg.src = PR_PHOTOS[prLbIdx].src;
  prLbCap.textContent = PR_PHOTOS[prLbIdx].cap;
  prLightbox.classList.add("show");
  prLightbox.setAttribute("aria-hidden", "false");
}
function closeLightbox() {
  prLightbox.classList.remove("show");
  prLightbox.setAttribute("aria-hidden", "true");
  prLbIdx = -1;
}

document.querySelectorAll("#proudScreen [data-lb]").forEach((el) =>
  el.addEventListener("click", () => openLightbox(Number(el.dataset.lb))),
);
document.getElementById("prLbClose").addEventListener("click", closeLightbox);
document
  .getElementById("prLbPrev")
  .addEventListener("click", () => openLightbox(prLbIdx - 1));
document
  .getElementById("prLbNext")
  .addEventListener("click", () => openLightbox(prLbIdx + 1));
prLightbox.addEventListener("click", (e) => {
  if (e.target === prLightbox) closeLightbox();
});
let prTouchX = null;
prLightbox.addEventListener("touchstart", (e) => {
  prTouchX = e.touches[0].clientX;
});
prLightbox.addEventListener("touchend", (e) => {
  if (prTouchX === null) return;
  const dx = e.changedTouches[0].clientX - prTouchX;
  prTouchX = null;
  if (Math.abs(dx) > 50) openLightbox(prLbIdx + (dx < 0 ? 1 : -1));
});
document.addEventListener("keydown", (e) => {
  if (!proudScreen.classList.contains("show")) return;
  if (e.key === "Escape") {
    if (prLbIdx >= 0) closeLightbox();
    else closeProud();
  } else if (prLbIdx >= 0 && e.key === "ArrowRight") openLightbox(prLbIdx + 1);
  else if (prLbIdx >= 0 && e.key === "ArrowLeft") openLightbox(prLbIdx - 1);
});
document.getElementById("prBack").addEventListener("click", closeProud);
document.getElementById("prBack2").addEventListener("click", closeProud);
document
  .getElementById("prCelebrate")
  .addEventListener("click", () => prConfetti(40));

  /* ==================== KISS ENVELOPE ==================== */
const kissScreen = document.getElementById("kissScreen");

function openKiss() {
  kissScreen.classList.remove("play");
  document.getElementById("kissHearts").innerHTML = "";
  kissScreen.classList.add("show");
  void kissScreen.offsetWidth; // animation dobara shuru ho
  kissScreen.classList.add("play");
  setTimeout(kissBurst, 1250); // jab kiss "lagti" hai
}

function kissBurst() {
  const box = document.getElementById("kissHearts");
  const icons = ["❤", "💖", "💗", "💋", "💕"];
  for (let i = 0; i < 28; i++) {
    const h = document.createElement("span");
    h.textContent = icons[i % icons.length];
    const a = Math.random() * Math.PI * 2;
    const d = 90 + Math.random() * 170;
    h.style.setProperty("--dx", Math.cos(a) * d + "px");
    h.style.setProperty("--dy", Math.sin(a) * d + "px");
    h.style.fontSize = 16 + Math.random() * 24 + "px";
    box.appendChild(h);
    setTimeout(() => h.remove(), 1800);
  }
  if (navigator.vibrate) navigator.vibrate([40, 60, 40]);
}

document.getElementById("kissClose").addEventListener("click", () => {
  kissScreen.classList.remove("show", "play");
});