'use client';
import { useRef } from 'react';
import { ScrollProgress } from './motion-primitives/scroll-progress';

export function ScrollProgressBasic3({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div
      className='h-screen overflow-y-auto '
      ref={containerRef}
    >
      <div className='pointer-events-none absolute left-0 top-0 h-24 w-full bg-white to-transparent backdrop-blur-xl [-webkit-mask-image:linear-gradient(to_bottom,black,transparent)] dark:bg-neutral-950' />
      <div className='pointer-events-none absolute left-0 top-0 w-full'>
        <div className='absolute left-0 top-0 h-0.5 w-full' />
        <ScrollProgress
          className='absolute top-0 h-1 bg-primary z-50'
          containerRef={containerRef}
          springOptions={{
            stiffness: 280,
            damping: 18,
            mass: 0.3,
          }}
        />
      </div>
      {children}
    </div>
  );
}
