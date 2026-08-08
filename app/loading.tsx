export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="fixed inset-x-0 top-0 z-[100] h-[2px] overflow-hidden bg-transparent"
    >
      <div className="h-full w-1/3 animate-[loading-bar_1.1s_ease-precise_infinite] bg-accent" />
    </div>
  );
}
