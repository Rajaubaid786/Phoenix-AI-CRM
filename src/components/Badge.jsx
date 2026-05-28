import React from 'react';

export default function Badge({ status }) {
  let colorClass = 'bg-soft text-subtext';
  let label = status;

  if (status === 'BOOKING_CREATED') {
    colorClass = 'bg-green-400/10 text-green-400';
    label = 'Created';
  } else if (status === 'BOOKING_RESCHEDULED' || status === 'Rescheduled') {
    colorClass = 'bg-yellow-400/10 text-yellow-400';
    label = 'Rescheduled';
  } else if (status === 'Cancelled') {
    colorClass = 'bg-red-400/10 text-red-400';
    label = 'Cancelled';
  }

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${colorClass}`}>
      {label}
    </span>
  );
}