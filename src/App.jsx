import { useState, useEffect } from "react";
import "./App.css";

import Sidebar from "./components/Sidebar/Sidebar";
import ChatWindow from "./components/ChatWindow/ChatWindow";
import ChatInput from "./components/ChatInput/ChatInput";

function App() {
  const [files, setFiles] = useState([]);

  const [selectedFile, setSelectedFile] =
    useState(null);

  const [messages, setMessages] = useState([]);

  const [isTyping, setIsTyping] =
    useState(false);

  const fetchFiles = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/files/all"
      );

      const data = await response.json();

      const formattedFiles = data.map(
        (file) => ({
          id: file._id,
          name: file.filename,
        })
      );

      setFiles(formattedFiles);

    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchFiles();
  }, []);

  return (
    <div className="app">
      <Sidebar
        files={files}
        setFiles={setFiles}
        selectedFile={selectedFile}
        setSelectedFile={setSelectedFile}
      />

      <div className="main-section">
        <ChatWindow
          messages={messages}
          selectedFile={selectedFile}
          isTyping={isTyping}
        />

        <ChatInput
          messages={messages}
          setMessages={setMessages}
          selectedFile={selectedFile}
          setIsTyping={setIsTyping}
        />
      </div>
    </div>
  );
}

export default App;