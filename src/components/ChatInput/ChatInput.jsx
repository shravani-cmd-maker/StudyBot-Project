import { useState } from "react";

import "./ChatInput.css";

function ChatInput({
  messages,
  setMessages,
  selectedFile,
  setIsTyping,
}) {
  const [input, setInput] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!input.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: input,
      sender: "user",
    };

    setMessages((prev) => [
      ...prev,
      userMessage,
    ]);

    const question = input;

    setInput("");

    // No document selected
    if (!selectedFile) {
      const botMessage = {
        id: Date.now() + 1,
        text:
          "Please select a document before asking questions.",
        sender: "bot",
      };

      setMessages((prev) => [
        ...prev,
        botMessage,
      ]);

      return;
    }

    try {
      setIsTyping(true);

      const response = await fetch(
        "http://localhost:5000/api/chat",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            question,
            fileId: selectedFile.id,
          }),
        }
      );

      const data = await response.json();

      const botMessage = {
        id: Date.now() + 1,
        text: data.answer,
        sender: "bot",
      };

      setMessages((prev) => [
        ...prev,
        botMessage,
      ]);

    } catch (error) {
      console.error(error);

      const errorMessage = {
        id: Date.now() + 1,
        text:
          "Something went wrong.",
        sender: "bot",
      };

      setMessages((prev) => [
        ...prev,
        errorMessage,
      ]);

    } finally {
      setIsTyping(false);
    }
  };

  return (
    <form
      className="chat-input"
      onSubmit={handleSubmit}
    >
      <input
        type="text"
        placeholder={
          selectedFile
            ? "Ask anything about your document..."
            : "Select a document first..."
        }
        value={input}
        onChange={(e) =>
          setInput(e.target.value)
        }
      />

      <button type="submit">
        Send
      </button>
    </form>
  );
}

export default ChatInput;