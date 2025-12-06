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
    
    // 存储每个粒子的随机漂移速度，用于模拟自然流动
    const drift = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      // 随机分布粒子 (-1000 到 1000)
      positions[i * 3] = (Math.random() - 0.5) * 2000;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 2000;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 2000;

      // 随机漂移速度 - 增加速度范围
      drift[i * 3] = (Math.random() - 0.5) * 0.8;     // X轴漂移加快
      drift[i * 3 + 1] = (Math.random() - 0.5) * 0.8; // Y轴漂移加快
      drift[i * 3 + 2] = (Math.random() - 0.5) * 0.8; // Z轴漂移加快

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
      
      // 全局微旋转，保留一点点整体感，加快一点点
      particles.rotation.y = time * 0.05; 
      
      for (let i = 0; i < particleCount; i++) {
        // 获取当前位置
        let px = posAttribute.getX(i);
        let py = posAttribute.getY(i);
        let pz = posAttribute.getZ(i);

        // 1. 自然流动 (Natural Flow)
        // 加上之前生成的随机漂移，以及基于时间的波动，增加振幅和频率
        px += drift[i * 3] + Math.sin(time * 0.3 + py * 0.01) * 0.3;
        py += drift[i * 3 + 1] + Math.cos(time * 0.3 + px * 0.01) * 0.3;
        
        // 2. 边界循环 (Wrap-around)
        // 关键逻辑：如果超出边界，从另一边出现。确保粒子均匀分布，不积聚。
        const bound = 1000;
        if (px > bound) px = -bound;
        if (px < -bound) px = bound;
        if (py > bound) py = -bound;
        if (py < -bound) py = bound;
        if (pz > bound) pz = -bound;
        if (pz < -bound) pz = bound;

        // 3. 鼠标交互 (Mouse Interaction)
        // 计算粒子与鼠标目标的距离 (在 XY 平面上近似)
        // 为了简化计算，我们反向旋转鼠标坐标或者直接基于屏幕投影影响
        // 这里采用简单的距离吸引，但增加衰减，不改变位置，只增加临时偏移？
        // 或者直接轻微修改位置
        const dx = targetX - px;
        const dy = targetY - py;
        const distSq = dx * dx + dy * dy;
        
        // 只有当距离比较近时才受影响
        if (distSq < 80000) { // 增加影响范围
           const force = (80000 - distSq) / 80000; // 距离越近力度越大
           // 增强吸引力度
           px += dx * force * 0.02;
           py += dy * force * 0.02;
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