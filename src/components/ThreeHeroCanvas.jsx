import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const ThreeHeroCanvas = () => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let animId;
    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    // 1. SCENE & CAMERA
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x040406, 0.035);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.4, 7.2);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance'
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.1;
    } catch (e) {
      console.warn('WebGL init error:', e);
      return;
    }

    // 2. LIGHTING
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 2.0);
    dirLight1.position.set(5, 8, 6);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x00f0ff, 1.5);
    dirLight2.position.set(-6, -2, 4);
    scene.add(dirLight2);

    const dirLight3 = new THREE.DirectionalLight(0xff33cc, 1.8);
    dirLight3.position.set(0, 6, -4);
    scene.add(dirLight3);

    // 3. IRIDESCENT FLUID PEARL SHADER
    // Custom GLSL Shader for the liquid rainbow iridescent oil-slick / pearl sphere
    const sphereVertexShader = `
      varying vec3 vNormal;
      varying vec3 vViewPosition;
      varying vec2 vUv;
      varying vec3 vWorldPosition;
      uniform float uTime;

      // Simplex noise helper
      vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
      vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
      vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
      vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
      float snoise(vec3 v) {
        const vec2 C = vec2(1.0/6.0, 1.0/3.0);
        const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
        vec3 i  = floor(v + dot(v, C.yyy));
        vec3 x0 = v - i + dot(i, C.xxx);
        vec3 g = step(x0.yzx, x0.xyz);
        vec3 l = 1.0 - g;
        vec3 i1 = min(g.xyz, l.zxy);
        vec3 i2 = max(g.xyz, l.zxy);
        vec3 x1 = x0 - i1 + C.xxx;
        vec3 x2 = x0 - i2 + C.yyy;
        vec3 x3 = x0 - D.yyy;
        i = mod289(i);
        vec4 p = permute(permute(permute(
                  i.z + vec4(0.0, i1.z, i2.z, 1.0))
                + i.y + vec4(0.0, i1.y, i2.y, 1.0))
                + i.x + vec4(0.0, i1.x, i2.x, 1.0));
        float n_ = 0.142857142857;
        vec3 ns = n_ * D.wyz - D.xzx;
        vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
        vec4 x_ = floor(j * ns.z);
        vec4 y_ = floor(j - 7.0 * x_);
        vec4 x = x_ *ns.x + ns.yyyy;
        vec4 y = y_ *ns.x + ns.yyyy;
        vec4 h = 1.0 - abs(x) - abs(y);
        vec4 b0 = vec4(x.xy, y.xy);
        vec4 b1 = vec4(x.zw, y.zw);
        vec4 s0 = floor(b0)*2.0 + 1.0;
        vec4 s1 = floor(b1)*2.0 + 1.0;
        vec4 sh = -step(h, vec4(0.0));
        vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
        vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
        vec3 p0 = vec3(a0.xy, h.x);
        vec3 p1 = vec3(a0.zw, h.y);
        vec3 p2 = vec3(a1.xy, h.z);
        vec3 p3 = vec3(a1.zw, h.w);
        vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
        p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
        vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
        m = m * m;
        return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
      }

      void main() {
        vUv = uv;
        // Subtle organic surface breathing wave
        float noise = snoise(normal * 1.8 + vec3(0.0, uTime * 0.25, uTime * 0.15));
        vec3 newPosition = position + normal * (noise * 0.05);

        vec4 worldPosition = modelMatrix * vec4(newPosition, 1.0);
        vWorldPosition = worldPosition.xyz;

        vec4 mvPosition = modelViewMatrix * vec4(newPosition, 1.0);
        vViewPosition = -mvPosition.xyz;
        vNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mvPosition;
      }
    `;

    const sphereFragmentShader = `
      varying vec3 vNormal;
      varying vec3 vViewPosition;
      varying vec2 vUv;
      varying vec3 vWorldPosition;
      uniform float uTime;

      // Color palettes for iridescent oil-slick / liquid mercury
      vec3 palette(float t) {
        vec3 a = vec3(0.85, 0.88, 0.95);
        vec3 b = vec3(0.55, 0.50, 0.65);
        vec3 c = vec3(1.0, 1.0, 1.0);
        vec3 d = vec3(0.00, 0.33, 0.67);
        return a + b * cos(6.28318 * (c * t + d));
      }

      void main() {
        vec3 normal = normalize(vNormal);
        vec3 viewDir = normalize(vViewPosition);

        // Fresnel edge glow
        float fresnel = dot(normal, viewDir);
        fresnel = clamp(1.0 - fresnel, 0.0, 1.0);
        float fresnelPow = pow(fresnel, 2.2);

        // Iridescent swirl calculation
        float swirl = sin(vWorldPosition.y * 2.2 + uTime * 0.6 + sin(vWorldPosition.x * 2.5 + uTime * 0.4)) * 0.5 + 0.5;
        float angle = dot(normal, vec3(0.0, 1.0, 0.5)) * 0.5 + 0.5;
        float t = fract(swirl * 0.7 + angle * 0.6 + uTime * 0.08);

        // Base iridescent liquid palette
        vec3 iridColor = palette(t);

        // Add vibrant electric streaks of cyan and magenta
        float streak1 = smoothstep(0.4, 0.6, sin(vWorldPosition.x * 3.0 - vWorldPosition.y * 2.0 + uTime * 1.2));
        float streak2 = smoothstep(0.4, 0.6, cos(vWorldPosition.z * 3.0 + vWorldPosition.y * 1.5 - uTime * 0.9));

        vec3 cyanTint = vec3(0.1, 0.95, 1.0);
        vec3 magentaTint = vec3(1.0, 0.25, 0.85);
        vec3 violetTint = vec3(0.7, 0.3, 1.0);

        iridColor = mix(iridColor, cyanTint, streak1 * 0.45);
        iridColor = mix(iridColor, magentaTint, streak2 * 0.4);

        // Pearl white highlight core
        vec3 whiteHighlight = vec3(1.0, 1.0, 1.0);
        vec3 finalColor = mix(iridColor, whiteHighlight, pow(clamp(dot(normal, vec3(0.2, 0.8, 0.5)), 0.0, 1.0), 3.0) * 0.5);

        // Glancing rim light
        finalColor += violetTint * fresnelPow * 0.65;
        finalColor += cyanTint * pow(fresnel, 4.0) * 0.8;

        gl_FragColor = vec4(finalColor, 1.0);
      }
    `;

    // 4. MAIN FLOATING 3D SPHERE
    const sphereRadius = 1.35;
    const sphereGeo = new THREE.SphereGeometry(sphereRadius, 96, 96);
    const sphereMat = new THREE.ShaderMaterial({
      vertexShader: sphereVertexShader,
      fragmentShader: sphereFragmentShader,
      uniforms: {
        uTime: { value: 0 }
      }
    });

    const sphereMesh = new THREE.Mesh(sphereGeo, sphereMat);
    sphereMesh.position.set(0, 0.4, 0);
    scene.add(sphereMesh);

    // 5. REFLECTIVE WET ROCK / STONE PAVEMENT FLOOR
    // Plane geometry positioned underneath to catch reflections
    const floorGeo = new THREE.PlaneGeometry(16, 16, 64, 64);
    
    // Procedural noise bump texture for wet stone pavement
    const makeWetStoneTexture = () => {
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 512;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#0a0a0e';
      ctx.fillRect(0, 0, 512, 512);

      // Cobblestone / wet pavement texture simulation
      for (let i = 0; i < 400; i++) {
        const x = Math.random() * 512;
        const y = Math.random() * 512;
        const r = Math.random() * 25 + 5;
        const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
        grad.addColorStop(0, 'rgba(45, 55, 75, 0.35)');
        grad.addColorStop(0.7, 'rgba(20, 25, 35, 0.15)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      const tex = new THREE.Texture(c);
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(4, 4);
      tex.needsUpdate = true;
      return tex;
    };

    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x07080d,
      roughness: 0.22,
      metalness: 0.75,
      map: makeWetStoneTexture(),
      roughnessMap: makeWetStoneTexture()
    });

    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = -1.25;
    scene.add(floorMesh);

    // INVERTED REFLECTION SPHERE BELOW FLOOR FOR HYPER-REALISTIC MIRROR DEPTH
    const mirrorSphereMat = sphereMat.clone();
    const mirrorSphereMesh = new THREE.Mesh(sphereGeo, mirrorSphereMat);
    mirrorSphereMesh.position.set(0, -2.9, 0); // Positioned directly mirrored across floor
    mirrorSphereMesh.scale.set(0.95, -0.95, 0.95);
    scene.add(mirrorSphereMesh);

    // Subtle blue light puddle directly on the floor
    const puddleLight = new THREE.PointLight(0x00f0ff, 2.0, 6);
    puddleLight.position.set(0, -1.0, 0);
    scene.add(puddleLight);

    const magentaPuddleLight = new THREE.PointLight(0xff00cc, 1.8, 6);
    magentaPuddleLight.position.set(0, -1.1, 0.5);
    scene.add(magentaPuddleLight);

    setIsReady(true);

    // 6. INTERACTIVE MOUSE TILTING & DAMPING
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const onPointerMove = (e) => {
      const x = e.clientX || (e.touches && e.touches[0].clientX) || width / 2;
      const y = e.clientY || (e.touches && e.touches[0].clientY) || height / 2;
      targetX = ((x / window.innerWidth) - 0.5) * 1.5;
      targetY = ((y / window.innerHeight) - 0.5) * 1.0;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener('resize', onResize);

    // 7. ANIMATION TICK
    const clock = new THREE.Clock();
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth pointer lerp
      mouseX += (targetX - mouseX) * 0.04;
      mouseY += (targetY - mouseY) * 0.04;

      if (!prefersReducedMotion) {
        sphereMat.uniforms.uTime.value = elapsedTime;
        mirrorSphereMat.uniforms.uTime.value = elapsedTime;

        // Elegant gentle floating oscillation
        sphereMesh.position.y = 0.4 + Math.sin(elapsedTime * 1.5) * 0.08;
        mirrorSphereMesh.position.y = -2.9 - Math.sin(elapsedTime * 1.5) * 0.08;

        // Subtle rotation responsive to mouse
        sphereMesh.rotation.y = elapsedTime * 0.2 + mouseX * 0.8;
        sphereMesh.rotation.x = mouseY * 0.5;
        mirrorSphereMesh.rotation.y = -(elapsedTime * 0.2 + mouseX * 0.8);
        mirrorSphereMesh.rotation.x = -mouseY * 0.5;

        // Camera subtle reactive sway
        camera.position.x = mouseX * 0.5;
        camera.position.y = 0.4 - mouseY * 0.3;
        camera.lookAt(0, 0.1, 0);
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      sphereGeo.dispose();
      sphereMat.dispose();
      mirrorSphereMat.dispose();
      floorGeo.dispose();
      floorMat.dispose();
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="absolute inset-0 w-full h-full pointer-events-none select-none z-0"
      aria-hidden="true"
    >
      <canvas 
        ref={canvasRef} 
        className={`w-full h-full transition-opacity duration-1000 ${isReady ? 'opacity-100' : 'opacity-0'}`} 
      />
    </div>
  );
};

export default ThreeHeroCanvas;
