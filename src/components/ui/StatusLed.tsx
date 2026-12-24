const ledColors: Record<string, string> = {
  Live: "bg-[#69A9FF]",
  "In Progress": "bg-[#8155F7]",
  Planned: "bg-[#8155F7]",
  Complete: "bg-[#69A9FF]",
  Prototype: "bg-[#77738E]",
  Research: "bg-[#77738E]",
  Featured: "bg-[#8155F7]",
  Concept: "bg-[#77738E]",
};

export function StatusLed({ status }: { status: string }) {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[11px] text-[#77738E]">
      <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${ledColors[status] ?? "bg-muted"}`} />
      {status}
    </span>
  );
}