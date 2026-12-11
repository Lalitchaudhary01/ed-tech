import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-28">
      <h1 className="text-4xl font-semibold">We can't find that page</h1>
      <p className="mt-4 max-w-[52ch] text-slate">The link may be old or the address may have a typo. Try one of these instead.</p>
      <div className="mt-7 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary">Go to home</Link>
        <Link href="/courses" className="btn btn-secondary">Explore courses</Link>
        <Link href="/contact" className="btn btn-secondary">Contact us</Link>
      </div>
    </div>
  );
}
