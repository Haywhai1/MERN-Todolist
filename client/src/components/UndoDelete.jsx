export default function UndoDelete({ undoData, onUndo }) {
  if (!undoData) return null;
  return (
    <div className="
      fixed bottom-5 left-5 
      bg-gray-800 text-white 
      px-4 py-2 rounded-lg shadow-lg 
      flex items-center gap-3
    ">
      <span>Todo deleted</span>
      <button
        onClick={onUndo}
        className="underline font-semibold hover:text-blue-300"
      >
        Undo
      </button>
      <span className="text-gray-400 text-xs">5s</span>
    </div>
  );
}
