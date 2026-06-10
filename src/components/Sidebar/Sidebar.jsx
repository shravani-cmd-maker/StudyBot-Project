import "./Sidebar.css";

import FileList from "../FileList/FileList";
import UploadButton from "../UploadButton/UploadButton";

function Sidebar({
  files,
  setFiles,
  selectedFile,
  setSelectedFile,
}) {
  return (
    <div className="sidebar">
      <div>
        <div className="logo-section">
          <h1>StudyBot</h1>
          <p>Your AI Study Assistant</p>
        </div>

        <h3 className="documents-heading">
          Documents
        </h3>

        <FileList
          files={files}
          setFiles={setFiles}
          selectedFile={selectedFile}
          setSelectedFile={setSelectedFile}
        />
      </div>

      <UploadButton
        files={files}
        setFiles={setFiles}
      />
    </div>
  );
}

export default Sidebar;