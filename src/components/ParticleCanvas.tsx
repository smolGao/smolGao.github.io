"use client";

// The canvas, media query, and animation frame APIs are available in the browser.
import { useEffect, useRef, useState } from "react";

// Store each particle's home coordinates and its individual motion phase.
type Point = { x: number; y: number; phase: number; accent: boolean };

export function ParticleCanvas() {
  // Refs hold the canvas element and animation time across React renders.
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lastDrawTime = useRef(0);
  // A null choice follows the visitor's system motion preference.
  const [playing, setPlaying] = useState<boolean | null>(null);

  // Set up the drawing tools and event handlers for the current playback choice.
  useEffect(() => {
    const canvas = canvasRef.current!;
    const context = canvas.getContext("2d");
    if (!context) return;

    // These values belong to this effect and can change without a React render.
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let frame = 0;
    let previousTimestamp: number | null = null;
    let points: Point[] = [];
    let pointer: { x: number; y: number } | null = null;

    // Clear the old pixels and paint the current positions on the canvas.
    function draw(time: number) {
      if (!context) return;
      context.clearRect(0, 0, width, height);
      const positions = points.map((point) => {
        // Sine and cosine offset the home position by up to nine pixels per axis.
        // Each phase gives the particle a different starting point in the cycle.
        let x = point.x + Math.sin(time + point.phase) * 9;
        let y = point.y + Math.cos(time * 0.8 + point.phase) * 9;
        // Pull nearby particles toward the pointer, with less pull at a distance.
        if (pointer) {
          const dx = pointer.x - x;
          const dy = pointer.y - y;
          const pull = Math.max(0, 1 - Math.hypot(dx, dy) / 105) * 0.45;
          x += dx * pull;
          y += dy * pull;
        }
        return { ...point, x, y };
      });

      // Compare each pair once and make longer connections fainter.
      const reach = Math.min(width * 0.23, 106);
      for (let index = 0; index < positions.length; index++) {
        const point = positions[index];
        for (let other = index + 1; other < positions.length; other++) {
          const neighbor = positions[other];
          const distance = Math.hypot(
            point.x - neighbor.x,
            point.y - neighbor.y,
          );
          if (distance >= reach) continue;
          context.beginPath();
          context.moveTo(point.x, point.y);
          context.lineTo(neighbor.x, neighbor.y);
          context.strokeStyle = `rgba(46, 83, 160, ${0.48 * (1 - distance / reach)})`;
          context.stroke();
        }
        context.beginPath();
        // Draw the particle itself, with a larger radius for accent points.
        context.arc(point.x, point.y, point.accent ? 2.8 : 1.7, 0, Math.PI * 2);
        context.fillStyle = point.accent ? "#2457ed" : "#35435b";
        context.fill();
      }

      // Draw the red dot once per frame. It follows the pointer or returns home.
      const dotX = pointer ? pointer.x : width * 0.15;
      const dotY = pointer ? pointer.y : height * 0.2;
      context.beginPath();
      context.arc(dotX, dotY, 2, 0, Math.PI * 2);
      context.fillStyle = "red";
      context.fill();
    }

    // Advance by the time between frames. The divisor controls animation speed.
    function tick(timestamp: number) {
      if (previousTimestamp !== null) {
        lastDrawTime.current += (timestamp - previousTimestamp) / 2800;
      }
      previousTimestamp = timestamp;
      draw(lastDrawTime.current);
      frame = requestAnimationFrame(tick);
    }

    // Clear the timestamp baseline so the first frame after resuming skips paused time.
    function updateAnimation() {
      cancelAnimationFrame(frame);
      previousTimestamp = null;
      pointer = null;
      if ((playing ?? !motion.matches) && !document.hidden) {
        frame = requestAnimationFrame(tick);
      } else {
        // Draw a still frame at the current animation time while paused.
        draw(lastDrawTime.current);
      }
    }

    // Match the canvas to its displayed size and scale for high-density screens.
    function resize() {
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context?.setTransform(ratio, 0, 0, ratio, 0, 0);

      // Use fewer points on narrow canvases and rebuild their home positions.
      const count = width < 360 ? 40 : 72;
      points = Array.from({ length: count }, (_, index) => {
        // A golden-angle spiral spaces the points evenly throughout the ellipse.
        const angle = index * Math.PI * (3 - Math.sqrt(5));
        const radius = Math.sqrt(index / count);
        return {
          x: width * (0.5 + Math.cos(angle) * radius * 0.41),
          y: height * (0.5 + Math.sin(angle) * radius * 0.37),
          phase: index * 1.7,
          accent: index % 5 === 0,
        };
      });
      draw(lastDrawTime.current);
    }

    // Convert viewport coordinates to coordinates relative to the canvas.
    function move(event: PointerEvent) {
      const bounds = canvas.getBoundingClientRect();
      pointer = {
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
      };
    }

    // Clear the pointer so the dot returns home and the network stops being pulled.
    function leave() {
      pointer = null;
    }

    // Watch canvas size, motion preference, page visibility, and pointer input.
    const observer = new ResizeObserver(resize);
    resize();
    observer.observe(canvas);
    updateAnimation();
    motion.addEventListener("change", updateAnimation);
    document.addEventListener("visibilitychange", updateAnimation);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
    canvas.addEventListener("pointerup", leave);
    canvas.addEventListener("pointercancel", leave);

    // Stop this loop and remove its listeners before the effect reruns or unmounts.
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      motion.removeEventListener("change", updateAnimation);
      document.removeEventListener("visibilitychange", updateAnimation);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("pointerup", leave);
      canvas.removeEventListener("pointercancel", leave);
    };
  }, [playing]);

  // Turn the current motion setting into an explicit Play or Pause choice.
  function toggle() {
    const currentlyPlaying =
      playing ?? !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setPlaying(!currentlyPlaying);
  }

  return (
    <figure className="particle-panel">
      <canvas ref={canvasRef} aria-hidden="true" />
      <figcaption>
        <span>Particle Network</span>
        <button type="button" onClick={toggle}>
          {/* CSS shows the system-preference label until the visitor makes a choice. */}
          {playing === null ? (
            <>
              <span className="motion-default">Pause motion</span>
              <span className="motion-reduced">Play motion</span>
            </>
          ) : playing ? (
            "Pause motion"
          ) : (
            "Play motion"
          )}
        </button>
      </figcaption>
    </figure>
  );
}
