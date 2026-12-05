import { createContext, useContext } from 'react';

/** Shared animation state: pointer parallax values, reduced-motion flag, pause flag. */
export const MotionCtx = createContext({ pointer: null, reduced: false, paused: false });
export const useMotionCtx = () => useContext(MotionCtx);
