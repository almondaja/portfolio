const ledColors: Record<string, string> = {
  Live: "bg-board",
  "In Progress": "bg-copper",
  Complete: "bg-board/60",
  Prototype: "bg-paper/70",
  Research: "bg-paper/50",
  Featured: "bg-copper",
};

export function StatusLed({ status }: { status: string }) {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[11px] text-paper/75">
      <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${ledColors[status] ?? "bg-muted"}`} />
      {status}
    </span>
  );
}