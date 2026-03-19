// components/MessageInput.jsx
import { useState } from "react";

export default function MessageInput({ onSend } : any) {
  const [text, setText] = useState("");

  const handleSend = () => {
    if (!text.trim()) return;
    onSend(text);
    setText("");
  };

  return (
    <div className="p-4 border-t border-gray-200 flex gap-2">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type a message..."
        className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none"
      />

      <button
        onClick={handleSend}
        className="bg-[#1F2937] text-white px-4 py-2 rounded-lg"
      >
        Send
      </button>
    </div>
  );
}