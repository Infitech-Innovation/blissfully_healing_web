"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform float uTime;
  uniform float uMobile;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0)), f.x), f.y);
  }
  void main() {
    float x = (vUv.x - mix(0.55, 0.58, uMobile)) / mix(0.43, 0.40, uMobile);
    float edge = smoothstep(0.0, 0.12, x) * (1.0 - smoothstep(0.85, 1.0, x));
    float y = 1.0 - vUv.y;
    // Fixed stream channels give the water a downward direction instead of
    // moving the whole surface from side to side.
    float channels = pow(noise(vec2(x * 32.0, 0.5)), 1.7);
    float threads = pow(noise(vec2(x * 120.0, 2.0)), 3.0);
    float falling = noise(vec2(x * 50.0, y * 18.0 - uTime * 3.0));
    float droplets = noise(vec2(x * 100.0, y * 42.0 - uTime * 4.5));
    float highlights = channels * smoothstep(0.3, 0.8, falling) + threads * smoothstep(0.5, 0.85, droplets);
    float density = 0.04 + channels * 0.16 + highlights * 0.42;
    float spray = smoothstep(0.78, 0.98, y) * noise(vec2(x * 18.0, y * 28.0 - uTime));
    vec3 water = mix(vec3(0.23, 0.63, 0.87), vec3(0.88, 0.97, 1.0), clamp(highlights + spray * 0.4, 0.0, 1.0));
    gl_FragColor = vec4(water, edge * clamp(density + spray * 0.18, 0.0, 0.65));
  }
`;

export default function Waterfall() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: "low-power" });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 2);
    camera.position.z = 1;
    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: { uTime: { value: 0 }, uMobile: { value: 0 } },
      transparent: true,
      depthWrite: false,
    });
    const surface = new THREE.Mesh(geometry, material);
    scene.add(surface);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let visible = true;
    let lastTime = 0;
    const render = (time: number) => {
      frame = 0;
      if (!visible || document.hidden) return;
      if (!reducedMotion.matches) {
        if (lastTime) material.uniforms.uTime.value += Math.min((time - lastTime) / 1000, 0.05);
        lastTime = time;
      }
      renderer.render(scene, camera);
      if (!reducedMotion.matches) frame = requestAnimationFrame(render);
    };
    const schedule = () => {
      lastTime = 0;
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(render);
    };
    const resize = () => {
      const { width, height } = container.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      material.uniforms.uMobile.value = width <= 850 ? 1 : 0;
      schedule();
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
      else if (frame) { cancelAnimationFrame(frame); frame = 0; }
    });
    intersectionObserver.observe(container);
    document.addEventListener("visibilitychange", schedule);
    reducedMotion.addEventListener("change", schedule);
    resize();

    return () => {
      if (frame) cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", schedule);
      reducedMotion.removeEventListener("change", schedule);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={containerRef} className="purity-waterfallCanvas" aria-hidden="true" />;
}
