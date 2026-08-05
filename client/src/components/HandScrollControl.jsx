import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Hand, X, Loader2, AlertCircle, ArrowUp, ArrowDown, CircleDot } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';

/**
 * HandScrollControl
 * ------------------
 * Opt-in demo: uses the browser's webcam + Google's MediaPipe Hand Landmarker
 * (runs fully client-side via WASM, nothing is ever uploaded anywhere) to let
 * the visitor scroll the page with hand gestures.
 *
 * Gestures (shape-based, not position-based):
 *   ☝️  index finger only extended  -> scroll up
 *   ✌️  index + middle extended     -> scroll down
 *   ✊ fist / 🖐 open palm / anything else -> stop
 *
 * Because it reacts to finger *shape* rather than where the hand sits in the
 * frame, the hand never needs to travel back to a "start" position - you can
 * hold the down-scroll gesture indefinitely and it keeps scrolling.
 *
 * Two loops run independently of each other:
 *   1. detectLoop  - runs MediaPipe inference whenever the video has a new
 *                    frame. Classifies the gesture and votes on it; a gesture
 *                    only becomes "committed" after several consecutive
 *                    consistent frames (debounce), so a single noisy frame
 *                    can't cause a flicker.
 *   2. scrollLoop  - a plain requestAnimationFrame loop that has nothing to
 *                    do with the AI model. Every frame it eases the current
 *                    scroll speed toward whatever the committed gesture wants
 *                    (0, +MAX_SPEED, or -MAX_SPEED), using delta-time so it's
 *                    smooth regardless of monitor refresh rate. This is what
 *                    makes the scrolling glide instead of jump: it keeps
 *                    running at a steady clip even if inference briefly
 *                    stalls or the video frame rate dips.
 *
 * The HandLandmarker itself lives in module scope (outside the component),
 * so it survives toggling the feature off/on and even component unmounts -
 * it only ever gets torn down when the page itself is actually left.
 * It's also preloaded quietly in the background (via requestIdleCallback,
 * after the page has settled) so it's normally already warm by the time you
 * press the button - no more "loading model..." wait on click.
 *
 * - Off by default. No camera prompt until the visitor clicks the toggle.
 * - Hidden on small/touch-only screens where this isn't a good experience.
 * - Fully releases the camera (and cancels both loops) on toggle-off,
 *   tab-hide, or unmount. The AI model stays warm; only the camera stops.
 */

// ---- module-level model cache: shared across mounts/toggles, survives until page unload ----
let landmarkerInstance = null;
let landmarkerPromise = null;
let preloadKicked = false;

async function getOrCreateLandmarker() {
  if (landmarkerInstance) return landmarkerInstance;
  if (!landmarkerPromise) {
    landmarkerPromise = (async () => {
      const { HandLandmarker, FilesetResolver } = await import('@mediapipe/tasks-vision');
      const vision = await FilesetResolver.forVisionTasks(
        'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm'
      );
      const landmarker = await HandLandmarker.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath:
            'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task',
          delegate: 'GPU',
        },
        runningMode: 'VIDEO',
        numHands: 1,
      });
      landmarkerInstance = landmarker;
      return landmarker;
    })().catch((err) => {
      // let the next attempt retry from scratch instead of being stuck on a rejected promise
      landmarkerPromise = null;
      preloadKicked = false;
      throw err;
    });
  }
  return landmarkerPromise;
}

function preloadHandModelWhenIdle() {
  if (preloadKicked || landmarkerInstance) return;
  preloadKicked = true;
  const schedule = () => getOrCreateLandmarker().catch(() => { /* silent: will retry on click */ });
  if (document.readyState === 'complete') {
    (window.requestIdleCallback || ((cb) => setTimeout(cb, 1200)))(schedule);
  } else {
    window.addEventListener('load', () => {
      (window.requestIdleCallback || ((cb) => setTimeout(cb, 1200)))(schedule);
    }, { once: true });
  }
}

function closeHandModelForReal() {
  if (landmarkerInstance) {
    try { landmarkerInstance.close(); } catch { /* noop */ }
  }
  landmarkerInstance = null;
  landmarkerPromise = null;
  preloadKicked = false;
}

if (typeof window !== 'undefined') {
  window.addEventListener('pagehide', closeHandModelForReal);
}

// ---- gesture tuning ----
// TODO(nour): replace with the real path once this file lives at its final
// location in your GitHub repo, e.g.
// 'https://github.com/NourAchahlaou/<repo>/blob/main/v4/client/src/components/HandScrollControl.jsx'
const SOURCE_URL = 'https://github.com/NourAchahlaou';

const EXTEND_RATIO = 1.15;   // tip-to-wrist vs pip-to-wrist distance ratio to count a finger as "extended"
const DEBOUNCE_FRAMES = 5;   // consecutive consistent frames needed before 'up'/'down' commits (avoids flicker)
const STOP_DEBOUNCE_FRAMES = 2; // shorter debounce for 'stop' - stopping should feel immediate, not laggy
const MAX_SPEED = 700;       // px/sec at full gesture
const EASE_RATE = 9;         // 1/sec; higher = snappier ramp up/down, lower = floatier

// MediaPipe 21-point hand landmark indices we need
const WRIST = 0;
const FINGERS = {
  index:  { mcp: 5,  pip: 6,  tip: 8  },
  middle: { mcp: 9,  pip: 10, tip: 12 },
  ring:   { mcp: 13, pip: 14, tip: 16 },
  pinky:  { mcp: 17, pip: 18, tip: 20 },
};

function dist(a, b) {
  const dx = a.x - b.x, dy = a.y - b.y;
  return Math.sqrt(dx * dx + dy * dy);
}

// orientation-invariant finger-extension check: a finger pointing up, down,
// or sideways all count as "extended" as long as it's stretched away from
// the wrist, which is what lets the down-scroll gesture hold indefinitely
// without the hand needing to reset position.
function isExtended(lm, wrist, finger) {
  return dist(wrist, lm[finger.tip]) > dist(wrist, lm[finger.pip]) * EXTEND_RATIO;
}

function classifyGesture(lm) {
  const wrist = lm[WRIST];
  const index = isExtended(lm, wrist, FINGERS.index);
  const middle = isExtended(lm, wrist, FINGERS.middle);
  const ring = isExtended(lm, wrist, FINGERS.ring);
  const pinky = isExtended(lm, wrist, FINGERS.pinky);

  if (index && !middle && !ring && !pinky) return 'up';        // ☝️
  if (index && middle && !ring && !pinky) return 'down';        // ✌️
  return 'stop';                                                 // ✊ 🖐 or anything ambiguous
}

function gestureToTargetSpeed(gesture) {
  if (gesture === 'up') return -MAX_SPEED;
  if (gesture === 'down') return MAX_SPEED;
  return 0;
}

// Discoverability nudge: a lot of visitors never notice the small pill button
// tucked in the corner, so we point a handwritten-style arrow at it the first
// time the section becomes visible. It shows once per browser session, and
// disappears for good as soon as the visitor clicks the button or dismisses it.
const HINT_KEY = 'hsc-hint-seen';

export default function HandScrollControl() {
  const { lang } = useLanguage();
  const t = TEXT[lang] || TEXT.en;

  const [supported, setSupported] = useState(true);
  const [status, setStatus] = useState('idle'); // idle | requesting | loading | active | denied | error
  const [gesture, setGesture] = useState('stop'); // 'up' | 'down' | 'stop' - for the UI indicator only
  const [buttonHover, setButtonHover] = useState(false); // collapsed button: icon-only, expands label on hover
  const [showHint, setShowHint] = useState(false);

  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const landmarkerRef = useRef(null);
  const mountedRef = useRef(true);

  const detectRafRef = useRef(null);
  const scrollRafRef = useRef(null);
  const scrollLastTsRef = useRef(null);
  const currentSpeedRef = useRef(0);

  // debounce bookkeeping - refs so per-frame updates don't trigger re-renders
  const candidateGestureRef = useRef('stop');
  const candidateCountRef = useRef(0);
  const committedGestureRef = useRef('stop');

  useEffect(() => {
    const noCamera = !navigator.mediaDevices?.getUserMedia;
    const tooSmallOrTouch = window.innerWidth < 900;
    setSupported(!noCamera && !tooSmallOrTouch);
    mountedRef.current = true;
    return () => { mountedRef.current = false; };
  }, []);

  // Show the "check this feature" hint once, a couple seconds after load, and
  // auto-retire it after a while so it never becomes a permanent annoyance.
  useEffect(() => {
    if (!supported) return;
    let seen = false;
    try { seen = sessionStorage.getItem(HINT_KEY) === '1'; } catch { /* private mode etc */ }
    if (seen) return;

    const showTimer = setTimeout(() => { if (mountedRef.current) setShowHint(true); }, 2200);
    const hideTimer = setTimeout(() => { if (mountedRef.current) setShowHint(false); }, 9500);
    return () => { clearTimeout(showTimer); clearTimeout(hideTimer); };
  }, [supported]);

  const dismissHint = useCallback(() => {
    setShowHint(false);
    try { sessionStorage.setItem(HINT_KEY, '1'); } catch { /* noop */ }
  }, []);

  // quietly warm the model up in the background, well before the visitor ever clicks
  useEffect(() => {
    if (!supported) return;
    preloadHandModelWhenIdle();
  }, [supported]);

  const resetGestureState = useCallback(() => {
    candidateGestureRef.current = 'stop';
    candidateCountRef.current = 0;
    committedGestureRef.current = 'stop';
    currentSpeedRef.current = 0;
    setGesture('stop');
  }, []);

  const commitGesture = useCallback((raw) => {
    if (raw === candidateGestureRef.current) {
      candidateCountRef.current += 1;
    } else {
      candidateGestureRef.current = raw;
      candidateCountRef.current = 1;
    }
    const threshold = raw === 'stop' ? STOP_DEBOUNCE_FRAMES : DEBOUNCE_FRAMES;
    if (candidateCountRef.current >= threshold && committedGestureRef.current !== raw) {
      committedGestureRef.current = raw;
      setGesture(raw);
    }
  }, []);

  // losing hand tracking entirely stops scrolling right away rather than waiting
  // out the debounce window - safer than continuing to scroll blind
  const forceStop = useCallback(() => {
    candidateGestureRef.current = 'stop';
    candidateCountRef.current = DEBOUNCE_FRAMES;
    if (committedGestureRef.current !== 'stop') {
      committedGestureRef.current = 'stop';
      setGesture('stop');
    }
  }, []);

  // stops the camera + both loops for this component instance; deliberately
  // does NOT touch the module-level model, so it stays warm for next time
  const cleanup = useCallback(() => {
    if (detectRafRef.current) cancelAnimationFrame(detectRafRef.current);
    detectRafRef.current = null;
    if (scrollRafRef.current) cancelAnimationFrame(scrollRafRef.current);
    scrollRafRef.current = null;
    scrollLastTsRef.current = null;
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(tr => tr.stop());
      streamRef.current = null;
    }
    landmarkerRef.current = null;
    currentSpeedRef.current = 0;
    // restore CSS smooth-scroll now that we're not driving scrollBy() ourselves
    document.documentElement.style.scrollBehavior = '';
  }, []);

  const detectLoop = useCallback(() => {
    const video = videoRef.current;
    const landmarker = landmarkerRef.current;
    if (!video || !landmarker || video.readyState < 2) {
      detectRafRef.current = requestAnimationFrame(detectLoop);
      return;
    }

    const result = landmarker.detectForVideo(video, performance.now());
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');

    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1); // mirror to match the mirrored video
    }

    if (result.landmarks?.length) {
      const lm = result.landmarks[0];
      commitGesture(classifyGesture(lm));

      if (ctx && canvas) {
        ctx.fillStyle = '#e8ff6e';
        for (const p of lm) {
          ctx.beginPath();
          ctx.arc(p.x * canvas.width, p.y * canvas.height, 3, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.strokeStyle = 'rgba(232,255,110,0.7)';
        ctx.lineWidth = 2;
        for (const [a, b] of HAND_CONNECTIONS) {
          ctx.beginPath();
          ctx.moveTo(lm[a].x * canvas.width, lm[a].y * canvas.height);
          ctx.lineTo(lm[b].x * canvas.width, lm[b].y * canvas.height);
          ctx.stroke();
        }
      }
    } else {
      forceStop();
    }
    if (ctx) ctx.restore();

    detectRafRef.current = requestAnimationFrame(detectLoop);
  }, [commitGesture, forceStop]);

  // decoupled from detectLoop on purpose: this runs a steady 60fps (display
  // refresh rate) regardless of how fast inference is completing, easing the
  // scroll speed toward the current committed gesture using real elapsed
  // time - this is what removes the shake/jump and makes it glide.
  const scrollLoop = useCallback((ts) => {
    if (scrollLastTsRef.current == null) scrollLastTsRef.current = ts;
    const dt = Math.min((ts - scrollLastTsRef.current) / 1000, 0.05); // clamp so a stall doesn't cause a jump
    scrollLastTsRef.current = ts;

    const target = gestureToTargetSpeed(committedGestureRef.current);
    const alpha = 1 - Math.exp(-EASE_RATE * dt);
    currentSpeedRef.current += (target - currentSpeedRef.current) * alpha;

    const delta = currentSpeedRef.current * dt;
    if (Math.abs(delta) > 0.02) window.scrollBy(0, delta);

    scrollRafRef.current = requestAnimationFrame(scrollLoop);
  }, []);

  // pause both loops when the tab is hidden, resume on return
  useEffect(() => {
    const onVis = () => {
      if (document.hidden) {
        if (detectRafRef.current) { cancelAnimationFrame(detectRafRef.current); detectRafRef.current = null; }
        if (scrollRafRef.current) { cancelAnimationFrame(scrollRafRef.current); scrollRafRef.current = null; }
      } else if (status === 'active') {
        if (!detectRafRef.current) detectRafRef.current = requestAnimationFrame(detectLoop);
        if (!scrollRafRef.current) {
          scrollLastTsRef.current = null;
          scrollRafRef.current = requestAnimationFrame(scrollLoop);
        }
      }
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, [status, detectLoop, scrollLoop]);

  useEffect(() => () => cleanup(), [cleanup]);

  const start = useCallback(async () => {
    setStatus('requesting');
    // fire this off now so model loading overlaps with the camera-permission
    // prompt instead of happening after it; if it was already preloaded this
    // just returns the cached instance immediately
    const pendingLandmarker = getOrCreateLandmarker();
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 320, height: 240, facingMode: 'user' },
        audio: false,
      });
      if (!mountedRef.current) { stream.getTracks().forEach(tr => tr.stop()); return; }
      streamRef.current = stream;
      const video = videoRef.current;
      video.srcObject = stream;
      await video.play();

      if (!landmarkerInstance) setStatus('loading'); // only shown if it genuinely isn't warm yet
      const landmarker = await pendingLandmarker;
      if (!mountedRef.current) return; // model stays warm regardless - never closed here

      landmarkerRef.current = landmarker;
      resetGestureState();
      setStatus('active');
      // scrollBy() runs every rAF frame here; CSS `scroll-behavior: smooth`
      // would make each call start a competing animation and cause jank,
      // so switch to instant scrolling for the duration and let our own
      // easing (EASE_RATE) provide the smoothing instead
      document.documentElement.style.scrollBehavior = 'auto';
      detectRafRef.current = requestAnimationFrame(detectLoop);
      scrollLastTsRef.current = null;
      scrollRafRef.current = requestAnimationFrame(scrollLoop);
    } catch (err) {
      cleanup();
      setStatus(err?.name === 'NotAllowedError' ? 'denied' : 'error');
    }
  }, [cleanup, detectLoop, scrollLoop, resetGestureState]);

  const stop = useCallback(() => {
    cleanup();
    setStatus('idle');
    setGesture('stop');
  }, [cleanup]);

  if (!supported) return null;

  const isOpen = status !== 'idle';
  const GestureIcon = gesture === 'up' ? ArrowUp : gesture === 'down' ? ArrowDown : CircleDot;
  const gestureLabel = gesture === 'up' ? t.gestureUp : gesture === 'down' ? t.gestureDown : t.gestureStop;

  return (
    <div style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 200, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.6rem' }}>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            style={{
              width: 200, borderRadius: 8, overflow: 'hidden',
              background: 'var(--surface)', border: '1px solid var(--border-hi)',
              boxShadow: '0 12px 32px rgba(0,0,0,0.4)',
            }}
          >
            <div style={{ position: 'relative', width: '100%', height: 150, background: '#000' }}>
              <video
                ref={videoRef}
                muted
                playsInline
                style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scaleX(-1)', display: (status === 'active') ? 'block' : 'none' }}
              />
              <canvas ref={canvasRef} width={320} height={240} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />

              {(status === 'requesting' || status === 'loading') && (
                <div style={centerOverlay}>
                  <Loader2 size={18} className="spin" style={{ color: 'var(--accent)' }} />
                  <span style={overlayText}>{status === 'requesting' ? t.requesting : t.loading}</span>
                </div>
              )}
              {status === 'denied' && (
                <div style={centerOverlay}>
                  <AlertCircle size={18} style={{ color: 'var(--accent2)' }} />
                  <span style={overlayText}>{t.denied}</span>
                </div>
              )}
              {status === 'error' && (
                <div style={centerOverlay}>
                  <AlertCircle size={18} style={{ color: 'var(--accent2)' }} />
                  <span style={overlayText}>{t.error}</span>
                </div>
              )}

              {status === 'active' && (
                <>
                  <div style={{ position: 'absolute', right: 6, top: 6, bottom: 6, width: 4, borderRadius: 2, background: 'rgba(255,255,255,0.12)' }}>
                    <div style={{
                      position: 'absolute', left: 0, right: 0,
                      top: gesture === 'up' ? '0%' : gesture === 'down' ? '66%' : '33%',
                      height: '33%', borderRadius: 2,
                      background: gesture === 'stop' ? 'var(--txt3)' : 'var(--accent)',
                      transition: 'top 0.15s ease',
                    }} />
                  </div>
                  <div style={{
                    position: 'absolute', left: 6, bottom: 6, display: 'flex', alignItems: 'center', gap: '0.3rem',
                    padding: '0.2rem 0.45rem', borderRadius: 999, background: 'rgba(0,0,0,0.55)',
                    fontFamily: 'var(--mono)', fontSize: '0.62rem', color: gesture === 'stop' ? '#cfcfd4' : 'var(--accent)',
                  }}>
                    <GestureIcon size={11} />
                    {gestureLabel}
                  </div>
                </>
              )}
            </div>

            <div style={{ padding: '0.6rem 0.7rem', fontFamily: 'var(--mono)', fontSize: '0.68rem', color: 'var(--txt2)', lineHeight: 1.5 }}>
              {status === 'active' ? t.hintActive : t.hintPrivacy}{' '}
              <a
                href={SOURCE_URL}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--accent)', textDecoration: 'underline', whiteSpace: 'nowrap' }}
              >
                {t.viewSource}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div style={{ position: 'relative' }}>
        <AnimatePresence>
          {showHint && !isOpen && (
            <motion.div
              className="hsc-hint"
              initial={{ opacity: 0, y: 6, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.9 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              aria-hidden="true"
            >
              <span className="hsc-hint-text">{t.hintPoke}</span>
              <svg className="hsc-hint-arrow" width="46" height="40" viewBox="0 0 46 40" fill="none">
                <motion.path
                  d="M4 3 C 2 16, 14 22, 22 24 S 38 30, 40 36"
                  stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" fill="none"
                  initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                  transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
                />
                <path d="M35 33 L41 37.5 L34.5 39.5" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              </svg>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          onClick={() => { dismissHint(); (isOpen ? stop : start)(); }}
          onMouseEnter={() => setButtonHover(true)}
          onMouseLeave={() => setButtonHover(false)}
          onFocus={() => setButtonHover(true)}
          onBlur={() => setButtonHover(false)}
          whileTap={{ scale: 0.94 }}
          animate={showHint && !isOpen ? { scale: [1, 1.06, 1] } : { scale: 1 }}
          transition={showHint && !isOpen ? { duration: 1.1, repeat: 2, ease: 'easeInOut' } : { duration: 0.15 }}
          title={t.toggleTitle}
          aria-label={isOpen ? t.close : t.toggleTitle}
          style={{
            display: 'flex', alignItems: 'center', gap: isOpen || buttonHover ? '0.5rem' : 0,
            padding: isOpen || buttonHover ? '0.6rem 0.9rem' : '0.6rem',
            borderRadius: 999,
            background: isOpen ? 'var(--surface)' : 'var(--accent)',
            color: isOpen ? 'var(--txt)' : '#0e0e10',
            border: isOpen ? '1px solid var(--border-hi)' : 'none',
            fontFamily: 'var(--mono)', fontSize: '0.7rem', fontWeight: 600,
            cursor: 'pointer', boxShadow: '0 6px 16px rgba(0,0,0,0.25)',
            overflow: 'hidden', transition: 'padding 0.15s ease, gap 0.15s ease',
          }}
        >
          {isOpen ? <X size={14} /> : <Hand size={14} />}
          <span style={{
            display: 'inline-block', whiteSpace: 'nowrap',
            maxWidth: (isOpen || buttonHover) ? 160 : 0,
            opacity: (isOpen || buttonHover) ? 1 : 0,
            transition: 'max-width 0.15s ease, opacity 0.1s ease',
          }}>
            {isOpen ? t.close : t.open}
          </span>
        </motion.button>
      </div>

      <style>{`.spin { animation: hsc-spin 1s linear infinite; } @keyframes hsc-spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

const centerOverlay = {
  position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
  alignItems: 'center', justifyContent: 'center', gap: '0.4rem', padding: '0 0.8rem', textAlign: 'center',
};
const overlayText = { fontFamily: 'var(--mono)', fontSize: '0.65rem', color: 'var(--txt2)' };

// Minimal connections for the MediaPipe 21-point hand model, just enough for a clean skeleton overlay
const HAND_CONNECTIONS = [
  [0,1],[1,2],[2,3],[3,4],
  [0,5],[5,6],[6,7],[7,8],
  [0,9],[9,10],[10,11],[11,12],
  [0,13],[13,14],[14,15],[15,16],
  [0,17],[17,18],[18,19],[19,20],
  [5,9],[9,13],[13,17],
];

const TEXT = {
  en: {
    hintPoke: 'try this!',
    open: 'hand scroll (optional)',
    close: 'close',
    toggleTitle: 'Optional demo: scroll with your hand via webcam',
    requesting: 'requesting camera...',
    loading: 'loading model...',
    denied: 'camera access denied  you can still scroll normally.',
    error: 'could not start  camera may be in use elsewhere.',
    hintActive: '☝️ index finger = scroll up. ✌️ two fingers = scroll down. ✊ fist / 🖐 open palm = stop. everything runs locally  nothing is recorded or uploaded.',
    hintPrivacy: 'optional demo. uses your webcam + an on-device AI model to let you scroll with hand gestures. nothing leaves your browser  normal scrolling always works too.',
    viewSource: '(view source)',
    gestureUp: 'scrolling up',
    gestureDown: 'scrolling down',
    gestureStop: 'not scrolling',
  },
  fr: {
    hintPoke: 'essaie ça !',
    open: 'défilement main (optionnel)',
    close: 'fermer',
    toggleTitle: 'Démo optionnelle : défiler avec la main via la webcam',
    requesting: 'demande d\u2019accès à la caméra...',
    loading: 'chargement du modèle...',
    denied: 'accès caméra refusé  le défilement classique reste disponible.',
    error: 'démarrage impossible  la caméra est peut-être déjà utilisée.',
    hintActive: '☝️ index seul = défiler vers le haut. ✌️ deux doigts = défiler vers le bas. ✊ poing / 🖐 main ouverte = arrêt. tout s\u2019exécute localement.',
    hintPrivacy: 'démo optionnelle. utilise votre webcam et un modèle IA local pour défiler avec des gestes de la main. rien ne quitte votre navigateur  le défilement classique reste toujours disponible.',
    viewSource: '(voir le code)',
    gestureUp: 'défilement haut',
    gestureDown: 'défilement bas',
    gestureStop: 'à l\u2019arrêt',
  },
};
