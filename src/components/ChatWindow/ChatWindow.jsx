import "./ChatWindow.css";
import { useEffect, useRef } from "react";

function ChatWindow({
  messages,
  selectedFile,
  isTyping,
}) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isTyping]);

  return (
    <div className="chat-window">
      <div className="chat-header">
        <h2>Your Personal AI Study Assistant</h2>

        <p>
          Upload a document and ask
          questions about it.
        </p>

        <div className="selected-file-container">
          <span className="selected-label">
            Current Document:
          </span>

          <div className="selected-file">
            {selectedFile
              ? `📄 ${selectedFile.name}`
              : "No document selected"}
          </div>
        </div>
      </div>

      <div className="messages-container">
        {messages.length === 0 ? (
          <div className="empty-chat">
            <p>
              Select a document and start
              asking questions.
            </p>
          </div>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              className={
                message.sender === "user"
                  ? "message user-message"
                  : "message bot-message"
              }
            >
              {message.text}
            </div>
          ))
        )}

        {isTyping && (
          <div className="message bot-message typing-message">
            <span className="typing-dots">
              ● ● ●
            </span>

            <div>
              DocBot is thinking...
            </div>
          </div>
        )}

        <div ref={bottomRef}></div>
      </div>
    </div>
  );
}

export default ChatWindow;