import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

// 定义一个 React 组件，用于渲染三维粒子背景
export const ParticleBackground: React.FC = () => {
  // useRef 用于引用挂载 Three.js 渲染器的 DOM 元素
  const mountRef = useRef<HTMLDivElement>(null);

  // useEffect 在组件挂载后执行
  useEffect(() => {
    if (!mountRef.current) return; // 如果 ref 为空，直接返回

    // --- Scene Setup ---
    const width = window.innerWidth;
    const height = window.innerHeight;

    // 创建一个 Three.js 场景
    const scene = new THREE.Scene();
    
    // 添加指数雾效果，让远处粒子逐渐融入背景，增强深度感
    scene.fog = new THREE.FogExp2(0x000000, 0.001);

    // 创建透视相机
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 3000);
    camera.position.z = 600; // 相机位置

    // 创建 WebGL 渲染器
    const renderer = new THREE.WebGLRenderer({ 
      alpha: true,               // 背景透明
      antialias: true,           // 抗锯齿
      powerPreference: "high-performance" // 提高性能
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // 限制像素比，优化性能

    // 将渲染器挂载到 DOM
    mountRef.current.appendChild(renderer.domElement);

    // --- Texture Generation (Circular Shape) ---
    // 使用 canvas 创建圆形纹理
    const getCircleTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 32;
      canvas.height = 32;
      const ctx = canvas.getContext('2d');
      
      if (ctx) {
        ctx.clearRect(0, 0, 32, 32); 
        
        // 创建径向渐变
        const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
        gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
        gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.8)');
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 32, 32);
      }
      
      const texture = new THREE.CanvasTexture(canvas);
      return texture;
    };

    // --- Particles ---
    const particleCount = 8000; // 设置为 8000 (PC 和移动端统一)
    const geometry = new THREE.BufferGeometry(); 
    const positions = new Float32Array(particleCount * 3); 
    const colors = new Float32Array(particleCount * 3);    
    const sizes = new Float32Array(particleCount);         
    
    // 存储每个粒子的随机参数
    const particleParams = new Float32Array(particleCount * 4); // [driftX, driftY, driftZ, phase]

    for (let i = 0; i < particleCount; i++) {
      // 更广泛的随机分布 (-1500 到 1500)
      positions[i * 3] = (Math.random() - 0.5) * 3000;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 3000;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 2000;

      // 随机参数
      particleParams[i * 4] = (Math.random() - 0.5) * 1.2;     // X轴基础速度
      particleParams[i * 4 + 1] = (Math.random() - 0.5) * 1.2; // Y轴基础速度
      particleParams[i * 4 + 2] = (Math.random() - 0.5) * 1.2; // Z轴基础速度
      particleParams[i * 4 + 3] = Math.random() * Math.PI * 2; // 随机相位

      // 颜色生成逻辑
      const rand = Math.random();
      if (rand > 0.95) {
        // 红色 / 粉色 (5%)
        colors[i * 3] = 0.9 + Math.random() * 0.1;
        colors[i * 3 + 1] = 0.1 + Math.random() * 0.2;
        colors[i * 3 + 2] = 0.2 + Math.random() * 0.3;
      } else if (rand > 0.90) {
        // 紫色 / 霓虹紫 (5%)
        colors[i * 3] = 0.6 + Math.random() * 0.4;
        colors[i * 3 + 1] = 0.0 + Math.random() * 0.2;
        colors[i * 3 + 2] = 0.8 + Math.random() * 0.2;
      } else {
        // 主色调：蓝绿色 (90%)
        const t = Math.random();
        colors[i * 3] = 0.0 + 0.1 * t; 
        colors[i * 3 + 1] = 0.4 + 0.3 * t; 
        colors[i * 3 + 2] = 0.7 + 0.3 * t; 
      }

      sizes[i] = Math.random() * 3 + 1; 
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    const material = new THREE.PointsMaterial({
      map: getCircleTexture(),
      size: 2,
      vertexColors: true,
      alphaTest: 0.01,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // --- Interaction State ---
    const mouse = new THREE.Vector2();
    let targetX = 0;
    let targetY = 0;

    const onMouseMove = (event: MouseEvent) => {
      mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
      targetX = mouse.x * 200; 
      targetY = mouse.y * 200; 
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('resize', onResize);

    // --- Animation Loop ---
    let frameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      const time = clock.getElapsedTime();
      const posAttribute = geometry.attributes.position;
      
      // 极慢的整体旋转，作为底层运动
      particles.rotation.y = time * 0.02; 
      particles.rotation.z = time * 0.01;
      
      for (let i = 0; i < particleCount; i++) {
        // 获取当前位置
        let px = posAttribute.getX(i);
        let py = posAttribute.getY(i);
        let pz = posAttribute.getZ(i);

        // 获取粒子专属参数
        const dx_base = particleParams[i * 4];
        const dy_base = particleParams[i * 4 + 1];
        const dz_base = particleParams[i * 4 + 2];
        const phase = particleParams[i * 4 + 3];

        // 1. 完全随机的动态位移 (Random Brownian-like Motion)
        // 结合基础漂移速度 + 多频率简谐运动
        px += dx_base + Math.sin(time * 0.5 + phase) * 0.5;
        py += dy_base + Math.cos(time * 0.4 + phase * 1.2) * 0.5;
        pz += dz_base + Math.sin(time * 0.6 + phase * 0.8) * 0.5;
        
        // 2. 边界循环 (Wrap-around)
        // 使用更大的边界范围
        const boundX = 1500;
        const boundY = 1500;
        const boundZ = 1000;
        
        if (px > boundX) px = -boundX;
        if (px < -boundX) px = boundX;
        if (py > boundY) py = -boundY;
        if (py < -boundY) py = boundY;
        if (pz > boundZ) pz = -boundZ;
        if (pz < -boundZ) pz = boundZ;

        // 3. 鼠标交互 (Mouse Interaction) - 保持吸引效果
        const dx = targetX - px;
        const dy = targetY - py;
        const distSq = dx * dx + dy * dy;
        
        if (distSq < 100000) { 
           const force = (100000 - distSq) / 100000;
           px += dx * force * 0.03;
           py += dy * force * 0.03;
        }

        // 更新位置
        posAttribute.setXYZ(i, px, py, pz);
      }

      posAttribute.needsUpdate = true;
      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(frameId);
      if (mountRef.current) {
        mountRef.current.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 block" />;
};