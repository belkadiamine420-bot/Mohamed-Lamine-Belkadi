import React from 'react';

export const Logo: React.FC = () => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="48"
        height="48"
        viewBox="0 0 24 24"
        aria-hidden="true"
    >
        <defs>
            <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="var(--accent-gold-hover)" />
                <stop offset="100%" stopColor="var(--accent-gold)" />
            </linearGradient>
        </defs>
        {/* A sharp, attractive star with a subtle gradient, representing the spark of creation. */}
        <path
            d="M12 0 L15 9 L24 12 L15 15 L12 24 L9 15 L0 12 L9 9 Z"
            fill="url(#logo-gradient)"
        />
    </svg>
);
