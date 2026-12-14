import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function IntroReactor() {
  const mount = useRef(null);

  useEffect(() => {
    const host = mount.current;
    if (!host) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0.1, 12.8);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);

    const processor = new THREE.Group();
    scene.add(processor);

    const red = new THREE.MeshStandardMaterial({ color: 0x260713, metalness: 0.88, roughness: 0.24, emissive: 0x65051e, emissiveIntensity: 0.45 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x080a12, metalness: 0.92, roughness: 0.3 });
    const edge = new THREE.LineBasicMaterial({ color: 0xff315b, transparent: true, opacity: 0.8 });
    const glow = new THREE.MeshBasicMaterial({ color: 0xff315b, transparent: true, opacity: 0.65 });
    const coreGlow = new THREE.MeshBasicMaterial({ color: 0xff8da5, transparent: true, opacity: 0.9 });

    // Layered processor package and illuminated silicon core.
    const base = new THREE.Mesh(new THREE.BoxGeometry(3.25, 3.25, 0.42), dark);
    processor.add(base);
    const baseEdges = new THREE.LineSegments(new THREE.EdgesGeometry(base.geometry), edge);
    baseEdges.position.copy(base.position);
    processor.add(baseEdges);

    const substrate = new THREE.Mesh(new THREE.BoxGeometry(2.72, 2.72, 0.28), red);
    substrate.position.z = 0.34;
    processor.add(substrate);
    const substrateEdges = new THREE.LineSegments(new THREE.EdgesGeometry(substrate.geometry), edge);
    substrateEdges.position.copy(substrate.position);
    processor.add(substrateEdges);

    const chip = new THREE.Mesh(new THREE.BoxGeometry(1.62, 1.62, 0.42), dark);
    chip.position.z = 0.72;
    processor.add(chip);
    const chipEdges = new THREE.LineSegments(new THREE.EdgesGeometry(chip.geometry), new THREE.LineBasicMaterial({ color: 0xff7892, transparent: true, opacity: 0.95 }));
    chipEdges.position.copy(chip.position);
    processor.add(chipEdges);

    const core = new THREE.Mesh(new THREE.BoxGeometry(1.08, 1.08, 0.12), glow);
    core.position.z = 0.99;
    processor.add(core);
    const coreInner = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.72, 0.14), coreGlow);
    coreInner.position.z = 1.08;
    processor.add(coreInner);

    // Circuit traces radiate from the processor package toward glowing contact nodes.
    const traces = [];
    const nodes = [];
    const directions = [];
    for (let side = 0; side < 4; side++) {
      for (let i = 0; i < 9; i++) {
        const offset = (i - 4) * 0.27;
        const start = 1.42;
        const end = 2.65 + (i % 3) * 0.24;
        let pts;
        if (side === 0) pts = [[offset,start],[offset,end],[offset + (i%2 ? 0.18 : -0.18),end + 0.22]];
        if (side === 1) pts = [[offset,-start],[offset,-end],[offset + (i%2 ? 0.18 : -0.18),-end - 0.22]];
        if (side === 2) pts = [[start,offset],[end,offset],[end + 0.22,offset + (i%2 ? 0.18 : -0.18)]];
        if (side === 3) pts = [[-start,offset],[-end,offset],[-end - 0.22,offset + (i%2 ? 0.18 : -0.18)]];
        const points = pts.map(([x,y]) => new THREE.Vector3(x,y,0.16));
        const geometry = new THREE.BufferGeometry().setFromPoints(points);
        const line = new THREE.Line(geometry, new THREE.LineBasicMaterial({ color: 0xff315b, transparent: true, opacity: 0.12 }));
        processor.add(line);
        traces.push(line);
        const node = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), glow.clone());
        node.position.copy(points[points.length - 1]);
        processor.add(node);
        nodes.push(node);
        directions.push((side + i / 9) / 4);
      }
    }

    // Processor pins and four rotating diagnostic rings.
    const pins = [];
    for (let i = 0; i < 20; i++) {
      const p = (i - 9.5) * 0.14;
      [[p,1.72],[p,-1.72],[1.72,p],[-1.72,p]].forEach(([x,y]) => {
        const pin = new THREE.Mesh(new THREE.BoxGeometry(0.055,0.22,0.12), glow);
        pin.position.set(x,y,0.28);
        if (Math.abs(x) > Math.abs(y)) pin.rotation.z = Math.PI / 2;
        processor.add(pin);
        pins.push(pin);
      });
    }

    const rings = [];
    [2.35, 2.8, 3.35].forEach((r,i) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(r, 0.008, 6, 160), new THREE.MeshBasicMaterial({ color: i===1 ? 0xff7892 : 0xff315b, transparent: true, opacity: 0.24 }));
      ring.rotation.x = 0.18 + i * 0.13;
      ring.position.z = -0.45 - i * 0.12;
      scene.add(ring);
      rings.push(ring);
    });

    // Small data particles orbit the chip during startup.
    const particleCount = 1500;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 2.2 + Math.random() * 3.2;
      positions.set([Math.cos(a)*r, (Math.random()-0.5)*6.5, (Math.random()-0.5)*2.8], i*3);
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions,3));
    const particles = new THREE.Points(particleGeometry, new THREE.PointsMaterial({ color: 0xff5475, size: 0.022, transparent: true, opacity: 0.55, depthWrite: false }));
    scene.add(particles);

    // A vertical boot beam and a subtle energy halo.
    const beam = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 0.025), new THREE.MeshBasicMaterial({ color: 0xffb0c0, transparent: true, opacity: 0.85, side: THREE.DoubleSide }));
    beam.position.z = 1.5;
    scene.add(beam);
    const halo = new THREE.Mesh(new THREE.CircleGeometry(1.05, 64), new THREE.MeshBasicMaterial({ color: 0xff1748, transparent: true, opacity: 0.08, side: THREE.DoubleSide }));
    halo.position.set(0,0,0.48);
    processor.add(halo);

    scene.add(new THREE.AmbientLight(0x8e5264, 1.15));
    const key = new THREE.PointLight(0xff1748, 34, 24);
    key.position.set(3,3,5);
    const rim = new THREE.PointLight(0x9aa9d0, 22, 22);
    rim.position.set(-4,1,-3);
    scene.add(key,rim);

    let frame = 0;
    let pointerX = 0, pointerY = 0, targetX = 0, targetY = 0;
    const clock = new THREE.Clock();
    const onPointer = event => {
      targetX = (event.clientX / Math.max(window.innerWidth,1)-0.5)*2;
      targetY = (event.clientY / Math.max(window.innerHeight,1)-0.5)*2;
    };
    const resize = () => {
      const w = host.clientWidth || window.innerWidth || 1;
      const h = host.clientHeight || window.innerHeight || 1;
      camera.aspect = w/h;
      camera.updateProjectionMatrix();
      renderer.setSize(w,h);
    };
    resize();
    window.addEventListener('pointermove',onPointer,{passive:true});
    window.addEventListener('resize',resize);

    const animate = () => {
      frame = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      pointerX += (targetX-pointerX)*0.025;
      pointerY += (targetY-pointerY)*0.025;
      processor.rotation.set(pointerY*0.08 + Math.sin(t*0.3)*0.025, t*0.12 + pointerX*0.1, Math.sin(t*0.2)*0.018);
      processor.scale.setScalar(0.88 + THREE.MathUtils.smoothstep(t,0.25,3.2)*0.12);
      rings.forEach((ring,i) => { ring.rotation.z += (i%2 ? -1 : 1)*0.0018; });
      particles.rotation.y = t*0.018;
      traces.forEach((line,i) => {
        const phase = (t*0.65 + directions[i]*3.2) % 1;
        line.material.opacity = 0.16 + Math.max(0,Math.sin(phase*Math.PI))*0.72;
      });
      nodes.forEach((node,i) => {
        const pulse = 0.55 + (Math.sin(t*3.2 + i*0.65)+1)*0.5;
        node.scale.setScalar(pulse);
        node.material.opacity = 0.35 + pulse*0.55;
      });
      pins.forEach((pin,i) => { pin.material.opacity = 0.45 + (Math.sin(t*2+i*0.2)+1)*0.25; });
      core.scale.setScalar(0.94 + (Math.sin(t*2.5)+1)*0.035);
      coreInner.material.opacity = 0.55 + (Math.sin(t*3.4)+1)*0.2;
      halo.scale.setScalar(0.92 + (Math.sin(t*1.8)+1)*0.12);
      halo.material.opacity = 0.04 + (Math.sin(t*2)+1)*0.035;
      beam.position.y = 2.4 - ((t*0.9)%4.8);
      key.intensity = 22 + (Math.sin(t*2.1)+1)*9;
      camera.position.x += (pointerX*0.34-camera.position.x)*0.018;
      camera.position.y += (-pointerY*0.22-camera.position.y)*0.018;
      camera.lookAt(0,0,0);
      renderer.render(scene,camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove',onPointer);
      window.removeEventListener('resize',resize);
      scene.traverse(object => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) (Array.isArray(object.material)?object.material:[object.material]).forEach(material=>material.dispose());
      });
      renderer.dispose();
      if (renderer.domElement.parentNode===host) host.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mount} className="intro-reactor-canvas intro-neural-processor" aria-hidden="true" />;
}
