import React from 'react';

export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center h-64 space-y-4">
      <div className="w-10 h-10 border-4 border-soft border-t-primary rounded-full animate-spin"></div>
      <p className="text-subtext text-sm font-medium animate-pulse">Syncing with AI Agent...</p>
    </div>
  );
}