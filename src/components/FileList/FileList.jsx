import { useState } from "react";
import "./FileList.css";

function FileList({
  files,
  setFiles,
  selectedFile,
  setSelectedFile,
}) {
  const [showDeleteModal, setShowDeleteModal] =
    useState(false);

  const [fileToDelete, setFileToDelete] =
    useState(null);

  const openDeleteModal = (fileId) => {
    setFileToDelete(fileId);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    try {
      await fetch(
        `http://localhost:5000/api/files/${fileToDelete}`,
        {
          method: "DELETE",
        }
      );

      const updatedFiles = files.filter(
        (file) => file.id !== fileToDelete
      );

      setFiles(updatedFiles);

      if (
        selectedFile &&
        selectedFile.id === fileToDelete
      ) {
        setSelectedFile(null);
      }

      setShowDeleteModal(false);
      setFileToDelete(null);

    } catch (error) {
      console.error(
        "Delete Error:",
        error
      );
    }
  };

  return (
    <>
      <div className="file-list">
        {files.map((file) => (
          <div
            key={file.id}
            className={
              selectedFile?.id === file.id
                ? "file-card active-file"
                : "file-card"
            }
            onClick={() =>
              setSelectedFile(file)
            }
          >
            <span className="file-name">
              📄 {file.name}
            </span>

            <button
              className="delete-btn"
              onClick={(e) => {
                e.stopPropagation();
                openDeleteModal(file.id);
              }}
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      {showDeleteModal && (
        <div className="modal-overlay">
          <div className="delete-modal">
            <h3>Delete Document?</h3>

            <p>
              This action cannot be
              undone.
            </p>

            <div className="modal-buttons">
              <button
                className="cancel-btn"
                onClick={() =>
                  setShowDeleteModal(false)
                }
              >
                Cancel
              </button>

              <button
                className="confirm-btn"
                onClick={confirmDelete}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default FileList;