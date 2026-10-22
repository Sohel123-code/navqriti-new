import { useEffect, useRef } from "react";
import * as THREE from "three";
import { warpFragmentShader } from "../../three/shaders/quantumLiquid";
import { liquidPresets } from "../../data/liquidPresets";
import useSceneReady from "../../hooks/useSceneReady";

export default function LiquidBackground({ preset = "Prism", palette = "brand", motionEnabled }) {
  const ref = useRef(null);
  const playback = useRef(motionEnabled);
  const wake = useRef(null);
  useEffect(() => { playback.current = motionEnabled; wake.current?.(); }, [motionEnabled]);
  const ready = useSceneReady(ref, 160);
  useEffect(() => {
    if (!ready) return;
    const host = ref.current, config = liquidPresets[preset] || liquidPresets.Prism;
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: "low-power" }); } catch { return; }
    renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 700 ? 1 : 1.25));
    const color = hex => new THREE.Vector4(...hex.slice(1).match(/../g).map(value => parseInt(value, 16) / 255), 1);
    const colors = palette === "reference" && preset === "Plasma" ? ["#b566ff", "#000000", "#000000"] : config.colors;
    const uniforms = {
      u_time: { value: config.offset / 12 }, u_pixelRatio: { value: renderer.getPixelRatio() }, u_resolution: { value: new THREE.Vector2() },
      u_scale: { value: config.scale }, u_rotation: { value: config.rotation * Math.PI / 180 },
      u_color1: { value: color(colors[0]) }, u_color2: { value: color(colors[1]) }, u_color3: { value: color(colors[2]) },
      u_proportion: { value: config.proportion / 100 }, u_softness: { value: config.softness / 100 }, u_distortion: { value: config.distortion / 50 },
      u_swirl: { value: config.swirl / 100 }, u_swirlIterations: { value: config.iterations }, u_shapeScale: { value: config.shapeSize / 100 }, u_shape: { value: config.shape },
    };
    const scene = new THREE.Scene(), camera = new THREE.Camera();
    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, uniforms, fragmentShader: warpFragmentShader, vertexShader: "precision highp float; in vec3 position; void main(){gl_Position=vec4(position,1.0);}" });
    scene.add(new THREE.Mesh(geometry, material)); host.appendChild(renderer.domElement);
    let frame = 0, last = 0, visible = false, disposed = false, lost = false;
    const render = () => { if (!lost) renderer.render(scene, camera); };
    const resize = () => { renderer.setSize(Math.max(1, host.clientWidth), Math.max(1, host.clientHeight)); renderer.getDrawingBufferSize(uniforms.u_resolution.value); render(); };
    function animate(now) {
      frame = 0;
      if (disposed || !visible || document.hidden || !playback.current || lost) return;
      if (now - last >= 32) { uniforms.u_time.value += Math.min((now - last) / 1000, .05) * .24; last = now; render(); }
      frame = requestAnimationFrame(animate);
    }
    const schedule = () => { if (!frame && visible && !document.hidden && playback.current && !lost) { last = performance.now(); frame = requestAnimationFrame(animate); } };
    wake.current = schedule;
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) schedule(); else { cancelAnimationFrame(frame); frame = 0; } }); observer.observe(host);
    const sizing = new ResizeObserver(resize); sizing.observe(host);
    const contextLost = event => { event.preventDefault(); lost = true; cancelAnimationFrame(frame); frame = 0; delete host.dataset.ready; };
    const contextRestored = () => { lost = false; resize(); host.dataset.ready = "true"; schedule(); };
    renderer.domElement.addEventListener("webglcontextlost", contextLost); renderer.domElement.addEventListener("webglcontextrestored", contextRestored);
    document.addEventListener("visibilitychange", schedule);
    resize(); host.dataset.ready = "true";
    return () => { disposed = true; wake.current = null; cancelAnimationFrame(frame); observer.disconnect(); sizing.disconnect(); document.removeEventListener("visibilitychange", schedule); renderer.domElement.removeEventListener("webglcontextlost", contextLost); renderer.domElement.removeEventListener("webglcontextrestored", contextRestored); geometry.dispose(); material.dispose(); renderer.dispose(); renderer.domElement.remove(); delete host.dataset.ready; };
  }, [ready, preset, palette]);
  return <div ref={ref} className="off-liquid-canvas" data-preset={preset} aria-hidden="true" />;
}
