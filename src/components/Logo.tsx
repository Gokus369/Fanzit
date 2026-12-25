export default function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 30 30" aria-hidden="true" className={className}>
      <path d="M15 12 28 19 15 26 2 19z" fill="#FFF8EC" />
      <path d="M15 4 28 11 15 18 2 11z" fill="#F5A300" />
    </svg>
  );
}
