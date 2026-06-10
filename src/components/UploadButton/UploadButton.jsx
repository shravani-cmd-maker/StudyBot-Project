import { useState } from "react";
import "./UploadButton.css";

function UploadButton({ files, setFiles }) {
  const [uploading, setUploading] = useState(false);
  const [successMessage, setSuccessMessage] =
    useState("");

  const handleFileUpload = async (event) => {
    const uploadedFile = event.target.files[0];

    if (!uploadedFile) return;

    try {
      setUploading(true);
      setSuccessMessage("");

      const formData = new FormData();
      formData.append("pdf", uploadedFile);

      const response = await fetch(
        "http://localhost:5000/api/files/upload",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      setUploading(false);

      const newFile = {
        id: data.file._id,
        name: data.file.filename,
      };

      setFiles([...files, newFile]);

      setSuccessMessage(
        "✅ Document uploaded successfully"
      );

      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);

    } catch (error) {
      console.error("Upload Error:", error);

      setUploading(false);

      setSuccessMessage(
        "❌ Upload failed"
      );

      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);
    }
  };

  return (
    <div className="upload-container">
      <label className="upload-btn">
        {uploading
          ? "Uploading..."
          : "+ Upload Document"}

        <input
          type="file"
          hidden
          accept=".pdf"
          onChange={handleFileUpload}
        />
      </label>

      {uploading && (
        <p className="upload-status">
          Uploading and processing PDF...
        </p>
      )}

      {successMessage && (
        <p className="success-message">
          {successMessage}
        </p>
      )}
    </div>
  );
}

export default UploadButton;