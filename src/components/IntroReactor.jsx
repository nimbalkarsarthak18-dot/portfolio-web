import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function IntroReactor() {
  const mount = useRef(null);

  useEffect(() => {
    const host = mount.current;
    if (!host) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0.15, 13.5);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);

    const subject = new THREE.Group();
    scene.add(subject);

    const wire = new THREE.MeshBasicMaterial({ color: 0xff315b, wireframe: true, transparent: true, opacity: 0.58 });
    const skin = new THREE.MeshPhysicalMaterial({
      color: 0x250914, metalness: 0.68, roughness: 0.28,
      emissive: 0x9e1236, emissiveIntensity: 0.32,
      transparent: true, opacity: 0.22, side: THREE.DoubleSide
    });

    // Abstract human bust: a holographic identity target, not a photorealistic person.
    const head = new THREE.Mesh(new THREE.IcosahedronGeometry(1.22, 4), skin);
    head.position.y = 1.45;
    head.scale.set(0.78, 1.08, 0.78);
    subject.add(head);
    const headWire = new THREE.Mesh(new THREE.IcosahedronGeometry(1.235, 3), wire);
    headWire.position.copy(head.position);
    headWire.scale.copy(head.scale);
    subject.add(headWire);

    const faceGuide = new THREE.Group();
    faceGuide.position.set(0, 1.42, 0.78);
    subject.add(faceGuide);
    const faceLines = new THREE.Group();
    const guideMat = new THREE.LineBasicMaterial({ color: 0xffa5b5, transparent: true, opacity: 0.52 });
    [-0.43, -0.2, 0.05, 0.3, 0.5].forEach((y, i) => {
      const width = [0.3, 0.48, 0.56, 0.48, 0.3][i];
      const points = [new THREE.Vector3(-width, y, 0), new THREE.Vector3(0, y + (i === 2 ? 0.025 : 0), 0.025), new THREE.Vector3(width, y, 0)];
      faceLines.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), guideMat));
    });
    faceGuide.add(faceLines);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.43, 0.72, 24, 1, true), skin);
    neck.position.y = 0.38;
    subject.add(neck);
    const shoulders = new THREE.Mesh(new THREE.IcosahedronGeometry(1.55, 3), skin);
    shoulders.position.y = -0.72;
    shoulders.scale.set(1.28, 0.72, 0.62);
    subject.add(shoulders);
    const shouldersWire = new THREE.Mesh(new THREE.IcosahedronGeometry(1.57, 2), wire);
    shouldersWire.position.copy(shoulders.position);
    shouldersWire.scale.copy(shoulders.scale);
    subject.add(shouldersWire);

    // Vertical calibration rails and orbital scan rings.
    const hud = new THREE.Group();
    scene.add(hud);
    const ringMaterial = new THREE.MeshBasicMaterial({ color: 0xff4268, transparent: true, opacity: 0.38 });
    const rings = [1.65, 2.05, 2.55, 3.2].map((radius, i) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.009, 6, 180), ringMaterial.clone());
      ring.rotation.set(1.1 + i * 0.2, 0.35 * i, 0.2);
      hud.add(ring);
      return ring;
    });
    const railMat = new THREE.LineBasicMaterial({ color: 0xff6681, transparent: true, opacity: 0.28 });
    [-2.8, 2.8].forEach(x => {
      const rail = new THREE.Line(new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(x, -3.1, 0), new THREE.Vector3(x, 3.3, 0)
      ]), railMat);
      hud.add(rail);
    });

    // Moving horizontal laser sheet scans from head to shoulders.
    const scan = new THREE.Mesh(
      new THREE.PlaneGeometry(5.8, 1.6),
      new THREE.MeshBasicMaterial({ color: 0xff315b, transparent: true, opacity: 0.12, side: THREE.DoubleSide, depthWrite: false })
    );
    scan.rotation.x = -0.12;
    scene.add(scan);
    const scanLine = new THREE.Mesh(
      new THREE.PlaneGeometry(5.8, 0.018),
      new THREE.MeshBasicMaterial({ color: 0xffc0cd, transparent: true, opacity: 0.95, side: THREE.DoubleSide })
    );
    scanLine.rotation.x = -0.12;
    scene.add(scanLine);

    // Dense point cloud around the holographic subject.
    const count = 2600;
    const pointPositions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 2.0 + Math.random() * 3.7;
      pointPositions.set([Math.cos(angle) * radius, (Math.random() - 0.5) * 7, (Math.random() - 0.5) * 3.5], i * 3);
    }
    const pointGeometry = new THREE.BufferGeometry();
    pointGeometry.setAttribute('position', new THREE.BufferAttribute(pointPositions, 3));
    const pointCloud = new THREE.Points(pointGeometry, new THREE.PointsMaterial({
      color: 0xff5475, size: 0.022, transparent: true, opacity: 0.52, depthWrite: false
    }));
    scene.add(pointCloud);

    // Identity lock-on reticle.
    const reticle = new THREE.Group();
    reticle.position.set(0, 1.45, 1.25);
    scene.add(reticle);
    const reticleMat = new THREE.LineBasicMaterial({ color: 0xffa2b4, transparent: true, opacity: 0.68 });
    const corners = [
      [-0.72, 0.9, -0.5, 0.9], [-0.72, 0.9, -0.72, 0.68],
      [0.72, 0.9, 0.5, 0.9], [0.72, 0.9, 0.72, 0.68],
      [-0.72, -0.9, -0.5, -0.9], [-0.72, -0.9, -0.72, -0.68],
      [0.72, -0.9, 0.5, -0.9], [0.72, -0.9, 0.72, -0.68]
    ];
    corners.forEach(([x1,y1,x2,y2]) => reticle.add(new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x1,y1,0),new THREE.Vector3(x2,y2,0)]), reticleMat
    )));

    scene.add(new THREE.AmbientLight(0x986a79, 1.2));
    const key = new THREE.PointLight(0xff1748, 38, 24);
    key.position.set(3, 3, 5);
    const rim = new THREE.PointLight(0x9aa9d0, 26, 22);
    rim.position.set(-4, 1, -3);
    scene.add(key, rim);

    let frame = 0;
    let pointerX = 0, pointerY = 0, targetX = 0, targetY = 0;
    const clock = new THREE.Clock();
    const onPointer = event => {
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
    resize();
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('resize', resize);

    const animate = () => {
      frame = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      pointerX += (targetX - pointerX) * 0.025;
      pointerY += (targetY - pointerY) * 0.025;
      subject.rotation.set(pointerY * 0.09 + Math.sin(t * 0.24) * 0.035, t * 0.09 + pointerX * 0.12, 0);
      subject.scale.setScalar(0.92 + THREE.MathUtils.smoothstep(t, 0.2, 3.5) * 0.08);
      hud.rotation.y = -t * 0.045;
      rings.forEach((ring, i) => { ring.rotation.z += (i % 2 ? -1 : 1) * 0.0018; });
      pointCloud.rotation.y = t * 0.018;
      const scanY = 2.75 - ((t * 0.72) % 5.5);
      scan.position.set(0, scanY, 0.92);
      scanLine.position.set(0, scanY, 1.02);
      scan.material.opacity = 0.07 + (Math.sin(t * 3) + 1) * 0.035;
      key.intensity = 24 + (Math.sin(t * 2.2) + 1) * 9;
      reticle.rotation.z = Math.sin(t * 0.35) * 0.025;
      camera.position.x += (pointerX * 0.38 - camera.position.x) * 0.018;
      camera.position.y += (-pointerY * 0.24 - camera.position.y) * 0.018;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('resize', resize);
      scene.traverse(object => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) (Array.isArray(object.material) ? object.material : [object.material]).forEach(material => material.dispose());
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mount} className="intro-reactor-canvas intro-identity-scan" aria-hidden="true" />;
}
