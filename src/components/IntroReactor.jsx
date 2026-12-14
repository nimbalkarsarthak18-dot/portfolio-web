import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function IntroReactor() {
  const mount = useRef(null);

  useEffect(() => {
    const host = mount.current;
    if (!host) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 14);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(host.clientWidth || window.innerWidth, host.clientHeight || window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);

    const root = new THREE.Group();
    scene.add(root);

    // Two interlocking neural hemispheres form an abstract, luminous AI mind.
    const mind = new THREE.Group();
    root.add(mind);
    const hemisphereMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x210711, metalness: 0.72, roughness: 0.25,
      emissive: 0x8d092b, emissiveIntensity: 0.18,
      transparent: true, opacity: 0.42, wireframe: true
    });
    const left = new THREE.Mesh(new THREE.IcosahedronGeometry(1.75, 3), hemisphereMaterial);
    left.scale.set(0.72, 1.08, 0.82);
    left.position.x = -0.64;
    mind.add(left);
    const right = new THREE.Mesh(new THREE.IcosahedronGeometry(1.75, 3), hemisphereMaterial.clone());
    right.scale.set(0.72, 1.08, 0.82);
    right.position.x = 0.64;
    mind.add(right);

    const core = new THREE.Mesh(
      new THREE.SphereGeometry(0.66, 48, 36),
      new THREE.MeshPhysicalMaterial({
        color: 0x17050b, metalness: 0.82, roughness: 0.16,
        emissive: 0xff123f, emissiveIntensity: 0.72,
        clearcoat: 1, clearcoatRoughness: 0.08
      })
    );
    mind.add(core);
    const coreGlow = new THREE.Mesh(
      new THREE.SphereGeometry(0.9, 40, 32),
      new THREE.MeshBasicMaterial({ color: 0xff1748, transparent: true, opacity: 0.12 })
    );
    mind.add(coreGlow);

    // Neural nodes distributed over a pair of brain-like lobes.
    const nodeCount = 620;
    const positions = new Float32Array(nodeCount * 3);
    const colors = new Float32Array(nodeCount * 3);
    const nodeVectors = [];
    const red = new THREE.Color(0xff315b);
    const pale = new THREE.Color(0xffc0ce);
    for (let i = 0; i < nodeCount; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const u = Math.random() * Math.PI * 2;
      const v = Math.acos(2 * Math.random() - 1);
      const x = side * (0.64 + 0.78 * Math.sin(v) * Math.cos(u));
      const y = 1.08 * Math.cos(v);
      const z = 0.82 * Math.sin(v) * Math.sin(u);
      const p = new THREE.Vector3(x, y, z);
      nodeVectors.push(p);
      positions.set([p.x, p.y, p.z], i * 3);
      const c = red.clone().lerp(pale, Math.random() * 0.48);
      colors.set([c.r, c.g, c.b], i * 3);
    }
    const nodeGeometry = new THREE.BufferGeometry();
    nodeGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    nodeGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const nodes = new THREE.Points(nodeGeometry, new THREE.PointsMaterial({
      size: 0.038, vertexColors: true, transparent: true, opacity: 0.2, depthWrite: false
    }));
    mind.add(nodes);

    // Short synaptic connections form a living network across the two lobes.
    const linkPositions = [];
    const linkCount = 260;
    for (let i = 0; i < linkCount; i++) {
      const a = Math.floor(Math.random() * nodeCount);
      let b = Math.floor(Math.random() * nodeCount);
      if (a === b) b = (b + 1) % nodeCount;
      linkPositions.push(nodeVectors[a], nodeVectors[b]);
    }
    const linkGeometry = new THREE.BufferGeometry().setFromPoints(linkPositions.flat());
    const links = new THREE.LineSegments(linkGeometry, new THREE.LineBasicMaterial({
      color: 0xff496b, transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending
    }));
    mind.add(links);

    // Orbital data rings and a rotating geometric containment field.
    const orbit = new THREE.Group();
    root.add(orbit);
    const ringSpecs = [
      [2.55, [0.3, 0.15, 0.12], 0xff315b, 0.55],
      [3.05, [1.15, 0.25, 0.6], 0xff9eaf, 0.28],
      [3.55, [0.62, 1.02, 0.25], 0x9d8b9a, 0.2],
      [2.1, [1.4, 0.5, 0.08], 0xff526f, 0.28]
    ];
    const rings = ringSpecs.map(([radius, rotation, color, opacity]) => {
      const mesh = new THREE.Mesh(
        new THREE.TorusGeometry(radius, 0.012, 8, 220),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity })
      );
      mesh.rotation.set(...rotation);
      orbit.add(mesh);
      return mesh;
    });
    const cage = new THREE.Mesh(
      new THREE.IcosahedronGeometry(4.0, 1),
      new THREE.MeshBasicMaterial({ color: 0xff315b, wireframe: true, transparent: true, opacity: 0.07 })
    );
    root.add(cage);

    // Ambient data particles surrounding the neural core.
    const particleCount = 2100;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 2.4 + Math.random() * 4.2;
      particlePositions[i * 3] = Math.cos(angle) * radius;
      particlePositions[i * 3 + 1] = Math.sin(angle) * radius;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({ color: 0xff5472, size: 0.022, transparent: true, opacity: 0.4, depthWrite: false })
    );
    scene.add(particles);

    // Signal pulses travel along selected neural pathways.
    const pulseCount = 36;
    const pulsePositions = new Float32Array(pulseCount * 3);
    const pulsePairs = Array.from({ length: pulseCount }, () => [
      nodeVectors[Math.floor(Math.random() * nodeCount)],
      nodeVectors[Math.floor(Math.random() * nodeCount)]
    ]);
    const pulseGeometry = new THREE.BufferGeometry();
    pulseGeometry.setAttribute('position', new THREE.BufferAttribute(pulsePositions, 3));
    const pulses = new THREE.Points(pulseGeometry, new THREE.PointsMaterial({
      color: 0xffd4dd, size: 0.075, transparent: true, opacity: 0.95,
      blending: THREE.AdditiveBlending, depthWrite: false
    }));
    mind.add(pulses);

    const halo = new THREE.Mesh(
      new THREE.SphereGeometry(2.25, 40, 32),
      new THREE.MeshBasicMaterial({ color: 0xff1748, transparent: true, opacity: 0.025, side: THREE.BackSide })
    );
    mind.add(halo);

    scene.add(new THREE.AmbientLight(0x8c6875, 1.2));
    const keyLight = new THREE.PointLight(0xff1748, 22, 30);
    keyLight.position.set(2.5, 2.8, 4.5);
    const rimLight = new THREE.PointLight(0x9ba9c9, 25, 24);
    rimLight.position.set(-4, -2, -2);
    const fillLight = new THREE.PointLight(0xff5578, 8, 18);
    fillLight.position.set(0, -4, 3);
    scene.add(keyLight, rimLight, fillLight);

    let frame = 0;
    let pointerX = 0, pointerY = 0, targetX = 0, targetY = 0;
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
      const awakening = THREE.MathUtils.smoothstep(t, 0.2, 3.8);
      pointerX += (targetX - pointerX) * 0.025;
      pointerY += (targetY - pointerY) * 0.025;

      mind.rotation.set(pointerY * 0.08 + Math.sin(t * 0.18) * 0.08, t * 0.12 + pointerX * 0.1, Math.sin(t * 0.13) * 0.05);
      mind.scale.setScalar(0.82 + awakening * 0.18 + Math.sin(t * 1.8) * 0.012);
      left.rotation.y = Math.sin(t * 0.4) * 0.12;
      right.rotation.y = -Math.sin(t * 0.4) * 0.12;
      orbit.rotation.set(Math.sin(t * 0.13) * 0.16, t * 0.06, -t * 0.04);
      rings.forEach((ring, i) => { ring.rotation.z += (i % 2 ? -1 : 1) * 0.0015; });
      cage.rotation.set(t * 0.035, -t * 0.05, t * 0.025);
      particles.rotation.z = t * 0.025;
      particles.rotation.x = Math.sin(t * 0.1) * 0.06;
      links.material.opacity = 0.035 + awakening * 0.2 + (Math.sin(t * 2.4) + 1) * 0.025;
      nodes.material.opacity = 0.12 + awakening * 0.7;
      core.material.emissiveIntensity = 0.25 + awakening * 1.15 + (Math.sin(t * 2.6) + 1) * 0.12;
      coreGlow.material.opacity = 0.04 + awakening * 0.2 + (Math.sin(t * 2.1) + 1) * 0.035;
      halo.material.opacity = 0.012 + awakening * 0.065;
      keyLight.intensity = 10 + awakening * 65 + (Math.sin(t * 2.2) + 1) * 7;
      fillLight.intensity = 5 + awakening * 18;

      const pulseAttr = pulseGeometry.attributes.position;
      for (let i = 0; i < pulseCount; i++) {
        const [a, b] = pulsePairs[i];
        const phase = (t * (0.34 + (i % 5) * 0.045) + i / pulseCount) % 1;
        const p = a.clone().lerp(b, phase);
        pulseAttr.setXYZ(i, p.x, p.y, p.z);
      }
      pulseAttr.needsUpdate = true;

      camera.position.x += (pointerX * 0.42 - camera.position.x) * 0.018;
      camera.position.y += (-pointerY * 0.26 - camera.position.y) * 0.018;
      camera.position.z = 14 - awakening * 0.7 - Math.sin(t * 0.25) * 0.16;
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

  return <div ref={mount} className="intro-reactor-canvas intro-ai-consciousness" aria-hidden="true" />;
}
