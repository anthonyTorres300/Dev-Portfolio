"use client";

import { useState, MouseEvent } from "react";

interface TiltImageProps {
  src: string;
  alt: string;
  className?: string;
}

export default function TiltImage({ src, alt, className }: TiltImageProps) {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    
    // Calculate the mouse position relative to the center of the image
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Calculate the rotation amount (change the multiplier to increase/decrease the effect)
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateXValue = ((y - centerY) / centerY) * -15; // Max tilt of 15 degrees
    const rotateYValue = ((x - centerX) / centerX) * 15;

    setRotateX(rotateXValue);
    setRotateY(rotateYValue);
  };

  const handleMouseLeave = () => {
    // Reset the image to flat when the mouse leaves
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <div
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: "1000px", // Gives the 3D depth effect
        display: "inline-block",
      }}
    >
      <img
        src={src}
        alt={alt}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          transition: "transform 0.1s ease-out", // Smooths out the movement
          willChange: "transform",
        }}
      />
    </div>
  );
}