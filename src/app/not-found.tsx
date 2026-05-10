import Link from "next/link";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen items-center justify-center bg-space-deep px-6 text-center">
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-60">
        <div className="orbit-ring h-[120%] w-[120%] animate-spin-slow border-gold/15" />
        <div className="orbit-ring h-[80%] w-[80%] animate-spin-reverse border-navy/40" />
      </div>
      <div className="relative">
        <div className="font-display text-[120px] font-bold leading-none text-gradient-gold md:text-[200px]">
          404
        </div>
        <p className="mt-4 text-sm uppercase tracking-[0.4em] text-white/50">
          Lost in orbit
        </p>
        <Link href="/" className="btn-primary mt-10 inline-flex">
          Return Home
        </Link>
      </div>
    </div>
  );
}
