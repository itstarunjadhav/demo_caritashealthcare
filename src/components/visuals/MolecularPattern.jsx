import React from 'react';
import { cn } from '@/lib/utils';

/**
 * Minimal architectural SVG lattice evoking molecular chemistry & global pharmaceutical corridors.
 * Strictly decorative (aria-hidden, pointer-events-none, low opacity behind content).
 */
export function MolecularPattern({ className, stroke = 'currentColor' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 360 220"
      fill="none"
      className={cn('pointer-events-none select-none', className)}
    >
      <g stroke={stroke} strokeWidth="1" opacity="0.16">
        <path d="M40 70L82 46L124 70V118L82 142L40 118V70Z" />
        <path d="M124 70L166 46L208 70V118L166 142L124 118" />
        <path d="M208 70L250 46L292 70V118L250 142L208 118" />
        <path d="M82 142V178L124 202L166 178V142" />
        <path d="M250 142V178L292 202L334 178V130L292 118" />
      </g>
      <g fill={stroke} opacity="0.28">
        <circle cx="82" cy="46" r="2.5" />
        <circle cx="124" cy="70" r="3" />
        <circle cx="208" cy="70" r="2.5" />
        <circle cx="250" cy="142" r="3" />
        <circle cx="166" cy="142" r="2.5" />
        <circle cx="292" cy="70" r="2.5" />
      </g>
    </svg>
  );
}
