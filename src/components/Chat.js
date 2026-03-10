import React, { useState } from "react";

function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (input.trim() === "") return;
    setMessages([...messages, { text: input }]);
    setInput("");
  };

  return (
    <div className="chat-box bg-white p-4 rounded-lg shadow-lg max-w-md mx-auto">
      <h3 className="text-xl font-medium mb-2">Live Chat</h3>
      <div className="messages mb-2 h-40 overflow-y-auto border p-2 rounded">
        {messages.map((msg, i) => (
          <p key={i} className="py-1">{msg.text}</p>
        ))}
      </div>
      <div className="flex space-x-2">
        <input
          className="flex-1 border rounded px-2 py-1"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type message..."
        />
        <button
          className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700"
          onClick={sendMessage}
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default Chat;