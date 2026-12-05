import { useContext } from 'react';
import { MotionPreferenceContext } from '../animations/MotionPreferenceContext';
import useMediaQuery from './useMediaQuery';
import { getDeviceProfile } from '../utils/deviceProfile';

// All content and controls remain available without this decorative enhancement.
export default function useEnhancedVisuals() {
  const motion = useContext(MotionPreferenceContext);
  const desktop = useMediaQuery('(min-width: 901px) and (hover: hover) and (pointer: fine)');
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const { mobile, tier } = getDeviceProfile();
  // Phones keep their poster/vector artwork; weak desktops get a lighter scene.
  return motion && desktop && !mobile && !reduced && tier !== 'none';
}
