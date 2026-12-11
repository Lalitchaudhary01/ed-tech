"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="wrap py-28">
      <h1 className="text-4xl font-semibold">Something went wrong</h1>
      <p className="mt-4 max-w-[52ch] text-slate">The page failed to load. Try again, and if it keeps happening, contact us.</p>
      <button onClick={reset} className="btn btn-primary mt-7">Try again</button>
    </div>
  );
}
