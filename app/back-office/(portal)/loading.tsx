export default function BackOfficeLoading() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading back-office page"
      className="px-5 py-10 sm:px-8 lg:px-12"
    >
      <div className="h-3 w-28 rounded-sm bg-border motion-safe:animate-pulse" />
      <div className="mt-4 h-12 w-64 rounded-sm bg-border motion-safe:animate-pulse" />
      <div className="mt-4 h-5 max-w-2xl rounded-sm bg-border motion-safe:animate-pulse" />
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <div className="h-48 rounded-sm bg-border motion-safe:animate-pulse" />
        <div className="h-48 rounded-sm bg-border motion-safe:animate-pulse" />
      </div>
    </div>
  );
}
