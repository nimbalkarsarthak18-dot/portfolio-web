import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeScene() {
  const mount = useRef(null);
  useEffect(() => {
    const host = mount.current;
    if (!host) return;
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050507, 0.035);
    const camera = new THREE.PerspectiveCamera(42, host.clientWidth / host.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 11);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.setClearColor(0x050507, 0);
    host.appendChild(renderer.domElement);

    const core = new THREE.Group();
    scene.add(core);
    const shell = new THREE.Mesh(
      new THREE.IcosahedronGeometry(2.15, 2),
      new THREE.MeshStandardMaterial({ color: 0x16090d, metalness: .82, roughness: .28, wireframe: true, emissive: 0x650817, emissiveIntensity: .42 })
    );
    core.add(shell);
    const inner = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.48, 3),
      new THREE.MeshStandardMaterial({ color: 0x27080f, metalness: .7, roughness: .22, transparent: true, opacity: .32, wireframe: true })
    );
    core.add(inner);

    const ringMaterial = new THREE.MeshBasicMaterial({ color: 0xff334f, transparent: true, opacity: .56 });
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.75, .009, 8, 180), ringMaterial);
    ring1.rotation.set(.8, .3, .25);
    core.add(ring1);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(3.15, .006, 8, 180), new THREE.MeshBasicMaterial({ color: 0xb4a6ad, transparent: true, opacity: .32 }));
    ring2.rotation.set(1.25, -.55, .8);
    core.add(ring2);

    const nodeGeometry = new THREE.SphereGeometry(.045, 12, 12);
    const nodeMaterial = new THREE.MeshBasicMaterial({ color: 0xff5368 });
    const nodes = [];
    for (let i = 0; i < 34; i++) {
      const a = (i / 34) * Math.PI * 2;
      const b = Math.acos(2 * ((i * .6180339887) % 1) - 1);
      const r = 2.2 + (i % 4) * .25;
      const node = new THREE.Mesh(nodeGeometry, nodeMaterial);
      node.position.set(r * Math.sin(b) * Math.cos(a), r * Math.cos(b), r * Math.sin(b) * Math.sin(a));
      core.add(node);
      nodes.push(node);
    }

    const starCount = 900;
    const positions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      positions[i * 3] = (Math.random() - .5) * 35;
      positions[i * 3 + 1] = (Math.random() - .5) * 25;
      positions[i * 3 + 2] = (Math.random() - .5) * 22 - 4;
    }
    const starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const stars = new THREE.Points(starGeometry, new THREE.PointsMaterial({ color: 0xffb8c0, size: .018, transparent: true, opacity: .62 }));
    scene.add(stars);

    scene.add(new THREE.AmbientLight(0x8b6972, 1.6));
    const redLight = new THREE.PointLight(0xff173b, 85, 18);
    redLight.position.set(3, 2, 5);
    scene.add(redLight);
    const whiteLight = new THREE.PointLight(0x8e9ab5, 34, 15);
    whiteLight.position.set(-4, -2, 1);
    scene.add(whiteLight);

    let pointerX = 0, pointerY = 0, frame = 0;
    const onPointer = (event) => {
      const rect = host.getBoundingClientRect();
      pointerX = ((event.clientX - rect.left) / rect.width - .5) * 2;
      pointerY = ((event.clientY - rect.top) / rect.height - .5) * 2;
    };
    const resize = () => {
      const w = host.clientWidth || 1, h = host.clientHeight || 1;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    host.addEventListener('pointermove', onPointer);
    window.addEventListener('resize', resize);
    const animate = () => {
      frame = requestAnimationFrame(animate);
      core.rotation.y += .0018;
      core.rotation.x += .0007;
      core.rotation.y += pointerX * .0009;
      core.rotation.x += pointerY * .0007;
      ring1.rotation.z += .0015;
      ring2.rotation.y -= .0008;
      stars.rotation.y += .00006;
      renderer.render(scene, camera);
    };
    animate();
    return () => {
      cancelAnimationFrame(frame);
      host.removeEventListener('pointermove', onPointer);
      window.removeEventListener('resize', resize);
      renderer.dispose();
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) (Array.isArray(object.material) ? object.material : [object.material]).forEach((m) => m.dispose());
      });
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
    };
  }, []);
  return <div ref={mount} className="three-scene" aria-label="Interactive 3D animated particle and orbital sculpture" />;
}
