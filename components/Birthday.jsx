'use client';
import { Fragment, useCallback, useEffect, useRef, useState } from 'react';
import { CONFIG } from '../lib/config';

const norm = (s) => s.trim().toLowerCase().replace(/\s+/g, ' ');
const buzz = (p) => typeof navigator !== 'undefined' && navigator.vibrate && navigator.vibrate(p);

/* ---------- hearts + confetti canvas ---------- */
function useFx() {
  const ref = useRef(null);
  const conf = useRef([]);
  const burst = useCallback((n = 140) => {
    const cols = ['#ff6b9d', '#ffd27a', '#fff', '#9be7ff', '#c7a6ff'];
    for (let i = 0; i < n; i++)
      conf.current.push({ x: innerWidth / 2, y: innerHeight * 0.45, vx: (Math.random() - 0.5) * 14, vy: -Math.random() * 14 - 3, g: 0.28, r: Math.random() * 6, w: 5 + Math.random() * 6, h: 8 + Math.random() * 8, c: cols[i % 5], life: 1 });
  }, []);
  useEffect(() => {
    const cv = ref.current, cx = cv.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W, H, raf;
    const size = () => { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size(); addEventListener('resize', size);
    const mk = (init) => ({ x: Math.random() * W, y: init ? Math.random() * H : H + 20, s: 6 + Math.random() * 14, v: 0.3 + Math.random() * 0.8, d: Math.random() * 6, a: 0.15 + Math.random() * 0.4 });
    const hearts = Array.from({ length: 26 }, () => mk(true));
    const heart = (x, y, s) => { cx.beginPath(); cx.moveTo(x, y + s * .3); cx.bezierCurveTo(x, y, x - s * .5, y, x - s * .5, y + s * .3); cx.bezierCurveTo(x - s * .5, y + s * .6, x, y + s * .8, x, y + s); cx.bezierCurveTo(x, y + s * .8, x + s * .5, y + s * .6, x + s * .5, y + s * .3); cx.bezierCurveTo(x + s * .5, y, x, y, x, y + s * .3); cx.fill(); };
    const tick = (t) => {
      cx.clearRect(0, 0, W, H);
      for (const h of hearts) {
        h.y -= h.v; h.x += Math.sin(t / 900 + h.d) * 0.4;
        if (h.y < -30) Object.assign(h, mk(false));
        cx.fillStyle = `rgba(255,107,157,${h.a})`; heart(h.x, h.y, h.s);
      }
      const list = conf.current;
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        p.vy += p.g; p.x += p.vx; p.y += p.vy; p.vx *= 0.99; p.r += 0.2; p.life -= 0.007;
        if (p.life <= 0 || p.y > H + 30) { list.splice(i, 1); continue; }
        cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.globalAlpha = p.life; cx.fillStyle = p.c; cx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); cx.restore();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size); };
  }, []);
  return [ref, burst];
}

/* ---------- typewriter ---------- */
function Typed({ run }) {
  const [pos, setPos] = useState({ l: 0, c: 0 });
  const lines = CONFIG.typedLines;
  useEffect(() => {
    if (!run) return;
    const { l, c } = pos;
    let t;
    if (c < lines[l].length) t = setTimeout(() => setPos({ l, c: c + 1 }), 38);
    else if (l < lines.length - 1) t = setTimeout(() => setPos({ l: l + 1, c: 0 }), 700);
    return () => clearTimeout(t);
  }, [run, pos, lines]);
  if (!run) return <div id="typed" />;
  return (
    <div id="typed">
      {lines.slice(0, pos.l).map((x, i) => <Fragment key={i}>{x}<br /></Fragment>)}
      {lines[pos.l].slice(0, pos.c)}<span className="caret" />
    </div>
  );
}

/* ---------- cake ---------- */
const CANDLE_X = [105, 150, 195];
function Cake({ onDone }) {
  const [lit, setLit] = useState([true, true, true]);
  const [msg, setMsg] = useState('');
  const blow = (i) => {
    if (!lit[i]) return;
    const next = lit.map((v, j) => (j === i ? false : v));
    setLit(next); buzz(20);
    if (next.every((v) => !v)) { setMsg(CONFIG.cakeDone); onDone(); }
  };
  return (
    <>
      <div id="cakewrap">
        <svg viewBox="0 0 300 260">
          <defs>
            <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb3cf" /><stop offset="1" stopColor="#ff6b9d" /></linearGradient>
            <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff1d6" /><stop offset="1" stopColor="#ffd27a" /></linearGradient>
            <radialGradient id="fl"><stop offset="0" stopColor="#fff7c2" /><stop offset=".5" stopColor="#ffb84d" /><stop offset="1" stopColor="#ff6b3d" /></radialGradient>
          </defs>
          <ellipse cx="150" cy="248" rx="125" ry="9" fill="#000" opacity=".35" />
          <rect x="30" y="160" width="240" height="80" rx="14" fill="url(#g1)" />
          <path d="M30 175 q15 22 30 0 q15 22 30 0 q15 22 30 0 q15 22 30 0 q15 22 30 0 q15 22 30 0 q15 22 30 0 q15 22 30 0 v-15 h-240z" fill="#fff" opacity=".95" />
          <rect x="62" y="104" width="176" height="62" rx="12" fill="url(#g2)" />
          <path d="M62 116 q14 20 29 0 q14 20 29 0 q14 20 29 0 q14 20 29 0 q14 20 29 0 q14 20 30 0 v-12 h-146z" fill="#fff" opacity=".95" />
          <g fill="#ff6b9d"><circle cx="70" cy="215" r="6" /><circle cx="110" cy="205" r="6" /><circle cx="150" cy="218" r="6" /><circle cx="190" cy="205" r="6" /><circle cx="230" cy="215" r="6" /></g>
          <g>
            {CANDLE_X.map((x, i) => (
              <Fragment key={x}>
                <rect x={x - 5} y="68" width="10" height="42" rx="3" fill={x === 150 ? '#ffd27a' : '#fff'} />
                <rect x={x - 5} y="78" width="10" height="5" fill="#ff6b9d" />
                <rect x={x - 5} y="92" width="10" height="5" fill="#ff6b9d" />
                <path className={'smoke' + (lit[i] ? '' : ' on')} d={`M${x} 62 q-6 -12 0 -22`} stroke="#fff" fill="none" strokeWidth="3" strokeLinecap="round" />
                <g className={'flame' + (lit[i] ? '' : ' off')} onClick={() => blow(i)}>
                  <ellipse cx={x} cy="52" rx="9" ry="15" fill="url(#fl)" />
                  <circle cx={x} cy="52" r="26" fill="transparent" />
                </g>
              </Fragment>
            ))}
          </g>
        </svg>
      </div>
      <div id="cakemsg">{msg}</div>
    </>
  );
}

/* ---------- main ---------- */
export default function Birthday() {
  const [canvasRef, burst] = useFx();
  const [unlocked, setUnlocked] = useState(false);
  const [pw, setPw] = useState('');
  const [shakePw, setShakePw] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState({ t: '', show: false });
  const [opened, setOpened] = useState({});
  const [code, setCode] = useState('');
  const [shakeCode, setShakeCode] = useState(false);
  const [found, setFound] = useState([]);
  const [ti, setTi] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audio = useRef(null);
  const started = useRef(false);
  const modalOpen = useRef(false);
  const toastTimer = useRef(null);
  modalOpen.current = !!modal;

  const showToast = useCallback((t) => {
    setToast({ t, show: true });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast((s) => ({ ...s, show: false })), 2800);
  }, []);
  const openModal = (e, t, img) => { setModal({ e, t, img }); burst(50); buzz(30); };

  /* service worker (makes it installable + works offline after first visit) */
  useEffect(() => { if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {}); }, []);

  /* pop-up messages every 14s once unlocked */
  useEffect(() => {
    if (!unlocked) return;
    let k = 0;
    const id = setInterval(() => { if (!modalOpen.current) showToast(CONFIG.popToasts[k++ % CONFIG.popToasts.length]); }, 14000);
    return () => clearInterval(id);
  }, [unlocked, showToast]);

  /* play whenever the track changes after the first start */
  useEffect(() => { if (started.current && audio.current) audio.current.play().catch(() => {}); }, [ti]);

  const unlock = () => {
    if (!CONFIG.passwords.map(norm).includes(norm(pw))) {
      setShakePw(true); setTimeout(() => setShakePw(false), 450); setPw(''); buzz([40, 40, 40]); return;
    }
    setUnlocked(true); started.current = true;
    audio.current.play().catch(() => {});
    burst(220);
  };
  const go = (d) => setTi((i) => (i + d + CONFIG.songs.length) % CONFIG.songs.length);
  const toggle = () => { const a = audio.current; started.current = true; a.paused ? a.play().catch(() => showToast('Song file not found in the songs folder 🎵')) : a.pause(); };
  const seek = (e) => { const a = audio.current; if (!a.duration) return; const r = e.currentTarget.getBoundingClientRect(); a.currentTime = ((e.clientX - r.left) / r.width) * a.duration; };

  const tryCode = () => {
    const v = norm(code); if (!v) return;
    const s = CONFIG.secrets[v]; setCode('');
    if (s) { setFound((f) => (f.includes(v) ? f : [...f, v])); openModal(s.e, s.t, s.img); }
    else { setShakeCode(true); setTimeout(() => setShakeCode(false), 450); showToast('Not a secret… try again 😉'); }
  };

  return (
    <>
      <canvas id="fx" ref={canvasRef} />

      <div id="lock" className={unlocked ? 'gone' : ''}>
        <div className="lockheart">💖</div>
        <h1>Hi {CONFIG.her} 💫</h1>
        <p>Something made just for you is waiting. What&apos;s my baby&apos;s name?</p>
        <input id="pw" className={shakePw ? 'shake' : ''} type="text" placeholder="her name" autoComplete="off" autoCapitalize="off" value={pw} onChange={(e) => setPw(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && unlock()} />
        <button className="btn" id="open" onClick={unlock}>Open my gift</button>
        <div id="hint">{showHint ? 'Hint: ' + CONFIG.hint : ''}</div>
        <button id="hintbtn" onClick={() => setShowHint(true)}>Need a hint?</button>
      </div>

      {unlocked && (
        <main id="app">
          <section id="hero">
            <div className="script">for {CONFIG.her}</div>
            <div className="big">Happy<br />Birthday</div>
            <Typed run={unlocked} />
            <div className="scrollhint">swipe up ↓</div>
          </section>

          <section>
            <h2>Make a wish</h2>
            <p className="sub">Tap each flame to blow it out.</p>
            <Cake onDone={() => burst(200)} />
          </section>

          <section>
            <h2>Open your surprises</h2>
            <p className="sub">Every box holds something I couldn&apos;t say out loud.</p>
            <div className="gifts">
              {CONFIG.gifts.map((g, i) => (
                <button key={i} className={'gift' + (opened[i] ? ' opened' : '')} onClick={() => { setOpened((o) => ({ ...o, [i]: true })); openModal(g.e, g.t); }}>
                  {opened[i] ? g.e : '🎁'}
                </button>
              ))}
            </div>
          </section>

          {CONFIG.photos.length > 0 && (
            <section>
              <h2>You, in pictures</h2>
              <div id="gallery">
                {CONFIG.photos.map((p, i) => (
                  <figure key={i}><img src={p.src} alt="" /><figcaption>{p.cap}</figcaption></figure>
                ))}
              </div>
            </section>
          )}

          <section>
            <h2>Secret codes</h2>
            <p className="sub">I hid a few messages. Type a code to unlock one. {CONFIG.secretHints}</p>
            <div className="secretrow">
              <input id="code" className={shakeCode ? 'shake' : ''} placeholder="type a code" autoComplete="off" autoCapitalize="off" value={code} onChange={(e) => setCode(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && tryCode()} />
              <button className="btn" style={{ padding: '14px 22px' }} onClick={tryCode}>Go</button>
            </div>
            <div id="found">{found.length > 0 && `${found.length} of ${Object.keys(CONFIG.secrets).length} secrets found`}</div>
          </section>

          <section>
            <div className="letter"><span dangerouslySetInnerHTML={{ __html: CONFIG.letter }} /><b>— {CONFIG.from}</b></div>
          </section>
        </main>
      )}

      {unlocked && (
        <div id="player">
          <div id="disc" className={playing ? 'spin' : ''}>🎵</div>
          <div id="pinfo"><div id="ptitle">{CONFIG.songs[ti].title}</div><div id="bar" onClick={seek}><i style={{ width: progress + '%' }} /></div></div>
          <button className="pb" onClick={() => go(-1)} aria-label="Previous">⏮</button>
          <button className="pb" id="pp" onClick={toggle} aria-label="Play or pause">{playing ? '⏸' : '▶'}</button>
          <button className="pb" onClick={() => go(1)} aria-label="Next">⏭</button>
        </div>
      )}

      <div id="modal" className={modal ? 'show' : ''} onClick={(e) => e.target.id === 'modal' && setModal(null)}>
        <div id="card">
          <div className="em">{modal?.e}</div>
          {modal?.img && <img className="secret-image" src={modal.img} alt="A special memory" />}
          <p>{modal?.t}</p>
          <button className="btn" onClick={() => setModal(null)}>Close</button>
        </div>
      </div>

      <div id="toast" className={toast.show ? 'show' : ''}>{toast.t}</div>

      <audio ref={audio} src={CONFIG.songs[ti].file} preload="auto"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onEnded={() => go(1)}
        onTimeUpdate={(e) => { const a = e.currentTarget; if (a.duration) setProgress((a.currentTime / a.duration) * 100); }} />
    </>
  );
}
