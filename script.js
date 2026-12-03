const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const mainScreen = document.getElementById('mainScreen');
const whyScreen = document.getElementById('whyScreen');
const whyText = document.getElementById('whyText');
const whyHint = document.getElementById('whyHint');
const submitBtn = document.getElementById('submitBtn');
const letterScreen = document.getElementById('letterScreen');
const nextBtn = document.getElementById('nextBtn');
const envScreen = document.getElementById('envScreen');
const catScreen = document.getElementById('catScreen');

let timerRunning = false;
let timerId = null;
let mobileClickCount = 0;
let yesClicked = false;   // Yes dabne ke baad cat screen nahi aani chahiye

function isMobile() { return window.innerWidth <= 768; }

/* ---------- NO button logic (same as before) ---------- */
function handleInteraction(e) {
    if (yesClicked) return;
    if (isMobile()) {
        if (e.type === 'mouseenter') return;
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
    if (noBtn.style.position !== 'fixed') {
        const rect = noBtn.getBoundingClientRect();
        noBtn.style.position = 'fixed';
        noBtn.style.left = rect.left + 'px';
        noBtn.style.top = rect.top + 'px';
    }
    const currentLeft = parseFloat(noBtn.style.left) || 0;
    const currentTop = parseFloat(noBtn.style.top) || 0;
    const minJump = 100, maxJump = 250;
    const dirX = Math.random() < 0.5 ? -1 : 1;
    const dirY = Math.random() < 0.5 ? -1 : 1;
    let newX = currentLeft + (minJump + Math.random() * (maxJump - minJump)) * dirX;
    let newY = currentTop + (minJump + Math.random() * (maxJump - minJump)) * dirY;
    const btnWidth = noBtn.offsetWidth, btnHeight = noBtn.offsetHeight, pad = 20;
    if (newX < pad) newX = window.innerWidth - btnWidth - pad;
    if (newX + btnWidth > window.innerWidth - pad) newX = pad;
    if (newY < pad) newY = window.innerHeight - btnHeight - pad;
    if (newY + btnHeight > window.innerHeight - pad) newY = pad;
    noBtn.style.left = newX + 'px';
    noBtn.style.top = newY + 'px';
}

noBtn.addEventListener('mouseenter', handleInteraction);
noBtn.addEventListener('click', handleInteraction);
noBtn.addEventListener('touchstart', handleInteraction);

/* ---------- YES -> WHY screen ---------- */
yesBtn.addEventListener('click', () => {
    yesClicked = true;
    if (timerId) clearTimeout(timerId);
    mainScreen.style.display = 'none';
    whyScreen.classList.add('show');
    whyText.focus();
});

/* ---------- SUBMIT -> GOOGLE SHEET -> LETTER ---------- */
        // Apni Google Apps Script ka .../exec wala URL yahan paste karo
        const SHEET_URL = 'https://script.google.com/macros/s/AKfycbzZXzF5OqFaeb9-LjXMfkaLtjKmwTGvigXHS5lSFHmq5btobykn9kDxlOymowTP9Ae5PA/exec';
        const MIN_WORDS = 20;

        function countWords(t) {
            return t.trim().split(/\s+/).filter(Boolean).length;
        }

        whyText.addEventListener('input', () => {
            const n = countWords(whyText.value);
            whyHint.textContent = n < MIN_WORDS ? n + ' / ' + MIN_WORDS + ' words' : '';
        });

        submitBtn.addEventListener('click', async () => {
            const text = whyText.value.trim();
            const words = countWords(text);

            if (words < MIN_WORDS) {
                whyHint.textContent = 'Kam az kam ' + MIN_WORDS + ' words likho 🥺 (' + words + ' likhe hain)';
                whyText.classList.remove('shake');
                void whyText.offsetWidth;
                whyText.classList.add('shake');
                return;
            }

            // URL abhi paste nahi kiya to saaf batao
            if (!/^https:\/\/script\.google\.com\//.test(SHEET_URL)) {
                whyHint.textContent = 'script.js mein SHEET_URL abhi sahi paste nahi hua (https://script.google.com/.../exec hona chahiye)';
                console.error('SHEET_URL galat hai:', SHEET_URL);
                return;
            }

            submitBtn.disabled = true;
            submitBtn.textContent = 'Yashal Behj Raha Hun ...';

            try {
                const ctrl = new AbortController();
                const to = setTimeout(() => ctrl.abort(), 10000);
                await fetch(SHEET_URL, {
                    method: 'POST',
                    mode: 'no-cors',
                    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                    body: JSON.stringify({ answer: text, words: words }),
                    signal: ctrl.signal
                });
                clearTimeout(to);
            } catch (err) {
                console.error('Sheet par bhejne mein error:', err);
                whyHint.textContent = 'Bhej nahi paya (' + (err.name === 'AbortError' ? 'der lag gayi' : err.message) + '). Internet ya link check karo 🥺';
                submitBtn.disabled = false;
                submitBtn.textContent = 'Submit to Daddy';
                return;
            }

            whyHint.textContent = '';
            whyScreen.classList.remove('show');
            letterScreen.classList.add('show');
            startHearts();
            setTimeout(() => document.getElementById('bigEnv').classList.add('open'), 500);
            setTimeout(() => document.getElementById('paper').classList.add('out'), 1500);
            setTimeout(() => document.getElementById('bigEnv').classList.add('gone'), 2700);
            revealLetter();
        });

function revealLetter() {
    const lines = document.querySelectorAll('#paper p');
    const startDelay = 3100;   // envelope khulne aur letter nikalne ke baad
    const gap = 2200;          // har line ke beech
    lines.forEach((p, i) => {
        setTimeout(() => {
            p.classList.add('in');
            p.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, startDelay + i * gap);
    });
    setTimeout(() => {
        nextBtn.classList.add('show');
        nextBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, startDelay + lines.length * gap + 600);
}

function startHearts() {
    const box = document.getElementById('hearts');
    setInterval(() => {
        const h = document.createElement('span');
        h.textContent = '❤';
        h.style.left = Math.random() * 100 + '%';
        h.style.fontSize = (14 + Math.random() * 20) + 'px';
        h.style.animationDuration = (6 + Math.random() * 5) + 's';
        box.appendChild(h);
        setTimeout(() => h.remove(), 11500);
    }, 700);
}

/* ---------- NEXT -> ENVELOPES ---------- */
nextBtn.addEventListener('click', () => {
    letterScreen.classList.remove('show');
    envScreen.classList.add('show');
    buildEnvelopes();
});

/* ---------- CAT ---------- */
function showCat() {
    if (yesClicked) return;
    mainScreen.style.display = 'none';
    catScreen.style.display = 'flex';
    setTimeout(resetGame, 5000);
}

function resetGame() {
    catScreen.style.display = 'none';
    mainScreen.style.display = 'flex';
    timerRunning = false;
    mobileClickCount = 0;
    if (timerId) clearTimeout(timerId);
    noBtn.style.position = 'relative';
    noBtn.style.left = 'auto';
    noBtn.style.top = 'auto';
    noBtn.style.transform = 'scale(1)';
    yesBtn.style.transform = 'scale(1)';
}


/* ==================== ENVELOPES ==================== */
const ENVELOPES = [
    { seal: '📖', label: 'LEGACY OF GODS SERIES BOOK 3', type: 'story' },
    { seal: '🎵', label: 'Favourite Songs', type: 'songs' },
    {
        seal: '💭', label: 'When You Miss Me', type: 'msg',
        title: 'When You Miss Me',
        text: `My love,
If you're reading this, I guess you miss me right now. I wish I could be there to hold your hand, look into your eyes, and remind you how special you are to me.
Until I can be beside you, remember that distance doesn't change what you mean to me. No matter how far apart we are, you always have a special place in my heart.
So smile for me, okay? And whenever you miss me, read this again and imagine me whispering:
"I'm always a little closer to you than you think."
I love you. ❤️`

    },
    {
        seal: '🌧️', label: 'When Youre Feeling Down', type: 'msg',
        title: 'When Youre Feeling Down',
        text: 'Pata hai aaj ka din acha nahi tha. Ye din bhi guzar jayega. Paani piyo, thora aaram karo. Main tumhare saath hoon.'
    },
    {
        seal: '😤', label: 'When Youre Mad at Me', type: 'msg',
        title: 'When Youre Mad at Me',
        text: 'Agar meri koi baat buri lagi ho to maaf kar dena. Naraz ho to bhi baat kar lena, main sunne ke liye hamesha hoon.'
    }
];

let envBuilt = false;
function buildEnvelopes() {
    if (envBuilt) return;
    envBuilt = true;
    const grid = document.getElementById('envGrid');
    ENVELOPES.forEach((e, i) => {
        const b = document.createElement('button');
        b.className = 'env ' + ['v1', 'v2', 'v3', 'v4'][i % 4];
        b.style.animationDelay = (i * 0.15) + 's';
        b.innerHTML = '<div class="env-body"><div class="env-back"></div><div class="env-paper"><svg class="hrt" viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.3C.8 8 3 4.5 6.6 4.5c2 0 3.6 1.1 5.4 3.2 1.8-2.1 3.4-3.2 5.4-3.2 3.6 0 5.8 3.5 4.2 7.2C19.5 16.4 12 21 12 21z"/></svg></div><div class="env-front"></div><div class="env-flap"></div><svg class="env-seal" viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.3C.8 8 3 4.5 6.6 4.5c2 0 3.6 1.1 5.4 3.2 1.8-2.1 3.4-3.2 5.4-3.2 3.6 0 5.8 3.5 4.2 7.2C19.5 16.4 12 21 12 21z"/></svg></div>' + '<div class="env-label">' + e.label + '</div>';
        b.addEventListener('click', () => {
            b.classList.add('open');
            setTimeout(() => {
                if (e.type === 'story') openReader();
                else if (e.type === 'songs') openSongs();
                else openMessage(e.title, e.text);
                setTimeout(() => b.classList.remove('open'), 400);
            }, 650);
        });
        grid.appendChild(b);
    });
    // floating hearts
    const box = document.getElementById('envHearts');
    setInterval(() => {
        const h = document.createElement('span');
        h.textContent = '❤';
        h.style.left = Math.random() * 100 + '%';
        h.style.fontSize = (14 + Math.random() * 20) + 'px';
        h.style.animationDuration = (6 + Math.random() * 5) + 's';
        box.appendChild(h);
        setTimeout(() => h.remove(), 11500);
    }, 900);
}

/* ==================== MESSAGE MODAL ==================== */
const msgModal = document.getElementById('msgModal');
function openMessage(title, text) {
    document.getElementById('msgTitle').textContent = title;
    document.getElementById('msgText').textContent = text;
    msgModal.classList.add('show');
}
document.getElementById('msgClose').addEventListener('click', () => msgModal.classList.remove('show'));

/* ==================== READER ==================== */
const readerScreen = document.getElementById('readerScreen');
const readerBody = document.getElementById('readerBody');
const readerArticle = document.getElementById('readerArticle');
const chapterSelect = document.getElementById('chapterSelect');
const progressBar = document.getElementById('progressBar');
const prevChap = document.getElementById('prevChap');
const nextChap = document.getElementById('nextChap');
const endNote = document.getElementById('endNote');

const STORE_KEY = 'janu_reader_v1';
let rState = { ch: 0, scroll: 0, theme: 'sepia', size: 20 };

function loadState() {
    try {
        const s = JSON.parse(localStorage.getItem(STORE_KEY));
        if (s && typeof s === 'object') rState = Object.assign(rState, s);
    } catch (e) {}
    if (rState.ch >= CHAPTERS.length || rState.ch < 0) rState.ch = 0;
}
function saveState() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(rState)); } catch (e) {}
}

function renderChapter(i, restoreScroll) {
    rState.ch = i;
    const ch = CHAPTERS[i];
    readerArticle.innerHTML = '';
    const h = document.createElement('h2');
    h.textContent = ch.title;
    readerArticle.appendChild(h);
    ch.text.split(/\n\s*\n/).forEach(t => {
        const p = document.createElement('p');
        p.textContent = t.trim();
        readerArticle.appendChild(p);
    });
    chapterSelect.value = String(i);
    prevChap.disabled = i === 0;
    nextChap.disabled = i === CHAPTERS.length - 1;
    endNote.textContent = i === CHAPTERS.length - 1 ? 'Agla chapter jaldi aayega ✨' : '';
    readerBody.scrollTop = restoreScroll ? rState.scroll : 0;
    updateProgress();
    saveState();
}

function updateProgress() {
    const max = readerBody.scrollHeight - readerBody.clientHeight;
    progressBar.style.width = (max > 0 ? (readerBody.scrollTop / max) * 100 : 100) + '%';
}

function applyTheme() {
    readerScreen.setAttribute('data-theme', rState.theme);
    document.querySelectorAll('.theme-btn').forEach(b => b.classList.toggle('active', b.dataset.t === rState.theme));
}
function applySize() { readerArticle.style.fontSize = rState.size + 'px'; }

function markStarted() { try { localStorage.setItem(START_KEY, '1'); } catch (e) {} }

function openReader() {
    // chapters.js na mile ya khali ho to atakne ki jagah saaf message dikhao
    if (typeof CHAPTERS === 'undefined' || !CHAPTERS.length) {
        openMessage('Kahani nahi mili', 'chapters.js file index.html ke saath wale folder mein honi chahiye.');
        return;
    }
    markStarted();   // ab agli baar letter wala hissa skip ho jayega
    loadState();
    chapterSelect.innerHTML = '';
    CHAPTERS.forEach((c, i) => {
        const o = document.createElement('option');
        o.value = i; o.textContent = c.title;
        chapterSelect.appendChild(o);
    });
    applyTheme(); applySize();
    readerScreen.classList.add('show');
    renderChapter(rState.ch, true);
}

let saveTimer = null;
readerBody.addEventListener('scroll', () => {
    updateProgress();
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => { rState.scroll = readerBody.scrollTop; saveState(); }, 300);
});
chapterSelect.addEventListener('change', () => renderChapter(parseInt(chapterSelect.value, 10), false));
prevChap.addEventListener('click', () => renderChapter(rState.ch - 1, false));
nextChap.addEventListener('click', () => renderChapter(rState.ch + 1, false));
document.getElementById('fontMinus').addEventListener('click', () => { rState.size = Math.max(14, rState.size - 2); applySize(); updateProgress(); saveState(); });
document.getElementById('fontPlus').addEventListener('click', () => { rState.size = Math.min(34, rState.size + 2); applySize(); updateProgress(); saveState(); });
document.querySelectorAll('.theme-btn').forEach(b => b.addEventListener('click', () => { rState.theme = b.dataset.t; applyTheme(); saveState(); }));
document.getElementById('readerBack').addEventListener('click', () => {
    rState.scroll = readerBody.scrollTop; saveState();
    readerScreen.classList.remove('show');
});


/* ==================== DOBARA AANE PAR: NOVEL WALA BUTTON ==================== */
const START_KEY = 'janu_started_v1';
const welcomeScreen = document.getElementById('welcomeScreen');

function hasStarted() {
    try { return localStorage.getItem(START_KEY) === '1'; } catch (e) { return false; }
}

function showWelcome() {
    yesClicked = true;                 // No wali billi/timer band
    if (timerId) clearTimeout(timerId);
    mainScreen.style.display = 'none';
    document.getElementById('novelTitle').textContent = (typeof NOVEL_TITLE !== 'undefined' ? NOVEL_TITLE : 'Meri Kahani');
    loadState();
    const ch = (typeof CHAPTERS !== 'undefined' && CHAPTERS[rState.ch]) ? CHAPTERS[rState.ch].title : '';
    document.getElementById('novelSub').textContent = ch ? 'Continue where you left off · ' + ch : 'Start reading';
    welcomeScreen.classList.add('show');
    // dil udte hue
    const box = document.getElementById('welcomeHearts');
    setInterval(() => {
        const h = document.createElement('span');
        h.textContent = '❤';
        h.style.left = Math.random() * 100 + '%';
        h.style.fontSize = (14 + Math.random() * 20) + 'px';
        h.style.animationDuration = (6 + Math.random() * 5) + 's';
        box.appendChild(h);
        setTimeout(() => h.remove(), 11500);
    }, 900);
}

document.getElementById('novelBtn').addEventListener('click', openReader);
document.getElementById('welcomeEnv').addEventListener('click', () => {
    welcomeScreen.classList.remove('show');
    envScreen.classList.add('show');
    buildEnvelopes();
});
document.getElementById('welcomeReset').addEventListener('click', () => {
    try { localStorage.removeItem(START_KEY); } catch (e) {}
    location.reload();
});

if (hasStarted()) showWelcome();


/* ==================== SONGS PLAYER ==================== */
const songsScreen = document.getElementById('songsScreen');
const audio = document.getElementById('audio');
const songList = document.getElementById('songList');
const playBtn = document.getElementById('playSong');
const miniPlay = document.getElementById('miniPlay');
const miniPlayer = document.getElementById('miniPlayer');
const seek = document.getElementById('seek');
const nowTitle = document.getElementById('nowTitle');
const nowHint = document.getElementById('nowHint');
const heartBtn = document.getElementById('heartBtn');
let songIdx = -1, songsBuilt = false;
const LIKE_KEY = 'janu_liked_v1';

function fmt(t) { if (!isFinite(t)) return '0:00'; return Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0'); }
function getLikes() { try { return JSON.parse(localStorage.getItem(LIKE_KEY)) || []; } catch (e) { return []; } }
function setCover(el, s) {
    if (s && s.cover) { el.style.backgroundImage = 'url("' + s.cover + '")'; el.classList.add('has-img'); }
    else { el.style.backgroundImage = ''; el.classList.remove('has-img'); }
}
function updateMini() {
    miniPlayer.classList.toggle('show', songIdx >= 0 && !songsScreen.classList.contains('show'));
}

function openSongs() {
    if (!songsBuilt) {
        songsBuilt = true;
        if (typeof SONGS === 'undefined' || !SONGS.length) {
            songList.textContent = 'songs.js file nahi mili ya khali hai.';
        } else {
            SONGS.forEach((s, i) => {
                const b = document.createElement('button');
                b.className = 'song';
                b.innerHTML = '<span class="no">' + (i + 1) + '</span><span><b></b><small></small></span>';
                b.querySelector('b').textContent = s.title;
                b.querySelector('small').textContent = (s.artist || '') + (s.link && !s.file ? ' · link' : '');
                b.addEventListener('click', () => playSong(i));
                songList.appendChild(b);
            });
        }
    }
    songsScreen.classList.add('show');
    updateMini();
}

function playSong(i) {
    const s = SONGS[i];
    if (!s) return;
    if (!s.file) {                        // sirf link hai -> naye tab mein kholo
        if (s.link) window.open(s.link, '_blank', 'noopener');
        return;
    }
    songIdx = i;
    nowTitle.textContent = s.title;
    document.getElementById('nowArtist').textContent = s.artist || '';
    document.getElementById('miniTitle').textContent = s.title;
    document.getElementById('miniArtist').textContent = s.artist || '';
    setCover(document.getElementById('cover'), s);
    setCover(document.getElementById('miniCover'), s);
    heartBtn.classList.toggle('on', getLikes().includes(i));
    heartBtn.textContent = getLikes().includes(i) ? '♥' : '♡';
    nowHint.textContent = '';
    audio.src = s.file;
    audio.play().catch(() => { nowHint.textContent = 'Gaana nahi chal paya, file ka naam/folder check karo'; });
    document.querySelectorAll('.song').forEach((el, k) => el.classList.toggle('active', k === i));
    // lock screen / notification controls (mobile aur desktop)
    if ('mediaSession' in navigator) {
        navigator.mediaSession.metadata = new MediaMetadata({ title: s.title, artist: s.artist || '' });
        navigator.mediaSession.setActionHandler('play', () => audio.play());
        navigator.mediaSession.setActionHandler('pause', () => audio.pause());
        navigator.mediaSession.setActionHandler('previoustrack', () => stepSong(-1));
        navigator.mediaSession.setActionHandler('nexttrack', () => stepSong(1));
    }
    updateMini();
}

function stepSong(d) {
    if (typeof SONGS === 'undefined' || !SONGS.length) return;
    let i = songIdx, tries = 0;
    do { i = (i + d + SONGS.length) % SONGS.length; tries++; } while (!SONGS[i].file && tries <= SONGS.length);
    if (SONGS[i].file) playSong(i);
}

function togglePlay() {
    if (songIdx < 0) { stepSong(1); return; }
    if (audio.paused) audio.play(); else audio.pause();
}
playBtn.addEventListener('click', togglePlay);
miniPlay.addEventListener('click', e => { e.stopPropagation(); togglePlay(); });
miniPlayer.addEventListener('click', openSongs);
document.getElementById('nextSong').addEventListener('click', () => stepSong(1));
document.getElementById('prevSong').addEventListener('click', () => stepSong(-1));
heartBtn.addEventListener('click', () => {
    if (songIdx < 0) return;
    let l = getLikes();
    l = l.includes(songIdx) ? l.filter(x => x !== songIdx) : l.concat(songIdx);
    try { localStorage.setItem(LIKE_KEY, JSON.stringify(l)); } catch (e) {}
    heartBtn.classList.toggle('on', l.includes(songIdx));
    heartBtn.textContent = l.includes(songIdx) ? '♥' : '♡';
});
audio.addEventListener('play', () => { playBtn.textContent = '⏸'; miniPlay.textContent = '⏸'; });
audio.addEventListener('pause', () => { playBtn.textContent = '▶'; miniPlay.textContent = '▶'; });
audio.addEventListener('ended', () => stepSong(1));
audio.addEventListener('error', () => { if (audio.src) nowHint.textContent = 'Gaana nahi mila: songs folder aur file ka naam check karo'; });
audio.addEventListener('loadedmetadata', () => { document.getElementById('durTime').textContent = fmt(audio.duration); });
audio.addEventListener('timeupdate', () => {
    document.getElementById('curTime').textContent = fmt(audio.currentTime);
    if (audio.duration) seek.value = (audio.currentTime / audio.duration) * 100;
});
seek.addEventListener('input', () => { if (audio.duration) audio.currentTime = (seek.value / 100) * audio.duration; });
document.getElementById('songsBack').addEventListener('click', () => { songsScreen.classList.remove('show'); updateMini(); });
