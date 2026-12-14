import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeScene() {
  const mount = useRef(null);

  useEffect(() => {
    const host = mount.current;
    if (!host) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050507, 0.024);

    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 120);
    camera.position.set(0, 0, 12);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.65));
    renderer.setSize(host.clientWidth || window.innerWidth, host.clientHeight || window.innerHeight);
    renderer.setClearColor(0x050507, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);

    // The sculpture is deliberately offset so it frames the portfolio copy.
    const universe = new THREE.Group();
    universe.position.set(2.25, 0.05, 0);
    scene.add(universe);

    const core = new THREE.Group();
    universe.add(core);

    const outerGeometry = new THREE.IcosahedronGeometry(2.05, 2);
    const outer = new THREE.Mesh(
      outerGeometry,
      new THREE.MeshPhysicalMaterial({
        color: 0x220812,
        metalness: 0.92,
        roughness: 0.2,
        wireframe: true,
        emissive: 0x8c0927,
        emissiveIntensity: 0.42,
        transparent: true,
        opacity: 0.82
      })
    );
    core.add(outer);

    const inner = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.35, 2),
      new THREE.MeshBasicMaterial({
        color: 0xff3158,
        wireframe: true,
        transparent: true,
        opacity: 0.17
      })
    );
    core.add(inner);

    const crystal = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.82, 1),
      new THREE.MeshPhysicalMaterial({
        color: 0x4d0b20,
        metalness: 0.82,
        roughness: 0.12,
        transmission: 0.12,
        emissive: 0x3c0615,
        emissiveIntensity: 0.8,
        transparent: true,
        opacity: 0.8
      })
    );
    core.add(crystal);

    const edgeLines = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(2.35, 1)),
      new THREE.LineBasicMaterial({ color: 0xff7890, transparent: true, opacity: 0.22 })
    );
    core.add(edgeLines);

    const orbitGroup = new THREE.Group();
    universe.add(orbitGroup);
    const makeRing = (radius, tube, color, opacity, rotation) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(radius, tube, 8, 220),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity })
      );
      ring.rotation.set(rotation[0], rotation[1], rotation[2]);
      orbitGroup.add(ring);
      return ring;
    };
    const rings = [
      makeRing(2.8, 0.012, 0xff3158, 0.72, [0.8, 0.25, 0.2]),
      makeRing(3.35, 0.007, 0xd8c4cc, 0.3, [1.28, -0.55, 0.75]),
      makeRing(2.45, 0.006, 0xff8297, 0.42, [0.25, 1.12, -0.45])
    ];

    const knot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(3.65, 0.012, 240, 8, 2, 5),
      new THREE.MeshBasicMaterial({ color: 0xff496a, transparent: true, opacity: 0.27 })
    );
    knot.rotation.set(0.9, 0.25, 0.4);
    universe.add(knot);

    // Orbital beacons and fine connecting filaments.
    const beaconGroup = new THREE.Group();
    universe.add(beaconGroup);
    const beaconGeometry = new THREE.SphereGeometry(0.035, 12, 12);
    const beaconMaterial = new THREE.MeshBasicMaterial({ color: 0xff8ca0 });
    const beaconPositions = [];
    for (let i = 0; i < 64; i++) {
      const y = 1 - (i / 63) * 2;
      const radius = Math.sqrt(1 - y * y);
      const angle = i * Math.PI * (3 - Math.sqrt(5));
      const r = 2.15 + (i % 5) * 0.18;
      const point = new THREE.Vector3(
        Math.cos(angle) * radius * r,
        y * r,
        Math.sin(angle) * radius * r
      );
      beaconPositions.push(point);
      const beacon = new THREE.Mesh(beaconGeometry, beaconMaterial);
      beacon.position.copy(point);
      beaconGroup.add(beacon);
    }
    const filamentPositions = [];
    for (let i = 0; i < beaconPositions.length; i++) {
      const a = beaconPositions[i];
      const b = beaconPositions[(i + 7) % beaconPositions.length];
      filamentPositions.push(a.x, a.y, a.z, b.x, b.y, b.z);
    }
    const filamentGeometry = new THREE.BufferGeometry();
    filamentGeometry.setAttribute('position', new THREE.Float32BufferAttribute(filamentPositions, 3));
    const filaments = new THREE.LineSegments(
      filamentGeometry,
      new THREE.LineBasicMaterial({ color: 0xff4767, transparent: true, opacity: 0.13 })
    );
    beaconGroup.add(filaments);

    // Deep-field particle cloud.
    const starCount = 1500;
    const starPositions = new Float32Array(starCount * 3);
    const starSizes = new Float32Array(starCount);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 46;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 30;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 34 - 5;
      starSizes[i] = 0.45 + Math.random() * 1.2;
    }
    const starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeometry.setAttribute('aSize', new THREE.BufferAttribute(starSizes, 1));
    const stars = new THREE.Points(
      starGeometry,
      new THREE.PointsMaterial({
        color: 0xffc0ca,
        size: 0.025,
        transparent: true,
        opacity: 0.7,
        sizeAttenuation: true
      })
    );
    scene.add(stars);

    const ambient = new THREE.AmbientLight(0x92717d, 1.45);
    const redLight = new THREE.PointLight(0xff1748, 105, 22);
    redLight.position.set(3.5, 2.8, 5);
    const rimLight = new THREE.PointLight(0x8c9ab9, 48, 19);
    rimLight.position.set(-4, -2.5, 2);
    const topLight = new THREE.PointLight(0xff5a79, 28, 13);
    topLight.position.set(0, 5, -2);
    scene.add(ambient, redLight, rimLight, topLight);

    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;
    let frame = 0;
    const clock = new THREE.Clock();

    const onPointer = (event) => {
      targetX = (event.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      targetY = (event.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };
    const onLeave = () => { targetX = 0; targetY = 0; };
    const resize = () => {
      const width = host.clientWidth || window.innerWidth || 1;
      const height = host.clientHeight || window.innerHeight || 1;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.65));
      renderer.setSize(width, height);
    };

    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('pointerleave', onLeave);
    window.addEventListener('resize', resize);

    const animate = () => {
      frame = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      pointerX += (targetX - pointerX) * 0.025;
      pointerY += (targetY - pointerY) * 0.025;

      core.rotation.y = elapsed * 0.13 + pointerX * 0.12;
      core.rotation.x = Math.sin(elapsed * 0.22) * 0.12 + pointerY * 0.08;
      inner.rotation.y = -elapsed * 0.19;
      inner.rotation.x = elapsed * 0.1;
      crystal.rotation.set(elapsed * 0.17, elapsed * 0.24, elapsed * 0.11);
      edgeLines.rotation.y = -elapsed * 0.055;
      orbitGroup.rotation.y = elapsed * 0.075;
      orbitGroup.rotation.x = Math.sin(elapsed * 0.12) * 0.08;
      knot.rotation.z = elapsed * 0.045;
      beaconGroup.rotation.y = -elapsed * 0.065;
      stars.rotation.y = elapsed * 0.006;
      const pulse = 1 + Math.sin(elapsed * 1.35) * 0.018;
      core.scale.setScalar(pulse);
      redLight.intensity = 92 + Math.sin(elapsed * 1.8) * 15;

      // Gentle camera parallax gives the scene depth without fighting page scroll.
      camera.position.x += ((pointerX * 0.38) - camera.position.x) * 0.018;
      camera.position.y += ((-pointerY * 0.24) - camera.position.y) * 0.018;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('pointerleave', onLeave);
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

  return <div ref={mount} className="three-scene" aria-label="Interactive 3D crystalline orbital sculpture with particle field" />;
}
