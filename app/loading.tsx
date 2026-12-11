export default function Loading() {
  return (
    <div className="wrap py-24" role="status" aria-label="Loading">
      <div className="h-8 w-64 animate-pulse rounded bg-mist" />
      <div className="mt-5 h-4 w-96 max-w-full animate-pulse rounded bg-mist" />
      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {[0, 1, 2].map((i) => <div key={i} className="h-40 animate-pulse rounded-xl bg-mist" />)}
      </div>
    </div>
  );
}
