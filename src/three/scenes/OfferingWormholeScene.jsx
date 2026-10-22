import { useEffect, useRef } from "react";
import * as THREE from "three";

// Adapted from the supplied Wormhole: travel along a curved, gridded Three.js
// tube. Short runway, capped resolution, visibility pause and full GPU cleanup.
export default function OfferingWormholeScene({ progress }) {
  const ref = useRef(null);
  useEffect(() => {
    const host = ref.current;
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false }); } catch { return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    host.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050505, .075);
    const camera = new THREE.PerspectiveCamera(60, 1, .1, 70);
    const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(1.5, 2, -10), new THREE.Vector3(-2, -1, -20), new THREE.Vector3(1, -2.5, -30), new THREE.Vector3(0, 0, -45)]);
    const canvas = document.createElement("canvas"); canvas.width = canvas.height = 256;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#050505"; ctx.fillRect(0, 0, 256, 256); ctx.strokeStyle = "#626967"; ctx.lineWidth = 1;
    for (let i = 0; i <= 256; i += 32) { ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 256); ctx.moveTo(0, i); ctx.lineTo(256, i); ctx.stroke(); }
    const texture = new THREE.CanvasTexture(canvas); texture.wrapS = texture.wrapT = THREE.RepeatWrapping; texture.repeat.set(12, 4);
    const geometry = new THREE.TubeGeometry(curve, 100, 2.8, 16, false);
    const material = new THREE.MeshBasicMaterial({ map: texture, side: THREE.BackSide });
    scene.add(new THREE.Mesh(geometry, material));
    let frame = 0, visible = false, current = progress.current, last = 0;
    const render = time => {
      frame = 0;
      if (!visible || document.hidden) return;
      const delta = Math.min((time - last) / 1000 || .016, .05); last = time;
      current += (progress.current - current) * (1 - Math.exp(-delta * 9));
      const position = current * .94;
      camera.position.copy(curve.getPointAt(position)); camera.lookAt(curve.getPointAt(Math.min(position + .035, 1)));
      texture.offset.x += delta * .018; texture.offset.y = current * 2;
      renderer.render(scene, camera); frame = requestAnimationFrame(render);
    };
    const schedule = () => { if (!frame && visible && !document.hidden) frame = requestAnimationFrame(render); };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; schedule(); }); observer.observe(host);
    const resize = new ResizeObserver(() => { const { width, height } = host.getBoundingClientRect(); camera.aspect = width / Math.max(height, 1); camera.updateProjectionMatrix(); renderer.setSize(width, height); schedule(); }); resize.observe(host);
    document.addEventListener("visibilitychange", schedule);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); resize.disconnect(); document.removeEventListener("visibilitychange", schedule); geometry.dispose(); material.dispose(); texture.dispose(); renderer.dispose(); renderer.domElement.remove(); };
  }, [progress]);
  return <div className="off-wormhole-canvas" ref={ref} aria-hidden="true" />;
}
