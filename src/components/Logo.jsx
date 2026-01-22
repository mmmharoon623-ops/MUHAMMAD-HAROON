import React from 'react';

/**
 * Logo Component
 * A strict black and white, minimal, high-contrast monochrome design.
 * Features a sharp geometric "MH" monogram integrated with minimalist elements of justice.
 * 
 * @param {Object} props
 * @param {'standard' | 'inverted'} props.variant - 'standard' (black on white) or 'inverted' (white on black)
 * @param {string} props.className - Additional tailwind classes for sizing
 */
export default function Logo({ variant = 'standard', className = 'w-8 h-8' }) {
    const color = variant === 'inverted' ? '#FFFFFF' : '#000000';

    return (
        <svg
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
        >
            {/* Monogram MH & Justice Geometry */}
            {/* The outer structure suggests both a pillar and the letter H */}
            <path
                d="M20 20H32V80H20V20Z"
                fill={color}
            />
            <path
                d="M68 20H80V80H68V20Z"
                fill={color}
            />
            <path
                d="M32 46H68V54H32V46Z"
                fill={color}
            />

            {/* The inner M shape / Scale beam */}
            <path
                d="M20 25L50 55L80 25V35L50 65L20 35V25Z"
                fill={color}
            />

            {/* Scale Bowls (Geometric) */}
            <path
                d="M10 55L20 70H0L10 55Z"
                fill={color}
            />
            <path
                d="M90 55L100 70H80L90 55Z"
                fill={color}
            />

            {/* Base for stability/authority */}
            <path
                d="M15 78H85V84H15V78Z"
                fill={color}
            />
        </svg>
    );
}
