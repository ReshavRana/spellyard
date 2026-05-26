'use client';

import { useEffect, useRef } from 'react';

const GameCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();

    window.addEventListener('resize', resize);

    let previousTime = 0;
    let fps = 0;

    const gameLoop = (currentTime: number) => {
      const deltaTime = currentTime - previousTime;
      previousTime = currentTime;

      fps = 1000 / deltaTime;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = 'black';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = 'white';
      ctx.font = '20px monospace';

      ctx.fillText(`Delta: ${deltaTime.toFixed(2)} ms`, 20, 40);
      ctx.fillText(`FPS: ${fps.toFixed(2)}`, 20, 80);

      requestAnimationFrame(gameLoop);
    };

    requestAnimationFrame(gameLoop);
    
    return () => {
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} />;
};

export default GameCanvas;
