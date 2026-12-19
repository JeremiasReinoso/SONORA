/**
 * Page Loader Component
 */

import React from 'react';

export function PageLoader() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[40vh] gap-4">
      <div className="spinner animate-spin" style={{ width: '3rem', height: '3rem', borderWidth: '3px' }} aria-hidden="true" />
      <p className="text-secondary">Cargando...</p>
    </div>
  );
}