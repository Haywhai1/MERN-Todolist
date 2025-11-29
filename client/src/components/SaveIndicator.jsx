export default function SaveIndicator({ status }) {
  if (status === "idle") return null;
  const colors = {
    saving: "bg-blue-600",
    saved: "bg-green-600",
    error: "bg-red-600",
  };
  return (
    <div
      className={`
        fixed bottom-5 right-5
        px-4 py-2 text-white text-sm font-medium
        rounded-lg shadow-lg
        transition-all duration-300
        ${colors[status]}
      `}
    >
      {status === "saving" && "Saving..."}
      {status === "saved" && "Saved ✓"}
      {status === "error" && "Failed ✖"}
    </div>
  );
}
