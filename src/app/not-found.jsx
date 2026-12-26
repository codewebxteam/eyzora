import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="text-xs font-semibold tracking-[0.2em] text-[#FF7F50] uppercase">404</p>
      <h1 className="mt-2 font-display text-4xl font-semibold text-[#F3EADB]">Out of Focus</h1>
      <p className="mt-3 text-sm text-[#CFC4B2]">
        The page you are looking for could not be found. Return to Eyzora International storefront.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block rounded-full bg-[#2D493B] px-7 py-3 text-xs font-semibold text-white hover:bg-[#21372C]"
      >
        Return Home
      </Link>
    </div>
  );
}
