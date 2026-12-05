import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion';
import { weddingConfig as config } from './config/weddingConfig';
import assets from './config/assets.generated.json';
import { SCENES } from './scenes';
import { useOrientation } from './hooks/useOrientation';
import { usePreloader } from './hooks/usePreloader';
import { useTimeline } from './hooks/useTimeline';
import { useMusic } from './hooks/useMusic';
import { usePointer } from './hooks/usePointer';
import { useKeyboard } from './hooks/useKeyboard';
import { assetUrl } from './lib/assets';
import { MotionCtx } from './components/MotionContext';
import { Intro } from './components/Intro';
import { Controls } from './components/Controls';

const SCENE_LIST = SCENES.map((s) => ({ ...s, duration: Number(config.timings[s.id]) || 0 }));
const DURATIONS = SCENE_LIST.map((s) => s.duration);

export default function App() {
  const { orientation, viewport } = useOrientation();
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState('intro');
  const [nonce, setNonce] = useState(0);

  const urls = useMemo(() => {
    const key = orientation === 'portrait' ? 'port' : 'land';
    return [
      ...SCENE_LIST.map((s) => assetUrl(assets.scenes[s.id][key])),
      ...Object.values(assets.sprites).map((s) => assetUrl(s.src)),
    ];
  }, [orientation]);
  const preload = usePreloader(urls);
  const [loadedOnce, setLoadedOnce] = useState(false);
  if (preload.done && !loadedOnce) setLoadedOnce(true);

  const showing = phase === 'show';
  const timeline = useTimeline(DURATIONS, { running: showing });
  const music = useMusic(config.music);
  const pointer = usePointer(showing && !reduced);

  const replay = () => {
    setNonce((n) => n + 1);
    timeline.replay();
  };
  useKeyboard(showing, { timeline, music, replay });

  const open = () => {
    setPhase('show');
    if (music.available) music.start();
  };

  useEffect(() => {
    document.title = `${config.bride.name} & ${config.groom.name} — Wedding Invitation`;
  }, []);

  const scene = SCENE_LIST[timeline.index];
  const ctx = useMemo(
    () => ({ pointer, reduced: Boolean(reduced), paused: timeline.paused }),
    [pointer, reduced, timeline.paused],
  );

  return (
    <MotionConfig reducedMotion="user">
      <MotionCtx.Provider value={ctx}>
        <main
          className={`stage${timeline.paused ? ' is-paused' : ''}${reduced ? ' is-reduced' : ''}`}
        >
          {showing && (
            <AnimatePresence initial={false}>
              <motion.section
                key={`${scene.id}-${nonce}`}
                className="scene"
                aria-label={scene.title}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 1.4, delay: 0.25 } }}
                transition={{ duration: 1.4, ease: 'easeInOut' }}
              >
                <scene.Component
                  asset={assets.scenes[scene.id]}
                  sprites={assets.sprites}
                  config={config}
                  orientation={orientation}
                  viewport={viewport}
                  duration={scene.duration || 14}
                  alt={scene.title}
                  onReplay={replay}
                />
              </motion.section>
            </AnimatePresence>
          )}
          <p className="sr-only" aria-live="polite">
            {showing ? `Scene ${timeline.index + 1} of ${SCENE_LIST.length}: ${scene.title}` : ''}
          </p>
          <AnimatePresence>
            {!showing && (
              <Intro
                key="intro"
                progress={loadedOnce ? 1 : preload.progress}
                ready={loadedOnce}
                onOpen={open}
                bride={config.bride.name}
                groom={config.groom.name}
              />
            )}
          </AnimatePresence>
          {showing && <Controls scenes={SCENE_LIST} timeline={timeline} music={music} />}
        </main>
      </MotionCtx.Provider>
    </MotionConfig>
  );
}
