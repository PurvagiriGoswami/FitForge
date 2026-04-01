"use client";

import React, { useRef, useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface FitForgeImageProps {
  name: string;
  type: string;
  color?: string;
  className?: string;
  width?: number;
  height?: number;
}

const FitForgeImage: React.FC<FitForgeImageProps> = ({ 
  name, 
  type, 
  color = "#ccff00", 
  className,
  width = 500,
  height = 700 
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [dataUrl, setDataUrl] = useState<string>("");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Clear and set background
    ctx.clearRect(0, 0, width, height);
    
    // Create background gradient
    const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
    bgGrad.addColorStop(0, "#121212");
    bgGrad.addColorStop(1, "#050505");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Add noise texture simulation
    for (let i = 0; i < 5000; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const opacity = Math.random() * 0.05;
      ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
      ctx.fillRect(x, y, 1, 1);
    }

    // Draw main product shape (a stylized jar)
    const centerX = width / 2;
    const centerY = height / 2;
    const jarWidth = width * 0.5;
    const jarHeight = height * 0.6;

    // Jar Body
    ctx.shadowBlur = 40;
    ctx.shadowColor = "rgba(0,0,0,0.5)";
    ctx.fillStyle = "#1a1a1a";
    ctx.beginPath();
    ctx.roundRect(centerX - jarWidth/2, centerY - jarHeight/2 + 20, jarWidth, jarHeight - 20, 30);
    ctx.fill();

    // Jar Lid
    ctx.fillStyle = color;
    ctx.shadowBlur = 20;
    ctx.shadowColor = color + "44";
    ctx.beginPath();
    ctx.roundRect(centerX - jarWidth/2 - 10, centerY - jarHeight/2 - 20, jarWidth + 20, 60, 15);
    ctx.fill();

    // Branding: FitForge text
    ctx.shadowBlur = 0;
    ctx.fillStyle = color;
    ctx.font = "bold 40px sans-serif";
    ctx.textAlign = "center";
    ctx.letterSpacing = "-1px";
    ctx.fillText("FITFORGE", centerX, centerY - 20);

    // Product Name
    ctx.fillStyle = "#ffffff";
    ctx.font = "black 24px sans-serif";
    ctx.fillText(name.toUpperCase(), centerX, centerY + 30);

    // Product Type (Badge)
    const typeWidth = ctx.measureText(type.toUpperCase()).width + 40;
    ctx.fillStyle = "rgba(255,255,255,0.05)";
    ctx.beginPath();
    ctx.roundRect(centerX - typeWidth/2, centerY + 60, typeWidth, 30, 15);
    ctx.fill();
    
    ctx.fillStyle = "rgba(255,255,255,0.4)";
    ctx.font = "bold 12px sans-serif";
    ctx.fillText(type.toUpperCase(), centerX, centerY + 80);

    // Accent Line
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(centerX - 40, centerY + 120);
    ctx.lineTo(centerX + 40, centerY + 120);
    ctx.stroke();

    // Save as data URL
    setDataUrl(canvas.toDataURL());
  }, [name, type, color, width, height]);

  return (
    <div className={cn("relative overflow-hidden rounded-3xl", className)}>
      <canvas 
        ref={canvasRef} 
        width={width} 
        height={height} 
        className="hidden"
      />
      {dataUrl && (
        <img 
          src={dataUrl} 
          alt={name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
    </div>
  );
};

export default FitForgeImage;
