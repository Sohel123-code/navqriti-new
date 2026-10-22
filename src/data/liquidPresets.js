// Parameters from the supplied AnimatedLiquidBackground. Custom brand colors;
// its five non-lava presets retain their original shape, distortion and swirl.
export const liquidPresets = {
  Prism: { rotation: -50, proportion: 1, scale: .01, distortion: 0, swirl: 50, iterations: 16, softness: 47, offset: -299, shape: 0, shapeSize: 45, colors: ["#050505", "#7c3aed", "#06b6d4"] },
  Plasma: { rotation: 0, proportion: 63, scale: .75, distortion: 5, swirl: 61, iterations: 5, softness: 100, offset: -168, shape: 0, shapeSize: 28, colors: ["#7c3aed", "#050505", "#06b6d4"] },
  Pulse: { rotation: -167, proportion: 92, scale: 0, distortion: 54, swirl: 75, iterations: 3, softness: 28, offset: -813, shape: 0, shapeSize: 79, colors: ["#06b6d4", "#050505", "#7c3aed"] },
  Vortex: { rotation: 50, proportion: 41, scale: .4, distortion: 0, swirl: 100, iterations: 3, softness: 5, offset: -744, shape: 1, shapeSize: 80, colors: ["#050505", "#7c3aed", "#06b6d4"] },
  Mist: { rotation: 0, proportion: 33, scale: .48, distortion: 4, swirl: 65, iterations: 5, softness: 100, offset: -235, shape: 2, shapeSize: 48, colors: ["#050505", "#06b6d4", "#7c3aed"] },
};
