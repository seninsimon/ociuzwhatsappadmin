// components/ChatWindow.jsx
export default function ChatWindow({ messages } : any) {
  return (
    <div className="flex-1 p-4 overflow-y-auto space-y-4">
      {messages.map((msg : any, i : any) => (
        <div
          key={i}
          className={`max-w-xs p-3 rounded-lg text-sm ${
            msg.type === "incoming"
              ? "bg-gray-200 self-start"
              : "bg-[#1F2937] text-white self-end ml-auto"
          }`}
        >
          {msg.message}
        </div>
      ))}
    </div>
  );
}