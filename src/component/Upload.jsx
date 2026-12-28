import { useState } from "react";
import API from "../api";

function Upload() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleUpload = async () => {
    if (!file) {
      setMessage("Please select a file");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);
      setMessage("");

      const response = await API.post("/upload", formData);

      setMessage(`Uploaded successfully: ${response.data.name}`);
      setFile(null);

    } catch (error) {
      setMessage(
        error.response?.data?.detail || "File upload failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <h2>Upload Documents</h2>

      <input
        type="file"
        accept=".pdf,.docx,.pptx,.xlsx,.csv,.txt,.md,.png,.jpg,.jpeg,.webp"
        onChange={(e) => setFile(e.target.files[0])}
      />

      {file && <p>Selected: {file.name}</p>}

      <button onClick={handleUpload} disabled={loading}>
        {loading ? "Uploading..." : "Upload Document"}
      </button>

      <p>{message}</p>
    </div>
  );
}

export default Upload;