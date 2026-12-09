export function PcinuEmblem({ className = 'h-10 w-10' }) {
    return (
        <svg
            aria-hidden="true"
            className={className}
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <circle cx="32" cy="32" r="30" fill="#006838" stroke="#E4C05E" strokeWidth="2.5" />
            <circle cx="32" cy="34" r="14" stroke="#FFFFFF" strokeWidth="2" />
            <ellipse cx="32" cy="34" rx="7" ry="14" stroke="#FFFFFF" strokeWidth="1.5" />
            <line x1="18" y1="34" x2="46" y2="34" stroke="#FFFFFF" strokeWidth="1.5" />
            <path d="M20 27C24 28.5 28 29 32 29C36 29 40 28.5 44 27" stroke="#FFFFFF" strokeWidth="1.4" />
            <path d="M20 41C24 39.5 28 39 32 39C36 39 40 39.5 44 41" stroke="#FFFFFF" strokeWidth="1.4" />
            {/* Bintang sembilan simbolis */}
            <circle cx="32" cy="11" r="2.6" fill="#E4C05E" />
            <circle cx="22" cy="14" r="1.8" fill="#FFFFFF" />
            <circle cx="42" cy="14" r="1.8" fill="#FFFFFF" />
            <circle cx="15" cy="21" r="1.8" fill="#FFFFFF" />
            <circle cx="49" cy="21" r="1.8" fill="#FFFFFF" />
            <circle cx="15" cy="47" r="1.7" fill="#E4C05E" />
            <circle cx="49" cy="47" r="1.7" fill="#E4C05E" />
            <circle cx="23" cy="52" r="1.7" fill="#FFFFFF" />
            <circle cx="41" cy="52" r="1.7" fill="#FFFFFF" />
        </svg>
    );
}

export function SearchIcon({ className = 'h-5 w-5' }) {
    return (
        <svg
            aria-hidden="true"
            className={className}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
        </svg>
    );
}

export function ArrowRightIcon({ className = 'h-5 w-5' }) {
    return (
        <svg
            aria-hidden="true"
            className={className}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
        </svg>
    );
}

export function ChevronDownIcon({ className = 'h-4 w-4' }) {
    return (
        <svg
            aria-hidden="true"
            className={className}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="m6 9 6 6 6-6" />
        </svg>
    );
}

export function MenuIcon({ className = 'h-6 w-6' }) {
    return (
        <svg
            aria-hidden="true"
            className={className}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <line x1="4" y1="6" x2="20" y2="6" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="18" x2="20" y2="18" />
        </svg>
    );
}

export function CloseIcon({ className = 'h-6 w-6' }) {
    return (
        <svg
            aria-hidden="true"
            className={className}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
        </svg>
    );
}

export function CalendarIcon({ className = 'h-4 w-4' }) {
    return (
        <svg
            aria-hidden="true"
            className={className}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <rect width="18" height="18" x="3" y="4" rx="0" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
    );
}

export function MapPinIcon({ className = 'h-4 w-4' }) {
    return (
        <svg
            aria-hidden="true"
            className={className}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
            <circle cx="12" cy="10" r="3" />
        </svg>
    );
}

export function CopyIcon({ className = 'h-4 w-4' }) {
    return (
        <svg
            aria-hidden="true"
            className={className}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <rect width="14" height="14" x="8" y="8" rx="0" />
            <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
        </svg>
    );
}

export function GlobeIcon({ className = 'h-4 w-4' }) {
    return (
        <svg
            aria-hidden="true"
            className={className}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
            <path d="M2 12h20" />
        </svg>
    );
}
