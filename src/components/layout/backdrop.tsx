export function Backdrop() {
  return (
    <>
      <div
        aria-hidden
        className="fade-under pointer-events-none fixed inset-x-0 top-0 z-20 h-14 lg:h-24"
      />
      <div aria-hidden className="grain pointer-events-none fixed inset-0 z-50" />
    </>
  );
}
