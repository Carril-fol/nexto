export default function Logo() {
    return (
        <span className="inline-flex items-center gap-2 font-heading text-xl font-bold tracking-tight text-nx-text">
            <svg aria-hidden viewBox="0 0 32 32" className="size-7">
                <rect width="32" height="32" rx="8" className="fill-violet-700" />
                <path d="M12 9l7 7-7 7" fill="none" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            nexto.
        </span>
    );
}
