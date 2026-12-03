"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import type { RetreatList } from "@/types/retreats.definations";

const PORTAL_WIDTH = 80;
const PORTAL_HEIGHT = 45;
const PORTAL_DISTANCE = 80;

type VoyageWorldProps = {
  retreats: RetreatList[];
};

function curvedPlane(w: number, h: number, bend = 0.06) {
  const geo = new THREE.PlaneGeometry(w, h, 48, 16);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    pos.setZ(i, -Math.pow(x / (w / 2), 2) * w * bend);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

export default function VoyageWorld({ retreats }: VoyageWorldProps) {
  const mount = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mount.current;
    if (!el) return;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x030705);
    scene.fog = new THREE.FogExp2(0x07120d, 0.014);

    const camera = new THREE.PerspectiveCamera(47, 1, 0.1, 800);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    el.appendChild(renderer.domElement);

    const hemi = new THREE.HemisphereLight(0xc4d8cb, 0x07100b, 1.4);
    scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xffdfad, 2.2);
    sun.position.set(30, 45, 20);
    scene.add(sun);
    const emerald = new THREE.PointLight(0x5aa77a, 11, 180);
    emerald.position.set(-15, 8, -180);
    scene.add(emerald);

    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin("anonymous");

    const veilMat = new THREE.MeshBasicMaterial({
      color: 0x0c1a12,
      transparent: true,
      opacity: 0.28,
      side: THREE.DoubleSide,
    });

    function makePortal(url: string, w: number, h: number) {
      const portal = new THREE.Group();
      const tex = loader.load(url);
      tex.colorSpace = THREE.SRGBColorSpace;
      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        side: THREE.DoubleSide,
        toneMapped: false,
        fog: false,
        transparent: true,
        depthTest: false,
        depthWrite: false,
      });
      const m = new THREE.Mesh(curvedPlane(w, h, 0.08), mat);
      portal.add(m);

      // depth frame
      const frameMat = new THREE.MeshBasicMaterial({
        color: 0x07120d,
        transparent: true,
        opacity: 0.7,
        side: THREE.DoubleSide,
        depthTest: false,
        depthWrite: false,
      });
      const frame = new THREE.Mesh(
        new THREE.PlaneGeometry(w + 4, h + 4),
        frameMat,
      );
      frame.position.z = -0.18;
      portal.add(frame);
      m.renderOrder = 2;
      frame.renderOrder = 1;

      // Foreground layers frame each destination.
      const left = new THREE.Mesh(
        new THREE.PlaneGeometry(13, 48),
        veilMat.clone(),
      );
      left.position.set(-33, 0, -10);
      left.rotation.y = 0.16;
      portal.add(left);
      const right = left.clone();
      right.position.set(33, 0, -10);
      right.rotation.y = -0.16;
      portal.add(right);

      scene.add(portal);
      return portal;
    }

    const portalEntries: {
      index: number;
      portal: THREE.Group;
      section: HTMLElement;
    }[] = [];
    retreats.forEach((retreat, index) => {
      const image = retreat.cover_image.trim();
      const section = document.querySelector<HTMLElement>(
        `[data-voyage-retreat-index="${index}"]`,
      );
      if (!image || !section) return;

      const portal = makePortal(image, PORTAL_WIDTH, PORTAL_HEIGHT);
      portal.visible = false;
      portalEntries.push({
        index,
        portal,
        section,
      });
    });

    // reflective "water" strip linking the first chapters
    const waterMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b2c23,
      roughness: 0.18,
      metalness: 0.25,
      clearcoat: 1,
      transparent: true,
      opacity: 0.83,
    });
    const water = new THREE.Mesh(new THREE.PlaneGeometry(90, 260), waterMat);
    water.rotation.x = -Math.PI / 2;
    water.position.set(0, -4, -175);
    scene.add(water);

    // Atmospheric particles/clouds
    const cloudGroup = new THREE.Group();
    scene.add(cloudGroup);
    const cloudMat = new THREE.MeshBasicMaterial({
      color: 0xe8eee8,
      transparent: true,
      opacity: 0.055,
      depthWrite: false,
    });
    for (let i = 0; i < 70; i++) {
      const c = new THREE.Mesh(
        new THREE.PlaneGeometry(
          12 + Math.random() * 26,
          4 + Math.random() * 11,
        ),
        cloudMat.clone(),
      );
      c.position.set(
        (Math.random() - 0.5) * 100,
        4 + Math.random() * 35,
        -15 - Math.random() * 500,
      );
      c.rotation.y = (Math.random() - 0.5) * 0.65;
      cloudGroup.add(c);
    }
    const p = [];
    for (let i = 0; i < 450; i++)
      p.push(
        (Math.random() - 0.5) * 90,
        -1 + Math.random() * 30,
        -10 - Math.random() * 520,
      );
    const pg = new THREE.BufferGeometry();
    pg.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
    const motes = new THREE.Points(
      pg,
      new THREE.PointsMaterial({
        color: 0xc7d9c7,
        size: 0.11,
        transparent: true,
        opacity: 0.42,
      }),
    );
    scene.add(motes);

    // Healing alignment object
    const orb = new THREE.Group();
    orb.position.set(0, 4, -445);
    scene.add(orb);
    const gold = new THREE.MeshPhysicalMaterial({
      color: 0xb18a52,
      metalness: 0.92,
      roughness: 0.13,
      clearcoat: 1,
    });
    const glass = new THREE.MeshPhysicalMaterial({
      color: 0x276a4a,
      transmission: 0.58,
      transparent: true,
      opacity: 0.82,
      roughness: 0.04,
      thickness: 1.3,
    });
    const rings: THREE.Mesh[] = [];
    [8.2, 6.4, 4.8, 3.2].forEach((r, i) => {
      const q = new THREE.Mesh(new THREE.TorusGeometry(r, 0.12, 18, 180), gold);
      q.rotation.set(0.5 + i * 0.4, 0.2 + i * 0.65, 0.15 * i);
      orb.add(q);
      rings.push(q);
    });
    orb.add(new THREE.Mesh(new THREE.IcosahedronGeometry(1.8, 3), glass));

    // Camera path: travel through destinations instead of scrolling past them.
    const curve = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(0, 18, 28),
        new THREE.Vector3(0, 13, -35),
        new THREE.Vector3(0, 7, -82),
        new THREE.Vector3(0, 2, -122),
        new THREE.Vector3(-2, 5, -175),
        new THREE.Vector3(-3, 4, -220),
        new THREE.Vector3(2, 4, -270),
        new THREE.Vector3(4, 4, -320),
        new THREE.Vector3(0, 5, -365),
        new THREE.Vector3(-2, 5, -410),
        new THREE.Vector3(0, 4, -445),
        new THREE.Vector3(0, 4, -475),
        new THREE.Vector3(0, 4, -530),
      ],
      false,
      "catmullrom",
      0.2,
    );

    let target = 0,
      progress = 0,
      mx = 0,
      my = 0,
      activePortalIndex = -1;
    const onScroll = () => {
      const max = Math.max(
        document.documentElement.scrollHeight - innerHeight,
        1,
      );
      target = Math.max(0, Math.min(1, scrollY / max));
      const viewportCenter = innerHeight / 2;
      const activePortal = portalEntries.find(({ section }) => {
        const bounds = section.getBoundingClientRect();
        return bounds.top <= viewportCenter && bounds.bottom >= viewportCenter;
      });
      activePortalIndex = activePortal?.index ?? -1;
      portalEntries.forEach(({ index, portal }) => {
        portal.visible = index === activePortalIndex;
      });
    };
    const onMove = (e: PointerEvent) => {
      mx = e.clientX / innerWidth - 0.5;
      my = e.clientY / innerHeight - 0.5;
    };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("pointermove", onMove, { passive: true });
    onScroll();

    const resize = () => {
      renderer.setSize(el.clientWidth, el.clientHeight, false);
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.updateProjectionMatrix();
      const visibleHeight =
        2 *
        PORTAL_DISTANCE *
        Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      const visibleWidth = visibleHeight * camera.aspect;
      const portalScale = Math.min(
        (visibleHeight * 0.76) / PORTAL_HEIGHT,
        (visibleWidth * 0.9) / PORTAL_WIDTH,
      );
      portalEntries.forEach(({ portal }) => {
        portal.scale.setScalar(portalScale);
      });
      onScroll();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    window.addEventListener("resize", resize);
    resize();

    const clock = new THREE.Clock();
    let raf = 0;
    const tick = () => {
      const t = clock.getElapsedTime();
      progress += (target - progress) * 0.035;
      const u = Math.min(0.998, Math.max(0, progress));
      const pos = curve.getPointAt(u);
      const ahead = curve.getPointAt(Math.min(0.999, u + 0.018));
      camera.position.lerp(pos, 0.12);
      camera.lookAt(
        ahead.clone().add(new THREE.Vector3(mx * 1.8, -my * 1.1, 0)),
      );
      const activePortal = portalEntries.find(
        ({ index }) => index === activePortalIndex,
      );
      if (activePortal) {
        const direction = camera.getWorldDirection(new THREE.Vector3());
        activePortal.portal.position
          .copy(camera.position)
          .addScaledVector(direction, PORTAL_DISTANCE);
        activePortal.portal.quaternion.copy(camera.quaternion);
      }

      water.position.x = Math.sin(t * 0.18) * 0.28;
      cloudGroup.children.forEach((c, i) => {
        c.position.x += Math.sin(t * 0.12 + i * 0.4) * 0.003;
      });
      motes.rotation.y = t * 0.0022;

      // Healing orb alignment
      const align = Math.max(0, Math.min(1, (progress - 0.73) / 0.12));
      rings.forEach((q, i) => {
        const tx = (1 - align) * (0.5 + i * 0.4);
        const ty = (1 - align) * (0.2 + i * 0.65);
        q.rotation.x += (tx - q.rotation.x) * 0.03;
        q.rotation.y += (ty - q.rotation.y) * 0.03;
        q.rotation.z += 0.001 * (i + 1) * (i % 2 ? 1 : -1);
      });
      orb.rotation.y = Math.sin(t * 0.2) * 0.08;

      // Gradually warm and open world near arrival
      if (progress > 0.82) {
        const q = Math.min(1, (progress - 0.82) / 0.13);
        scene.fog!.color.lerpColors(
          new THREE.Color(0x07120d),
          new THREE.Color(0x5f725d),
          q,
        );
        renderer.toneMappingExposure = 1 + q * 0.4;
      } else {
        scene.fog!.color.set(0x07120d);
        renderer.toneMappingExposure = 1.0;
      }
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", resize);
      removeEventListener("scroll", onScroll);
      removeEventListener("pointermove", onMove);
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [retreats]);

  return <div className="voyage-world" data-voyage-world ref={mount} />;
}
