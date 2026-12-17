import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import type { SculptureProps } from "./sculptureModule";
import { homeSculpturePoster } from "./sculpturePolicy";

// A constructed annulus: individual milled sectors, fasteners, inset rails,
// section grids and drafting planes. Dimensions are shared by the still/motion study.
export default function EngineeringSculptureScene({ motion = false, closeup = false, choreography = false }: SculptureProps) {
  const host = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const [userPaused, setUserPaused] = useState(false);

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    if (new URLSearchParams(window.location.search).get("renderer") === "poster") {
      element.dataset.render = "poster";
      return;
    }
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    } catch {
      element.dataset.render = "unavailable";
      return;
    }
    renderer.setClearColor(0xf8f1e7, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    element.appendChild(renderer.domElement);
    renderer.domElement.setAttribute("aria-hidden", "true");

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-6, 6, 5, -5, 0.1, 100);
    camera.position.set(9.5, 9.2, 14.5);
    camera.lookAt(0, 0.55, 0);
    camera.up.set(0.22, 1, 0);
    camera.lookAt(0, 0.55, 0);

    scene.add(new THREE.AmbientLight(0xfff7ea, 1.7));
    const key = new THREE.DirectionalLight(0xfff5e5, 3.0);
    key.position.set(-5, 12, 8);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.camera.left = -7;
    key.shadow.camera.right = 7;
    key.shadow.camera.top = 7;
    key.shadow.camera.bottom = -7;
    key.shadow.normalBias = 0.025;
    key.shadow.bias = -0.0003;
    key.shadow.radius = 4;
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xffffff, 1.2);
    rim.position.set(5, 4, -8);
    scene.add(rim);

    const sculpture = new THREE.Group();
    sculpture.rotation.z = 0.12;
    sculpture.rotation.x = 0.06;
    scene.add(sculpture);
    const construction = new THREE.Group();
    sculpture.add(construction);
    const orange = new THREE.MeshStandardMaterial({ color: 0xff6500, roughness: 0.53, metalness: 0.17 });
    const cream = new THREE.MeshStandardMaterial({ color: 0xe4d9c6, roughness: 0.8, metalness: 0.1 });
    const white = new THREE.MeshStandardMaterial({ color: 0xeee3d0, roughness: 0.65, metalness: 0.08 });
    const black = new THREE.MeshStandardMaterial({ color: 0x39342d, roughness: 0.58, metalness: 0.22 });
    const metal = new THREE.MeshStandardMaterial({ color: 0x8b8070, roughness: 0.38, metalness: 0.65 });
    const ink = new THREE.LineBasicMaterial({ color: 0x4b443a, transparent: true, opacity: 0.64 });
    const pale = new THREE.LineBasicMaterial({ color: 0x655f52, transparent: true, opacity: 0.25 });
    const orangeLine = new THREE.LineBasicMaterial({ color: 0xff5900, transparent: true, opacity: 0.94 });
    // Scene-owned hardware geometry: identical parts share buffers, never shapes
    // or transforms. Cleanup disposes each geometry once, including shared parts.
    const boltGeometry = new THREE.CylinderGeometry(0.027, 0.027, 0.018, 8);
    const slotGeometry = new THREE.BoxGeometry(0.1, 0.008, 0.012);
    const anchorGeometry = new THREE.SphereGeometry(0.025, 8, 8);

    function line(points: THREE.Vector3[], material = pale, parent: THREE.Object3D = construction) {
      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      const object = new THREE.Line(geometry, material);
      parent.add(object);
      return object;
    }
    function circle(radius: number, y: number, material = pale, parent: THREE.Object3D = construction) {
      return line(Array.from({ length: 161 }, (_, i) => {
        const a = i / 160 * Math.PI * 2;
        return new THREE.Vector3(Math.cos(a) * radius, y, Math.sin(a) * radius);
      }), material, parent);
    }
    const outer = 3.12;
    const inner = 2.13;
    const bottom = 0.42;
    const thickness = 0.52;
    const ring = new THREE.Group();
    construction.add(ring);
    for (let i = 0; i < 56; i++) {
      const a = i / 56 * Math.PI * 2;
      const b = (i + 1) / 56 * Math.PI * 2 - 0.012;
      const shape = new THREE.Shape();
      shape.moveTo(Math.cos(a) * inner, Math.sin(a) * inner);
      shape.absarc(0, 0, outer, a, b, false);
      shape.lineTo(Math.cos(b) * inner, Math.sin(b) * inner);
      shape.absarc(0, 0, inner, b, a, true);
      shape.closePath();
      const geometry = new THREE.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: true, bevelSize: 0.014, bevelThickness: 0.014, bevelSegments: 1, curveSegments: 5, steps: 1 });
      geometry.rotateX(-Math.PI / 2);
      geometry.translate(0, bottom, 0);
      const color = (i >= 4 && i <= 15) || (i >= 31 && i <= 40) ? orange : (i >= 19 && i <= 24) || i >= 48 ? black : i % 3 === 0 ? cream : white;
      const sector = new THREE.Mesh(geometry, color);
      sector.castShadow = true;
      sector.receiveShadow = true;
      ring.add(sector);
      ring.add(new THREE.LineSegments(new THREE.EdgesGeometry(geometry, 23), ink));
      // Recessed engineering marks on every second sector, not a smooth torus.
      if (i % 2 === 0) {
        const mid = (a + b) / 2;
        const bolt = new THREE.Mesh(boltGeometry, metal);
        bolt.position.set(Math.cos(mid) * 2.93, bottom + thickness + 0.022, Math.sin(mid) * 2.93);
        ring.add(bolt);
        const slot = new THREE.Mesh(slotGeometry, black);
        slot.position.copy(bolt.position).add(new THREE.Vector3(0, 0.015, 0));
        slot.rotation.y = -mid;
        ring.add(slot);
      }
    }
    for (const radius of [inner - 0.06, inner + 0.09, outer - 0.12, outer + 0.04]) {
      circle(radius, bottom + thickness + 0.028, pale, ring);
      circle(radius, bottom - 0.015, pale, ring);
    }
    // Precision radial and circular construction mesh around the physical object.
    for (const r of [1.2, 1.7, 2.15, 2.65, 3.15, 3.6, 4.1]) circle(r, 0.16);
    for (let i = 0; i < 64; i++) {
      const a = i / 64 * Math.PI * 2;
      const p = (r: number, y = 0.16) => new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r);
      line([p(0.85), p(4.2)]);
      line([p(4.2), p(4.29)], ink);
      if (i % 8 === 0) {
        line([p(3.65, -0.25), p(3.65, 2.1)], pale);
        const anchor = new THREE.Mesh(anchorGeometry, black);
        anchor.position.copy(p(3.65));
        construction.add(anchor);
      }
    }
    // Two intersecting vertical section planes, with fine drafting grids.
    for (let i = -7; i <= 7; i++) {
      const n = i * 0.39;
      line([new THREE.Vector3(n, -0.55, -0.8), new THREE.Vector3(n, 3.6, -0.8)]);
      line([new THREE.Vector3(-2.75, (i + 7) * 0.295 - 0.55, -0.8), new THREE.Vector3(2.75, (i + 7) * 0.295 - 0.55, -0.8)]);
      line([new THREE.Vector3(0.65, -0.65, n), new THREE.Vector3(0.65, 2.15, n)]);
      line([new THREE.Vector3(0.65, (i + 7) * 0.2 - 0.65, -2.75), new THREE.Vector3(0.65, (i + 7) * 0.2 - 0.65, 2.75)]);
    }
    const orbit = new THREE.Group();
    orbit.rotation.set(0.47, 0.1, 0.54);
    orbit.position.y = 0.78;
    sculpture.add(orbit);
    circle(4.65, 0, orangeLine, orbit);
    const fineOrbit = circle(4.05, 0, pale, sculpture);
    fineOrbit.rotation.z = -0.65;
    fineOrbit.position.y = 0.65;
    const orbs: THREE.Mesh[] = [];
    const orbSpecs = [
      { a: 0.3, r: 4.65, size: 0.13, material: orange },
      { a: 2.9, r: 4.65, size: 0.24, material: cream },
      { a: 4.55, r: 3.85, size: 0.39, material: white },
    ];
    orbSpecs.forEach(({ a, r, size, material }) => {
      const sphere = new THREE.Mesh(new THREE.SphereGeometry(size, 40, 24), material);
      sphere.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
      sphere.castShadow = true;
      orbit.add(sphere);
      const equator = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(Array.from({ length: 65 }, (_, i) => new THREE.Vector3(Math.cos(i / 64 * Math.PI * 2) * size * 1.005, 0, Math.sin(i / 64 * Math.PI * 2) * size * 1.005))), pale);
      sphere.add(equator);
      orbs.push(sphere);
    });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(35, 35), new THREE.ShadowMaterial({ color: 0x655849, opacity: 0.07 }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.82;
    floor.receiveShadow = true;
    scene.add(floor);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const homepage = element.closest<HTMLElement>(".homepage-viewport");
    let sceneProgress = Number(homepage?.dataset.position ?? 0);
    let horizontal = homepage?.dataset.layout === "horizontal";
    let contextAvailable = true;
    const pose = { orbit: 0, plane: 0, orb: 0 };
    function render() {
      if (!contextAvailable) return;
      const exit = choreography && horizontal && !reduced.matches ? Math.min(1, sceneProgress) : 0;
      orbit.rotation.y = pose.orbit + exit * 0.18;
      construction.rotation.y = pose.plane - exit * 0.025;
      orbs[2].position.y = pose.orb + exit * 0.035;
      renderer.render(scene, camera);
      element!.dataset.render = "ready";
    }
    function resize() {
      const width = element!.clientWidth;
      const height = element!.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height);
      const halfHeight = closeup ? 4.45 : 5.12;
      const aspect = width / height;
      camera.left = -halfHeight * aspect;
      camera.right = halfHeight * aspect;
      camera.top = halfHeight;
      camera.bottom = -halfHeight;
      camera.updateProjectionMatrix();
      render();
    }
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    resize();
    const timeline = gsap.timeline({ paused: true, repeat: -1, yoyo: true, onUpdate: render });
    timeline.to(pose, { orbit: 0.42, duration: 6, ease: "sine.inOut" }, 0);
    timeline.to(pose, { plane: -0.055, duration: 6, ease: "sine.inOut" }, 0);
    timeline.to(pose, { orb: 0.16, duration: 3, repeat: 1, yoyo: true, ease: "sine.inOut" }, 0);
    let intersecting = element.getBoundingClientRect().right > 0 && element.getBoundingClientRect().left < innerWidth;
    const updateMotion = () => {
      const state = !motion || reduced.matches || (choreography && !horizontal) ? "static"
        : !contextAvailable ? "context-lost"
        : document.hidden ? "hidden"
        : document.querySelector(".entrance-gate, .route-transition[data-active='true']") ? "covered"
        : !intersecting || (choreography && sceneProgress >= 0.98) ? "offscreen"
        : paused.current ? "paused" : "playing";
      const previous = element.dataset.motion;
      element.dataset.motion = state;
      if (state === "playing") { if (timeline.paused()) timeline.play(); }
      else {
        timeline.pause();
        if (state === "static" && previous !== state && contextAvailable) {
          timeline.progress(0).pause();
          pose.orbit = 0; pose.plane = 0; pose.orb = 0;
          render();
        }
      }
    };
    const progressChanged = (event: Event) => {
      const detail = (event as CustomEvent<{ position: number; horizontal: boolean }>).detail;
      sceneProgress = detail.position;
      horizontal = detail.horizontal;
      updateMotion();
    };
    const visible = new IntersectionObserver(([entry]) => { intersecting = entry.isIntersecting; updateMotion(); });
    visible.observe(element);
    const entrance = new MutationObserver(updateMotion);
    const exhibition = document.getElementById("exhibition-root");
    if (exhibition) entrance.observe(exhibition, { childList: true });
    element.addEventListener("exhibition:home-progress", progressChanged);
    element.addEventListener("exhibition:motion-policy", updateMotion);
    updateMotion();
    const lostContext = (event: Event) => {
      event.preventDefault();
      contextAvailable = false;
      element.dataset.render = "unavailable";
      updateMotion();
    };
    const restoredContext = () => { contextAvailable = true; render(); updateMotion(); };
    renderer.domElement.addEventListener("webglcontextlost", lostContext);
    renderer.domElement.addEventListener("webglcontextrestored", restoredContext);
    reduced.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateMotion);
    document.addEventListener("exhibition:route-transition", updateMotion);
    return () => {
      observer.disconnect();
      visible.disconnect();
      entrance.disconnect();
      timeline.kill();
      element.removeEventListener("exhibition:home-progress", progressChanged);
      element.removeEventListener("exhibition:motion-policy", updateMotion);
      renderer.domElement.removeEventListener("webglcontextlost", lostContext);
      renderer.domElement.removeEventListener("webglcontextrestored", restoredContext);
      reduced.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateMotion);
      document.removeEventListener("exhibition:route-transition", updateMotion);
      const materials = new Set<THREE.Material>();
      const geometries = new Set<THREE.BufferGeometry>();
      scene.traverse((object) => {
        const mesh = object as THREE.Mesh;
        if (mesh.geometry) geometries.add(mesh.geometry);
        if (mesh.material) (Array.isArray(mesh.material) ? mesh.material : [mesh.material]).forEach((m) => materials.add(m));
      });
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());
      key.shadow.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, [motion, closeup, choreography]);

  return <><div ref={host} className="engineering-scene" role="img" aria-label="Segmented orange, ivory and charcoal engineering annulus, surrounded by intersecting drafting grids and orbital spheres"><img className="sculpture-poster" src={closeup ? "/exhibition/sculpture-poster.png" : homeSculpturePoster} alt="" aria-hidden="true" /><span className="artwork-fallback">Engineering study / 001</span></div>{choreography && motion && <button type="button" className="sculpture-motion-toggle" aria-pressed={userPaused} onClick={() => { paused.current = !paused.current; setUserPaused(paused.current); host.current?.dispatchEvent(new Event("exhibition:motion-policy")); }}>{userPaused ? "Resume artwork" : "Pause artwork"}</button>}</>;
}
