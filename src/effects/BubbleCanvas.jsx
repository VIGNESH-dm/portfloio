import React, { useEffect, useRef } from 'react';

const BubbleCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const mouse = { x: width / 2, y: height / 2 };
    const prevMouse = { x: width / 2, y: height / 2 };
    let angle = 0;
    const bubbles = [];
    const bubbleCount = 40;

    class Bubble {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.radius = Math.random() * 4 + 1;
        this.vx = (Math.random() - 0.5) * 2;
        this.vy = (Math.random() - 0.5) * 2;
        this.targetRadius = this.radius;
        this.color = `rgba(34, 211, 238, ${Math.random() * 0.4 + 0.2})`;
      }

      update() {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 400) {
          const force = (400 - dist) / 400;
          this.vx += dx * force * 0.008;
          this.vy += dy * force * 0.008;
          this.targetRadius = this.radius * (1 + force * 2);
        } else {
          this.targetRadius = this.radius;
        }

        this.x += this.vx;
        this.y += this.vy;
        
        this.vx *= 0.95;
        this.vy *= 0.95;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.targetRadius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        
        if (this.targetRadius > this.radius * 1.5) {
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.targetRadius * 1.5, 0, Math.PI * 2);
          const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.targetRadius * 1.5);
          gradient.addColorStop(0, this.color);
          gradient.addColorStop(1, 'rgba(34, 211, 238, 0)');
          ctx.fillStyle = gradient;
          ctx.fill();
        }
      }
    }

    const drawAeromark = () => {
      const dx = mouse.x - prevMouse.x;
      const dy = mouse.y - prevMouse.y;
      const speed = Math.sqrt(dx * dx + dy * dy);
      
      if (speed > 1) {
        angle = Math.atan2(dy, dx) + Math.PI / 2;
      }

      ctx.save();
      ctx.translate(mouse.x, mouse.y);
      ctx.rotate(angle);
      
      ctx.beginPath();
      ctx.arc(0, 0, 15, 0, Math.PI * 2);
      const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, 15);
      glow.addColorStop(0, 'rgba(34, 211, 238, 0.4)');
      glow.addColorStop(1, 'rgba(34, 211, 238, 0)');
      ctx.fillStyle = glow;
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(0, -12);
      ctx.lineTo(8, 8);
      ctx.lineTo(0, 4);
      ctx.lineTo(-8, 8);
      ctx.closePath();
      
      ctx.strokeStyle = '#22d3ee';
      ctx.lineWidth = 2;
      ctx.stroke();
      
      ctx.fillStyle = 'rgba(2, 6, 23, 0.9)';
      ctx.fill();
      
      ctx.restore();

      prevMouse.x = mouse.x;
      prevMouse.y = mouse.y;
    };

    for (let i = 0; i < bubbleCount; i++) {
      bubbles.push(new Bubble());
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      bubbles.forEach(bubble => {
        bubble.update();
        bubble.draw();
      });

      drawAeromark();

      animationFrameId = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);
    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="hidden md:block pointer-events-none fixed inset-0 z-[100] opacity-60"
    />
  );
};

export default BubbleCanvas;
