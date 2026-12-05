import { useEffect, useRef } from "react";
import * as THREE from "three";
import { aiCapabilities } from "../../data/aiCapabilities";
import { getSceneBudget } from "../../utils/deviceProfile";
import createRenderLoop from "../../utils/renderLoop";

// Subdivided image panels bow towards the camera, matching the reference ribbon.
export default function CapabilityRibbonScene({ playhead, moving }) {
  const root = useRef(null);
  const settings = useRef({ moving });
  useEffect(() => { settings.current = { moving }; }, [moving]);
  useEffect(() => {
    const host = root.current;
    const budget = getSceneBudget();
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: budget.antialias, alpha: true, powerPreference: "low-power" }); } catch { return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, budget.dpr));
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, .1, 30);
    camera.position.z = 8;
    const width = 2.45, height = 2.8, pitch = 2.57;
    const geometry = new THREE.PlaneGeometry(width, height, budget.segments, Math.max(2, Math.round(budget.segments / 10)));
    const textures = [];
    const materials = [];
    const panels = [];
    const loader = new THREE.TextureLoader();
    let disposed = false, loaded = 0, ready = false, dirty = true, last = 0, time = 0;
    let visible = true, current = playhead.current, pointer = 0, tilt = 0;
    const wrap = value => ((value % aiCapabilities.length) + aiCapabilities.length) % aiCapabilities.length;
    aiCapabilities.forEach(item => {
      const texture = loader.load(item.image, () => {
        if (disposed) { texture.dispose(); return; }
        loaded += 1; dirty = true;
        if (loaded === aiCapabilities.length) ready = true;
      });
      texture.colorSpace = THREE.SRGBColorSpace;
      textures.push(texture);
    });
    for (let index = 0; index < 9; index++) {
      const material = new THREE.ShaderMaterial({
        uniforms: { uMap: { value: textures[0] }, uOffset: { value: 0 }, uHalfWidth: { value: 6 }, uTilt: { value: 0 }, uCrop: { value: new THREE.Vector2(1, 1) } },
        vertexShader: `varying vec2 vUv; uniform float uOffset; uniform float uHalfWidth; uniform float uTilt;
          void main(){vUv=uv;vec3 p=position;p.x+=uOffset;float bend=pow(p.x/uHalfWidth,2.);
          p.y*=1.+bend*.6;p.y+=uTilt*p.x*.07;p.z+=bend*1.6;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
        fragmentShader: `varying vec2 vUv; uniform sampler2D uMap; uniform vec2 uCrop;
          void main(){vec2 uv=(vUv-.5)*uCrop+.5;gl_FragColor=texture2D(uMap,uv);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          }`,
      });
      const panel = new THREE.Mesh(geometry, material);
      panel.frustumCulled = false;
      scene.add(panel); materials.push(material); panels.push(panel);
    }
    const resize = () => {
      const w = host.clientWidth, h = host.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix();
      const halfWidth = Math.tan(THREE.MathUtils.degToRad(20)) * 8 * camera.aspect;
      materials.forEach(material => { material.uniforms.uHalfWidth.value = halfWidth; }); dirty = true;
    };
    const observer = new ResizeObserver(resize); observer.observe(host);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      dirty = true;
      loop.setVisible(visible);
    });
    intersection.observe(host);
    const onPointer = event => { const bounds = host.getBoundingClientRect(); pointer = (event.clientY - bounds.top) / bounds.height - .5; };
    const leave = () => { pointer = 0; };
    host.parentElement.addEventListener("pointermove", onPointer);
    host.parentElement.addEventListener("pointerleave", leave);
    const draw = now => {
      const dt = Math.min((now - last) / 1000, .04); last = now;
      if (!visible || document.hidden || !ready) return;
      const { moving: animate } = settings.current;
      const target = playhead.current;
      if (!dirty && !animate && Math.abs(current - target) < .0001 && Math.abs(tilt) < .0001) return;
      if (animate) time += dt;
      current = THREE.MathUtils.damp(current, target, 4.2, dt);
      tilt = THREE.MathUtils.damp(tilt, animate ? pointer : 0, 4, dt);
      const center = Math.round(current);
      panels.forEach((panel, index) => {
        const slot = center + index - 4;
        const material = panel.material, texture = textures[wrap(slot)], source = texture.image;
        material.uniforms.uOffset.value = (slot - current) * pitch;
        material.uniforms.uMap.value = texture;
        material.uniforms.uTilt.value = tilt + (animate ? Math.sin(time * .45) * .06 : 0);
        if (source) {
          const ratio = (source.width / source.height) / (width / height);
          material.uniforms.uCrop.value.set(ratio > 1 ? 1 / ratio : 1, ratio < 1 ? ratio : 1);
        }
        // Keep distant repeated panels from crossing behind the camera.
        panel.visible = Math.abs(material.uniforms.uOffset.value) < material.uniforms.uHalfWidth.value * 1.45 + width;
      });
      renderer.render(scene, camera); host.dataset.ready = "true"; dirty = false;
    };
    resize(); const loop = createRenderLoop(draw, { maxFps: budget.maxFps });
    const parent = host.parentElement;
    return () => {
      disposed = true; loop.dispose(); observer.disconnect(); intersection.disconnect();
      parent.removeEventListener("pointermove", onPointer); parent.removeEventListener("pointerleave", leave);
      geometry.dispose(); materials.forEach(material => material.dispose()); textures.forEach(texture => texture.dispose());
      renderer.dispose(); renderer.domElement.remove();
    };
  }, [playhead]);
  return <div className="capability-ribbon-webgl" ref={root} aria-hidden="true" />;
}
