import { useCallback, useEffect, useRef, useState } from 'react';
import { Ambience } from '../audio/ambience';
import { assetUrl } from '../lib/assets';

/**
 * Music that only starts after the guest taps "Open Invitation" (browser autoplay rules).
 * mode: 'ambience' (built-in generative), 'file' (MP3 from config) or 'none'.
 * Pauses automatically while the tab is hidden.
 */
export function useMusic({ mode, file, volume }) {
  const available = mode === 'ambience' || mode === 'file';
  const [on, setOn] = useState(false);
  const player = useRef(null);

  const getPlayer = useCallback(() => {
    if (player.current) return player.current;
    if (mode === 'ambience') {
      const amb = new Ambience(volume);
      player.current = {
        play: () => amb.start(),
        pause: () => amb.pause(),
        dispose: () => amb.dispose(),
      };
    } else if (mode === 'file') {
      const audio = new Audio(assetUrl(file));
      audio.loop = true;
      audio.volume = Math.max(0, Math.min(1, volume));
      player.current = {
        play: () => audio.play().catch(() => {}),
        pause: () => audio.pause(),
        dispose: () => audio.pause(),
      };
    }
    return player.current;
  }, [mode, file, volume]);

  const setEnabled = useCallback(
    (next) => {
      if (!available) return;
      const p = getPlayer();
      if (next) p.play();
      else p.pause();
      setOn(next);
    },
    [available, getPlayer],
  );

  useEffect(() => {
    if (!on) return undefined;
    const onVis = () => {
      const p = player.current;
      if (!p) return;
      if (document.hidden) p.pause();
      else p.play();
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, [on]);

  useEffect(() => () => player.current && player.current.dispose(), []);

  return { available, on, start: () => setEnabled(true), toggle: () => setEnabled(!on) };
}
