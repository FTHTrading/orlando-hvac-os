'use client';

import React from 'react';

export function LiquidAmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="liquid-bg-orb-1 absolute -left-24 top-12 h-[420px] w-[420px]" />
      <div className="liquid-bg-orb-2 absolute -right-24 top-64 h-[460px] w-[460px]" />
      <div className="liquid-bg-orb-3 absolute bottom-10 left-1/3 h-[380px] w-[380px]" />
    </div>
  );
}
