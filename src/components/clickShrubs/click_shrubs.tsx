import { useEffect, useState } from "react";
import Shrub from "./shrub";

type Shrub = {
    id: number;
    x: number;
    y: number;
  };

export default function ClickShrubs() {
    const [shrubs, setShrubs] = useState<Shrub[]>([]);
    
    useEffect(() => {
      const handleClick = (e: MouseEvent) => {
        const burst = Array.from({ length: 6 }).map((_, i) => ({
          id: Date.now() + i,
          x: e.clientX,
          y: e.clientY,
        }));
  
        const newFlower = {
          id: Date.now(),
          x: e.clientX,
          y: e.clientY,
        };
    
        setShrubs((prev) => [...prev, newFlower]);
      };
  
      window.addEventListener("click", handleClick);
  
      return () => window.removeEventListener("click", handleClick);
    }, []);
  
    return (
      <>
        {shrubs.map((shrub) => (
          <Shrub
            x={shrub.x}
            y={shrub.y}
          />
        ))}
    
      </>
    );
  }