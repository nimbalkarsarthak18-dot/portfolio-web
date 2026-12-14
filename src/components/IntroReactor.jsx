import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function IntroReactor() {
  const mount = useRef(null);

  useEffect(() => {
    const host = mount.current;
    if (!host) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, 1, 0.1, 100);
    camera.position.set(0, 0, 13.5);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(host.clientWidth || window.innerWidth, host.clientHeight || window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);

    const world = new THREE.Group();
    scene.add(world);

    // Dormant metallic heart: the inner core brightens as the reactor awakens.
    const heart = new THREE.Group();
    world.add(heart);
    const core = new THREE.Mesh(
      new THREE.SphereGeometry(1.18, 64, 48),
      new THREE.MeshPhysicalMaterial({
        color: 0x17060c, metalness: 0.92, roughness: 0.19,
        emissive: 0x8f0929, emissiveIntensity: 0.08,
        clearcoat: 1, clearcoatRoughness: 0.12
      })
    );
    heart.add(core);

    const innerGlow = new THREE.Mesh(
      new THREE.SphereGeometry(0.83, 48, 36),
      new THREE.MeshBasicMaterial({ color: 0xff173f, transparent: true, opacity: 0.08 })
    );
    heart.add(innerGlow);

    const cage = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.72, 2),
      new THREE.MeshPhysicalMaterial({
        color: 0x5a1025, metalness: 0.88, roughness: 0.16,
        wireframe: true, emissive: 0xe30d3b, emissiveIntensity: 0.18,
        transparent: true, opacity: 0.55
      })
    );
    heart.add(cage);

    const innerCage = new THREE.Mesh(
      new THREE.OctahedronGeometry(1.38, 1),
      new THREE.MeshBasicMaterial({ color: 0xff6b82, wireframe: true, transparent: true, opacity: 0.16 })
    );
    heart.add(innerCage);

    // Three gyroscopic rings frame the core like a contained energy field.
    const gyros = new THREE.Group();
    world.add(gyros);
    const gyroSpecs = [
      [2.55, 0.018, 0xff3157, 0.72, [0.25, 0.15, 0.1]],
      [3.05, 0.012, 0xff9aaa, 0.38, [1.12, 0.22, 0.62]],
      [3.55, 0.009, 0x9c8e9b, 0.25, [0.58, 1.05, 0.28]],
      [2.08, 0.01, 0xff526f, 0.34, [1.42, 0.55, 0.08]]
    ];
    const rings = gyroSpecs.map(([radius, tube, color, opacity, rotation]) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(radius, tube, 8, 220),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity })
      );
      ring.rotation.set(...rotation);
      gyros.add(ring);
      return ring;
    });

    const energyLoop = new THREE.Mesh(
      new THREE.TorusKnotGeometry(2.05, 0.012, 260, 8, 3, 7),
      new THREE.MeshBasicMaterial({ color: 0xff3157, transparent: true, opacity: 0.26 })
    );
    energyLoop.rotation.set(0.7, 0.25, 0.45);
    world.add(energyLoop);

    // Radial filaments converge on the core, then flare outward on activation.
    const filaments = new THREE.Group();
    world.add(filaments);
    const filamentLines = [];
    for (let i = 0; i < 44; i++) {
      const a = (i / 44) * Math.PI * 2;
      const bend = (Math.random() - 0.5) * 0.7;
      const points = [
        new THREE.Vector3(Math.cos(a) * 4.9, Math.sin(a) * 4.9, (Math.random() - 0.5) * 2.8),
        new THREE.Vector3(Math.cos(a + bend) * 3.1, Math.sin(a + bend) * 3.1, (Math.random() - 0.5) * 1.8),
        new THREE.Vector3(Math.cos(a - bend * 0.3) * 1.3, Math.sin(a - bend * 0.3) * 1.3, (Math.random() - 0.5) * 0.8)
      ];
      const line = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(points),
        new THREE.LineBasicMaterial({ color: i % 3 ? 0xff4567 : 0xffc0ca, transparent: true, opacity: 0.08 })
      );
      filaments.add(line);
      filamentLines.push(line);
    }

    // A dense halo of sparks orbits the reactor.
    const sparkCount = 2300;
    const sparkPositions = new Float32Array(sparkCount * 3);
    const sparkColors = new Float32Array(sparkCount * 3);
    const red = new THREE.Color(0xff244d);
    const pale = new THREE.Color(0xffc1cc);
    for (let i = 0; i < sparkCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 2.25 + Math.random() * 3.25;
      sparkPositions[i * 3] = Math.cos(angle) * radius;
      sparkPositions[i * 3 + 1] = Math.sin(angle) * radius;
      sparkPositions[i * 3 + 2] = (Math.random() - 0.5) * 8;
      const c = red.clone().lerp(pale, Math.random() * 0.55);
      sparkColors[i * 3] = c.r;
      sparkColors[i * 3 + 1] = c.g;
      sparkColors[i * 3 + 2] = c.b;
    }
    const sparkGeometry = new THREE.BufferGeometry();
    sparkGeometry.setAttribute('position', new THREE.BufferAttribute(sparkPositions, 3));
    sparkGeometry.setAttribute('color', new THREE.BufferAttribute(sparkColors, 3));
    const sparks = new THREE.Points(
      sparkGeometry,
      new THREE.PointsMaterial({ size: 0.032, vertexColors: true, transparent: true, opacity: 0.48, depthWrite: false })
    );
    scene.add(sparks);

    const halo = new THREE.Mesh(
      new THREE.SphereGeometry(2.15, 40, 32),
      new THREE.MeshBasicMaterial({ color: 0xff143e, transparent: true, opacity: 0.025, side: THREE.BackSide })
    );
    heart.add(halo);

    scene.add(new THREE.AmbientLight(0x92717b, 1.0));
    const keyLight = new THREE.PointLight(0xff1647, 14, 28);
    keyLight.position.set(2.5, 2.8, 4.5);
    const rimLight = new THREE.PointLight(0x9aa9c7, 28, 22);
    rimLight.position.set(-4, -2, -1);
    const underLight = new THREE.PointLight(0xff365e, 8, 16);
    underLight.position.set(0, -4, 3);
    scene.add(keyLight, rimLight, underLight);

    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;
    const clock = new THREE.Clock();
    const onPointer = (event) => {
      targetX = (event.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      targetY = (event.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };
    const resize = () => {
      const w = host.clientWidth || window.innerWidth || 1;
      const h = host.clientHeight || window.innerHeight || 1;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('resize', resize);

    const animate = () => {
      frame = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const activation = THREE.MathUtils.smoothstep(t, 0.35, 3.0);
      const pulse = 1 + Math.pow(Math.max(0, Math.sin((t - 2.5) * 2.1)), 8) * 0.12;
      pointerX += (targetX - pointerX) * 0.025;
      pointerY += (targetY - pointerY) * 0.025;

      heart.rotation.set(t * 0.12 + pointerY * 0.08, t * 0.19 + pointerX * 0.1, t * 0.07);
      heart.scale.setScalar((0.92 + activation * 0.08) * pulse);
      cage.rotation.set(-t * 0.17, t * 0.24, t * 0.12);
      innerCage.rotation.set(t * 0.29, -t * 0.2, t * 0.33);
      gyros.rotation.set(Math.sin(t * 0.14) * 0.16, t * 0.07, -t * 0.045);
      rings.forEach((ring, i) => { ring.rotation.z += (i % 2 ? -1 : 1) * (0.001 + activation * 0.0015); });
      energyLoop.rotation.y = t * 0.1;
      energyLoop.rotation.z = t * 0.055;
      filaments.rotation.z = -t * 0.035;
      filamentLines.forEach((line, i) => {
        line.material.opacity = 0.035 + activation * (0.12 + (i % 5) * 0.012);
      });
      sparks.rotation.z = t * (0.018 + activation * 0.035);
      sparks.rotation.x = Math.sin(t * 0.12) * 0.08;
      innerGlow.material.opacity = 0.04 + activation * 0.3 + Math.max(0, Math.sin(t * 2.1)) * 0.07;
      core.material.emissiveIntensity = 0.06 + activation * 0.72 + Math.max(0, Math.sin(t * 2.1)) * 0.16;
      halo.material.opacity = 0.015 + activation * 0.075;
      keyLight.intensity = 10 + activation * 76 + Math.max(0, Math.sin(t * 2.1)) * 18;
      underLight.intensity = 5 + activation * 22;
      camera.position.x += (pointerX * 0.38 - camera.position.x) * 0.018;
      camera.position.y += (-pointerY * 0.24 - camera.position.y) * 0.018;
      camera.position.z = 13.5 - activation * 0.65 - Math.sin(t * 0.28) * 0.18;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('resize', resize);
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mount} className="intro-reactor-canvas intro-energy-core" aria-hidden="true" />;
}
