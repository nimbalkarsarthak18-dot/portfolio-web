import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function IntroReactor() {
  const mount = useRef(null);

  useEffect(() => {
    const host = mount.current;
    if (!host) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 100);
    camera.position.set(0, 0, 12);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(host.clientWidth || window.innerWidth, host.clientHeight || window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);

    const reactor = new THREE.Group();
    scene.add(reactor);

    // A dimensional portal made from nested, independently animated rings.
    const portal = new THREE.Group();
    reactor.add(portal);
    const ringSpecs = [
      [3.9, 0.018, 0xff3158, 0.78, [0.15, 0.15, 0.1]],
      [3.35, 0.012, 0xff8da2, 0.48, [1.05, 0.2, 0.55]],
      [4.45, 0.009, 0xb8a3ad, 0.28, [0.5, 1.1, 0.25]],
      [2.85, 0.009, 0xff496b, 0.42, [1.4, 0.6, 0.1]]
    ];
    const rings = ringSpecs.map(([radius, tube, color, opacity, rotation]) => {
      const mesh = new THREE.Mesh(
        new THREE.TorusGeometry(radius, tube, 8, 240),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity })
      );
      mesh.rotation.set(...rotation);
      portal.add(mesh);
      return mesh;
    });

    const core = new THREE.Group();
    reactor.add(core);
    const outer = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.65, 2),
      new THREE.MeshPhysicalMaterial({
        color: 0x360b19, metalness: 0.9, roughness: 0.16,
        wireframe: true, emissive: 0x9c092e, emissiveIntensity: 0.55,
        transparent: true, opacity: 0.82
      })
    );
    core.add(outer);

    const inner = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.92, 1),
      new THREE.MeshPhysicalMaterial({
        color: 0xff4568, metalness: 0.8, roughness: 0.12,
        wireframe: true, emissive: 0x700c27, emissiveIntensity: 0.8,
        transparent: true, opacity: 0.48
      })
    );
    core.add(inner);

    const monolith = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.53, 0),
      new THREE.MeshStandardMaterial({
        color: 0x21050e, metalness: 0.95, roughness: 0.1,
        emissive: 0xff173f, emissiveIntensity: 0.35
      })
    );
    core.add(monolith);

    const knot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(2.35, 0.012, 260, 8, 2, 5),
      new THREE.MeshBasicMaterial({ color: 0xff6680, transparent: true, opacity: 0.4 })
    );
    knot.rotation.set(0.8, 0.2, 0.4);
    reactor.add(knot);

    // A spiral of luminous particles creates a fly-through tunnel.
    const count = 1900;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const near = new THREE.Color(0xff3158);
    const far = new THREE.Color(0xffc1cc);
    for (let i = 0; i < count; i++) {
      const t = i / count;
      const angle = t * Math.PI * 32;
      const radius = 2.2 + (i % 11) * 0.16;
      positions[i * 3] = Math.cos(angle) * radius + (Math.random() - 0.5) * 0.5;
      positions[i * 3 + 1] = Math.sin(angle) * radius + (Math.random() - 0.5) * 0.5;
      positions[i * 3 + 2] = (t - 0.5) * 28;
      const c = near.clone().lerp(far, Math.random() * 0.6);
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({
        size: 0.035, vertexColors: true, transparent: true,
        opacity: 0.82, depthWrite: false, sizeAttenuation: true
      })
    );
    scene.add(particles);

    const rays = new THREE.Group();
    scene.add(rays);
    for (let i = 0; i < 18; i++) {
      const angle = (i / 18) * Math.PI * 2;
      const points = [
        new THREE.Vector3(Math.cos(angle) * 4.8, Math.sin(angle) * 4.8, -5),
        new THREE.Vector3(Math.cos(angle) * 2.8, Math.sin(angle) * 2.8, 1.5)
      ];
      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      rays.add(new THREE.Line(
        geometry,
        new THREE.LineBasicMaterial({ color: 0xff4565, transparent: true, opacity: 0.18 })
      ));
    }

    scene.add(new THREE.AmbientLight(0x98717c, 1.3));
    const key = new THREE.PointLight(0xff1748, 100, 24);
    key.position.set(2, 3, 5);
    const rim = new THREE.PointLight(0x8c9ab9, 45, 18);
    rim.position.set(-4, -2, 1);
    scene.add(key, rim);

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
      pointerX += (targetX - pointerX) * 0.025;
      pointerY += (targetY - pointerY) * 0.025;
      core.rotation.set(t * 0.18 + pointerY * 0.08, t * 0.24 + pointerX * 0.1, t * 0.08);
      inner.rotation.set(-t * 0.28, t * 0.36, t * 0.2);
      monolith.rotation.set(t * 0.32, -t * 0.24, t * 0.16);
      portal.rotation.set(Math.sin(t * 0.12) * 0.12, t * 0.09, -t * 0.035);
      rings.forEach((ring, i) => { ring.rotation.z += (i % 2 ? -1 : 1) * 0.0018; });
      knot.rotation.y = t * 0.08;
      knot.rotation.z = t * 0.045;
      particles.rotation.z = t * 0.025;
      particles.position.z = Math.sin(t * 0.25) * 0.5;
      camera.position.x += (pointerX * 0.32 - camera.position.x) * 0.018;
      camera.position.y += (-pointerY * 0.2 - camera.position.y) * 0.018;
      camera.position.z = 12 - Math.sin(t * 0.3) * 0.35;
      camera.lookAt(0, 0, 0);
      const pulse = 1 + Math.sin(t * 1.5) * 0.025;
      reactor.scale.setScalar(pulse);
      key.intensity = 88 + Math.sin(t * 1.8) * 18;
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

  return <div ref={mount} className="intro-reactor-canvas" aria-hidden="true" />;
}
