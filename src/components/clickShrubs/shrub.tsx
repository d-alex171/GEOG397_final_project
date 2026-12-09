"use client";

export default function Shrub({x, y}: {
    x: number;
    y: number;
}) {
  return (
    <img src="./shrub2.png"
        style={{
            position: "fixed",
            left: x,
            top: y,
            transform: "translate(-50%, -50%)",
            pointerEvents: "none",
        }}>
    </img>
  );
}