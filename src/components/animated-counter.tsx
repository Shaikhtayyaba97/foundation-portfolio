'use client';
import { useEffect, useRef, useState } from 'react';

type AnimatedCounterProps = {
  targetValue: number;
  duration?: number;
  className?: string;
  startOnVisible?: boolean;
};

function useIntersectionObserver(ref: React.RefObject<Element>): boolean {
  const [isIntersecting, setIntersecting] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    // Ensure this runs only on the client
    if (typeof window.IntersectionObserver === 'undefined') {
      setIntersecting(true); // Fallback for environments without IntersectionObserver
      return;
    }

    observerRef.current = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIntersecting(true);
          if (ref.current && observerRef.current) {
            observerRef.current.unobserve(ref.current); // Stop observing once visible
          }
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observerRef.current.observe(ref.current);
    }

    return () => {
      if (ref.current && observerRef.current) {
        // eslint-disable-next-line react-hooks/exhaustive-deps
        observerRef.current.unobserve(ref.current);
      }
    };
  }, [ref]);

  return isIntersecting;
}

export function AnimatedCounter({
  targetValue,
  duration = 2000,
  className,
  startOnVisible = true,
}: AnimatedCounterProps) {
  const [currentValue, setCurrentValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isVisible = useIntersectionObserver(ref);

  useEffect(() => {
    if (startOnVisible && !isVisible) return;

    let startTime: number | null = null;
    let animationFrameId: number;
    
    const animate = (timestamp: number) => {
      if (!startTime) {
        startTime = timestamp;
      }
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      // easeOutCubic easing function
      const easedValue = 1 - Math.pow(1 - percentage, 3);
      
      const newDisplayValue = Math.floor(easedValue * targetValue);
      setCurrentValue(newDisplayValue);

      if (progress < duration) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        setCurrentValue(targetValue);
      }
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrameId);

  }, [targetValue, duration, startOnVisible, isVisible]);

  return (
    <span ref={ref} className={className}>
      {currentValue.toLocaleString()}
    </span>
  );
}
