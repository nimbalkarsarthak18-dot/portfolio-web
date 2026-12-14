import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

export default function IntroReactor() {
  const mount = useRef(null);

  useEffect(() => {
    const host = mount.current;
    if (!host) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 0.18, 17.2);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);

    const emblem = new THREE.Group();
    scene.add(emblem);
    const crimson = new THREE.MeshStandardMaterial({ color: 0x7a071f, metalness: 0.86, roughness: 0.22, emissive: 0x4a0012, emissiveIntensity: 0.55 });
    const silver = new THREE.MeshStandardMaterial({ color: 0x171015, metalness: 0.94, roughness: 0.24, emissive: 0x3b0614, emissiveIntensity: 0.42 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x09070b, metalness: 0.92, roughness: 0.3 });
    const glow = new THREE.MeshBasicMaterial({ color: 0xe50936, transparent: true, opacity: 0.88 });
    const paleGlow = new THREE.MeshBasicMaterial({ color: 0xff294f, transparent: true, opacity: 0.95 });

    const addTube = (parent, points, radius, material, segments=48) => {
      const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)));
      const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, segments, radius, 8, false), material);
      parent.add(mesh);
      return mesh;
    };
    const addSphere = (parent, x,y,z, sx,sy,sz, material) => {
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 14), material);
      mesh.position.set(x,y,z);
      mesh.scale.set(sx,sy,sz);
      parent.add(mesh);
      return mesh;
    };

    // Original shield insignia: a dimensional crest with an illuminated SN monogram.
    const shieldShape = new THREE.Shape();
    shieldShape.moveTo(-1.05, 1.42);
    shieldShape.lineTo(1.05, 1.42);
    shieldShape.lineTo(1.05, 0.15);
    shieldShape.bezierCurveTo(1.02, -0.72, 0.48, -1.38, 0, -1.62);
    shieldShape.bezierCurveTo(-0.48, -1.38, -1.02, -0.72, -1.05, 0.15);
    shieldShape.closePath();
    const shield = new THREE.Mesh(new THREE.ExtrudeGeometry(shieldShape, { depth: 0.24, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: 0.07, bevelThickness: 0.07 }), crimson);
    shield.position.z = 0.25;
    emblem.add(shield);
    const innerShape = new THREE.Shape();
    innerShape.moveTo(-0.82,1.18); innerShape.lineTo(0.82,1.18); innerShape.lineTo(0.82,0.15);
    innerShape.bezierCurveTo(0.8,-0.56,0.36,-1.13,0,-1.32);
    innerShape.bezierCurveTo(-0.36,-1.13,-0.8,-0.56,-0.82,0.15); innerShape.closePath();
    const inner = new THREE.Mesh(new THREE.ExtrudeGeometry(innerShape,{depth:0.06,bevelEnabled:true,bevelSize:0.025,bevelThickness:0.025,bevelSegments:2}),dark);
    inner.position.z=0.55; emblem.add(inner);
    const shieldOutline = new THREE.LineSegments(new THREE.EdgesGeometry(shield.geometry), new THREE.LineBasicMaterial({color:0xff9bad,transparent:true,opacity:0.8}));
    shieldOutline.position.copy(shield.position); emblem.add(shieldOutline);

    // Floating initials: abstract personal monogram, not the institution's original lettermark.
    const monogram = new THREE.Group();
    monogram.position.set(0,0.02,0.72);
    emblem.add(monogram);
    const sCurve = [[-0.34,0.42,0],[0.2,0.42,0],[0.34,0.24,0],[0.22,0.05,0],[-0.2,-0.05,0],[-0.34,-0.24,0],[-0.2,-0.42,0],[0.34,-0.42,0]];
    addTube(monogram,sCurve,0.055,paleGlow,64);
    addTube(monogram,[[-0.12,-0.45,0],[0.05,0.0,0],[0.23,0.45,0]],0.045,glow,32);

    // Crown above the shield: arched band, three rising points and jewel.
    const crown = new THREE.Group();
    crown.position.set(0,1.92,0.45);
    emblem.add(crown);
    addTube(crown,[[-0.72,0,0],[0,0.05,0],[0.72,0,0]],0.085,silver,36);
    addTube(crown,[[-0.7,0.02,0],[-0.55,0.38,0],[-0.24,0.2,0],[0,0.52,0],[0.24,0.2,0],[0.55,0.38,0],[0.7,0.02,0]],0.055,glow,72);
    addSphere(crown,0,0.57,0,0.13,0.13,0.13,paleGlow);
    [-0.55,0,0.55].forEach((x,i)=>addSphere(crown,x,i===1?0.5:0.36,0,0.075,0.075,0.075,silver));

    // Realistic rearing equine models (CC0 GLB), replacing the former tube-and-sphere cartoon shapes.
    const unicorns = [];
    const legacyUnicornPlaceholders = [];
    const gltfLoader = new GLTFLoader();
    const unicornModelUrl = 'https://cdn.mint.gg/owned-artifacts/6449cc3eb171388e25b6cb8561c05b314378fd85088b5aac528e8c7469a040fc';

    const addUnicornHorn = (parent) => {
      const hornMaterial = new THREE.MeshStandardMaterial({
        color: 0xd9dce4, metalness: 0.82, roughness: 0.2,
        emissive: 0x5a1023, emissiveIntensity: 0.18
      });
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.62, 32), hornMaterial);
      horn.rotation.z = -0.18;
      horn.position.set(0.02, 0.02, 0);
      parent.add(horn);
      const base = new THREE.Mesh(new THREE.TorusGeometry(0.078, 0.018, 8, 32), paleGlow);
      base.rotation.x = Math.PI / 2;
      base.position.y = -0.28;
      parent.add(base);
    };

    const loadRealUnicorn = (side) => {
      const holder = new THREE.Group();
      holder.position.set(side * 2.25, -1.0, 0.16);
      holder.scale.x = side;
      emblem.add(holder);
      unicorns.push(holder);

      gltfLoader.load(unicornModelUrl, (gltf) => {
        const horse = gltf.scene;
        const bounds = new THREE.Box3().setFromObject(horse);
        const size = bounds.getSize(new THREE.Vector3());
        const center = bounds.getCenter(new THREE.Vector3());
        // Normalize the real horse mesh to a consistent, readable crest scale.
        horse.position.sub(center);
        const longest = Math.max(size.x, size.y, size.z);
        const scale = 2.55 / longest;
        horse.scale.setScalar(scale);
        // The source model is a realistic rearing horse; turn its long axis toward the crest.
        horse.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2;

        horse.traverse((node) => {
          if (!node.isMesh) return;
          node.castShadow = true;
          node.receiveShadow = true;
          if (node.material) {
            const materials = Array.isArray(node.material) ? node.material : [node.material];
            materials.forEach((mat) => {
              mat = mat.clone();
              mat.roughness = Math.min(mat.roughness ?? 0.55, 0.42);
              mat.metalness = Math.max(mat.metalness ?? 0, 0.16);
              mat.envMapIntensity = 1.15;
              if (mat.color) mat.color.lerp(new THREE.Color(0xc5c8d0), 0.28);
              if (Array.isArray(node.material)) node.material[node.material.indexOf(mat)] = mat;
              else node.material = mat;
            });
          }
        });
        holder.add(horse);

        // Place a clean, tapered horn at the head end of the rearing silhouette.
        const hornAnchor = new THREE.Group();
        const localBounds = new THREE.Box3().setFromObject(horse);
        const localSize = localBounds.getSize(new THREE.Vector3());
        hornAnchor.position.set(0, localSize.y * 0.34, side < 0 ? localSize.z * 0.34 : -localSize.z * 0.34);
        addUnicornHorn(hornAnchor);
        horse.add(hornAnchor);

        holder.userData.loaded = true;
      }, undefined, (error) => {
        console.error('Realistic unicorn model could not be loaded:', error);
      });
    };
    loadRealUnicorn(-1);
    loadRealUnicorn(1);

    // Fine heraldic rays and floating embers frame the emblem.
    const rays=[];
    for(let side of [-1,1]){
      for(let i=0;i<5;i++){
        const y=0.75-i*0.19;
        const line=addTube(emblem,[[side*2.55,y,0],[side*2.9,y+0.25,0],[side*3.15,y+0.5,0]],0.012,glow,18);
        rays.push(line);
      }
    }
    // Low circular display plinth gives the crest a grounded, cinematic stage.
    const plinth = new THREE.Group();
    plinth.position.set(0, -2.55, 0.12);
    emblem.add(plinth);
    const plinthBody = new THREE.Mesh(
      new THREE.CylinderGeometry(2.42, 2.58, 0.24, 96, 1, false),
      new THREE.MeshStandardMaterial({ color: 0x10090d, metalness: 0.94, roughness: 0.26, emissive: 0x26000b, emissiveIntensity: 0.35 })
    );
    plinth.add(plinthBody);
    const plinthTop = new THREE.Mesh(
      new THREE.CylinderGeometry(2.32, 2.42, 0.055, 96),
      new THREE.MeshStandardMaterial({ color: 0x260a13, metalness: 0.9, roughness: 0.22 })
    );
    plinthTop.position.y = 0.145;
    plinth.add(plinthTop);
    const plinthRim = new THREE.Mesh(
      new THREE.TorusGeometry(2.43, 0.035, 10, 120),
      new THREE.MeshBasicMaterial({ color: 0xff173f, transparent: true, opacity: 0.92 })
    );
    plinthRim.rotation.x = Math.PI / 2;
    plinthRim.position.y = 0.08;
    plinth.add(plinthRim);
    const plinthInnerRim = new THREE.Mesh(
      new THREE.TorusGeometry(1.95, 0.012, 8, 120),
      new THREE.MeshBasicMaterial({ color: 0xff526e, transparent: true, opacity: 0.48 })
    );
    plinthInnerRim.rotation.x = Math.PI / 2;
    plinthInnerRim.position.y = 0.18;
    plinth.add(plinthInnerRim);

    // Dark reflective floor plane and subtle red horizon light.
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(200, 200),
      new THREE.MeshStandardMaterial({ color: 0x050406, metalness: 0.72, roughness: 0.34, emissive: 0x100006, emissiveIntensity: 0.22 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, -3.05, -1.4);
    scene.add(floor);
    const floorGlow = new THREE.PointLight(0xff123d, 16, 12);
    floorGlow.position.set(0, -2.5, 2.2);
    scene.add(floorGlow);

    // Circular startup progress halo surrounding both unicorns and the shield.
    const crestLoader = new THREE.Group();
    scene.add(crestLoader);
    const loaderTrack = new THREE.Mesh(
      new THREE.TorusGeometry(3.78, 0.018, 8, 220),
      new THREE.MeshBasicMaterial({ color: 0x651022, transparent: true, opacity: 0.42 })
    );
    crestLoader.add(loaderTrack);
    const loaderArc = new THREE.Mesh(
      new THREE.TorusGeometry(3.78, 0.045, 10, 220, Math.PI * 1.72),
      new THREE.MeshBasicMaterial({ color: 0xff294f, transparent: true, opacity: 0.95 })
    );
    loaderArc.rotation.z = -Math.PI * 0.86;
    crestLoader.add(loaderArc);
    const loaderGlow = new THREE.Mesh(
      new THREE.TorusGeometry(3.78, 0.085, 6, 220, Math.PI * 1.72),
      new THREE.MeshBasicMaterial({ color: 0xd80d36, transparent: true, opacity: 0.12 })
    );
    loaderGlow.rotation.z = loaderArc.rotation.z;
    crestLoader.add(loaderGlow);
    const loaderDot = new THREE.Mesh(
      new THREE.SphereGeometry(0.075, 16, 12),
      new THREE.MeshBasicMaterial({ color: 0xffb2c0 })
    );
    loaderDot.position.set(3.78, 0, 0.02);
    crestLoader.add(loaderDot);

    // Vast energy-vortex portal: concentric rings and segmented crimson arcs.
    const portal = new THREE.Group();
    portal.position.set(0, 0, -2.6);
    scene.add(portal);
    const portalOuter = new THREE.Mesh(
      new THREE.TorusGeometry(5.55, 0.12, 14, 240),
      new THREE.MeshStandardMaterial({ color: 0x410817, metalness: 0.9, roughness: 0.2, emissive: 0xe50936, emissiveIntensity: 1.8 })
    );
    portal.add(portalOuter);
    [5.18, 4.92, 4.62].forEach((radius, i) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(radius, i === 0 ? 0.035 : 0.018, 8, 220),
        new THREE.MeshBasicMaterial({ color: i === 1 ? 0xff244f : 0xb90c31, transparent: true, opacity: i === 1 ? 0.82 : 0.48 })
      );
      ring.rotation.z = i * 0.12;
      portal.add(ring);
    });
    // Individual luminous blades create the segmented, rotating portal iris.
    const portalBlades = new THREE.Group();
    portal.add(portalBlades);
    for (let i = 0; i < 32; i++) {
      const a = (i / 32) * Math.PI * 2;
      const blade = new THREE.Mesh(
        new THREE.BoxGeometry(i % 4 === 0 ? 0.16 : 0.075, i % 4 === 0 ? 0.72 : 0.42, 0.09),
        new THREE.MeshBasicMaterial({ color: i % 4 === 0 ? 0xff526f : 0x9d0929, transparent: true, opacity: i % 4 === 0 ? 0.95 : 0.62 })
      );
      blade.position.set(Math.cos(a) * 5.34, Math.sin(a) * 5.34, 0);
      blade.rotation.z = a + Math.PI / 2;
      portalBlades.add(blade);
    }
    const vortexCore = new THREE.Group();
    vortexCore.position.set(0, 0, -0.8);
    portal.add(vortexCore);
    for (let i = 0; i < 7; i++) {
      const spiral = new THREE.Mesh(
        new THREE.TorusGeometry(0.8 + i * 0.27, 0.012 + (i % 2) * 0.008, 6, 160),
        new THREE.MeshBasicMaterial({ color: i % 2 ? 0xff173f : 0xff8095, transparent: true, opacity: 0.28 })
      );
      spiral.scale.set(1, 0.72, 1);
      spiral.rotation.z = i * 0.42;
      vortexCore.add(spiral);
    }
    const vortexLight = new THREE.PointLight(0xff123f, 28, 18);
    vortexLight.position.set(0, 0, -1.4);
    portal.add(vortexLight);

    // Spiral particle stream flowing around the portal aperture.
    const vortexCount = 950;
    const vortexPositions = new Float32Array(vortexCount * 3);
    const vortexSeeds = [];
    for (let i = 0; i < vortexCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 1.2 + Math.random() * 4.25;
      const height = (Math.random() - 0.5) * 0.65;
      vortexSeeds.push({ angle, radius, height, speed: 0.12 + Math.random() * 0.42 });
      vortexPositions.set([Math.cos(angle) * radius, Math.sin(angle) * radius, height], i * 3);
    }
    const vortexGeometry = new THREE.BufferGeometry();
    vortexGeometry.setAttribute('position', new THREE.BufferAttribute(vortexPositions, 3));
    const vortexParticles = new THREE.Points(vortexGeometry, new THREE.PointsMaterial({ color: 0xff496c, size: 0.035, transparent: true, opacity: 0.82, depthWrite: false }));
    portal.add(vortexParticles);

    const orbit = new THREE.Group();
    scene.add(orbit);
    [3.2,3.65,4.1].forEach((r,i)=>{
      const ring=new THREE.Mesh(new THREE.TorusGeometry(r,0.008,6,180),new THREE.MeshBasicMaterial({color:i===1?0xff9bad:0xff315b,transparent:true,opacity:0.22}));
      ring.rotation.x=0.15+i*0.12; orbit.add(ring);
    });

    const count=1700, positions=new Float32Array(count*3);
    for(let i=0;i<count;i++){const a=Math.random()*Math.PI*2,r=2.4+Math.random()*3.6;positions.set([Math.cos(a)*r,(Math.random()-0.5)*7,(Math.random()-0.5)*3],i*3);}
    const particleGeometry=new THREE.BufferGeometry();
    particleGeometry.setAttribute('position',new THREE.BufferAttribute(positions,3));
    const particles=new THREE.Points(particleGeometry,new THREE.PointsMaterial({color:0xff5475,size:0.02,transparent:true,opacity:0.55,depthWrite:false}));
    scene.add(particles);

    const scan=new THREE.Mesh(new THREE.PlaneGeometry(7.5,0.025),new THREE.MeshBasicMaterial({color:0xffc0cd,transparent:true,opacity:0.8,side:THREE.DoubleSide}));
    scan.position.z=2.0; scene.add(scan);
    scene.add(new THREE.AmbientLight(0x8e5264,1.2));
    const key=new THREE.PointLight(0xff1748,38,25); key.position.set(3,3,5);
    const rim=new THREE.PointLight(0x8f102c,24,24); rim.position.set(-4,1,-3);
    scene.add(key,rim);

    let frame=0, pointerX=0,pointerY=0,targetX=0,targetY=0;
    const clock=new THREE.Clock();
    const onPointer=e=>{targetX=(e.clientX/Math.max(window.innerWidth,1)-0.5)*2;targetY=(e.clientY/Math.max(window.innerHeight,1)-0.5)*2;};
    const resize=()=>{const w=host.clientWidth||window.innerWidth||1,h=host.clientHeight||window.innerHeight||1;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h);};
    resize(); window.addEventListener('pointermove',onPointer,{passive:true}); window.addEventListener('resize',resize);

    const animate=()=>{
      frame=requestAnimationFrame(animate);
      const t=clock.getElapsedTime();
      pointerX+=(targetX-pointerX)*0.025; pointerY+=(targetY-pointerY)*0.025;
      emblem.rotation.set(pointerY*0.035+Math.sin(t*0.22)*0.012,t*0.035+pointerX*0.045,Math.sin(t*0.18)*0.008);
      const reveal=THREE.MathUtils.smoothstep(t,0.35,2.7);
      emblem.scale.setScalar(0.76+reveal*0.16);
      plinth.scale.setScalar(0.82+reveal*0.18);
      plinthRim.material.opacity=0.48+reveal*0.44;
      camera.position.z += (14.9-camera.position.z)*0.012;
      crestLoader.scale.setScalar(0.94+reveal*0.06);
      unicorns.forEach((u,i)=>{u.position.y=-1.0+Math.sin(t*1.2+i*Math.PI)*0.012;});
      orbit.rotation.z=t*0.025; crestLoader.rotation.z=-t*0.11; loaderDot.position.set(3.78*Math.cos(t*0.11),3.78*Math.sin(t*0.11),0.02);
      portal.rotation.z=-t*0.12; portalBlades.rotation.z=t*0.2; vortexCore.rotation.z=-t*0.42; vortexParticles.rotation.z=t*0.18;
      const vortexPosition=vortexGeometry.attributes.position;
      vortexSeeds.forEach((seed,i)=>{const a=seed.angle+t*seed.speed;const r=seed.radius+Math.sin(t*1.4+i)*0.045;vortexPosition.setXYZ(i,Math.cos(a)*r,Math.sin(a)*r,seed.height+Math.sin(t*1.7+i*.1)*.08);});
      vortexPosition.needsUpdate=true;
      const approach=THREE.MathUtils.smoothstep(t,5.2,7.5);
      camera.position.z+=(14.9-approach*5.2-camera.position.z)*0.012;
      vortexLight.intensity=22+Math.sin(t*2.3)*7;
      particles.rotation.y=t*0.016;
      scan.position.y=2.8-((t*0.72)%5.6);
      key.intensity=25+(Math.sin(t*2.1)+1)*8;
      camera.position.x+=(pointerX*0.3-camera.position.x)*0.018;
      camera.position.y+=(-pointerY*0.2-camera.position.y)*0.018;
      camera.lookAt(0,0,0); renderer.render(scene,camera);
    };
    animate();

    return ()=>{
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove',onPointer);
      window.removeEventListener('resize',resize);
      scene.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>m.dispose());});
      renderer.dispose();
      if(renderer.domElement.parentNode===host)host.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mount} className="intro-reactor-canvas intro-heraldic-unicorn" aria-hidden="true" />;
}
