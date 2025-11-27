import { useEffect, useRef } from "react";
import { WeatherData } from "@/types/weather";

interface WeatherAnimationsProps {
  weather: WeatherData | null;
}

export const WeatherAnimations = ({ weather }: WeatherAnimationsProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!weather || !containerRef.current) return;

    const main = weather.weather[0].main.toLowerCase();
    const container = containerRef.current;
    container.innerHTML = "";

    if (main.includes("rain") || main.includes("drizzle")) {
      // Rain animation
      for (let i = 0; i < 50; i++) {
        const drop = document.createElement("div");
        drop.className = "rain-drop";
        drop.style.left = `${Math.random() * 100}%`;
        drop.style.animationDelay = `${Math.random() * 2}s`;
        drop.style.animationDuration = `${0.5 + Math.random() * 0.5}s`;
        container.appendChild(drop);
      }
    } else if (main.includes("snow")) {
      // Snow animation
      for (let i = 0; i < 30; i++) {
        const flake = document.createElement("div");
        flake.className = "snow-flake";
        flake.style.left = `${Math.random() * 100}%`;
        flake.style.animationDelay = `${Math.random() * 3}s`;
        flake.style.animationDuration = `${3 + Math.random() * 2}s`;
        container.appendChild(flake);
      }
    } else if (main.includes("cloud")) {
      // Cloud animation
      for (let i = 0; i < 5; i++) {
        const cloud = document.createElement("div");
        cloud.className = "cloud";
        cloud.style.left = `${Math.random() * 100}%`;
        cloud.style.animationDelay = `${Math.random() * 10}s`;
        cloud.style.animationDuration = `${20 + Math.random() * 10}s`;
        container.appendChild(cloud);
      }
    } else if (main.includes("clear") || main.includes("sun")) {
      // Sun animation
      const sun = document.createElement("div");
      sun.className = "sun";
      container.appendChild(sun);
    } else if (main.includes("thunderstorm")) {
      // Thunder flash
      const flash = document.createElement("div");
      flash.className = "thunder-flash";
      container.appendChild(flash);
    }
  }, [weather]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 0 }}
    />
  );
};


