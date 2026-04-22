import type { ReactNode } from 'react';

export interface MagneticProps {
  magneticDistance?: number;
  strength?: number;
  stiffness?: number;
  damping?: number;
  children: ReactNode | ((isHovering: boolean) => ReactNode);
}

export interface FollowCursorProps {
  color?: string;
  zIndex?: number;
}