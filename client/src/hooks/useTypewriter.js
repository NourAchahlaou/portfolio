import { useState, useEffect, useRef } from 'react';

export function useTypewriter(lines, { speed = 36, pauseBetween = 500 } = {}) {
  const [displayed, setDisplayed] = useState([]);
  const [done,      setDone]      = useState(false);
  const stateRef = useRef({ lineIdx: 0, charIdx: 0 });

  useEffect(() => {
    let timer;

    const tick = () => {
      const { lineIdx, charIdx } = stateRef.current;
      if (lineIdx >= lines.length) { setDone(true); return; }

      const line = lines[lineIdx];

      if (charIdx <= line.text.length) {
        setDisplayed(prev => {
          const next = [...prev];
          next[lineIdx] = { ...line, text: line.text.slice(0, charIdx) };
          return next;
        });
        stateRef.current.charIdx += 1;
        timer = setTimeout(tick, charIdx === 0 ? pauseBetween : speed);
      } else {
        stateRef.current = { lineIdx: lineIdx + 1, charIdx: 0 };
        timer = setTimeout(tick, pauseBetween);
      }
    };

    timer = setTimeout(tick, pauseBetween);
    return () => clearTimeout(timer);
  // lines is stable (defined outside component), so this is safe
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { displayed, done };
}
