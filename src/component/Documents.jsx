import { useEffect, useState } from "react";
import API from "../api";

function Documents() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDocuments = async () => {
    try {
      const response = await API.get("/documents");
      setDocuments(response.data);
    } catch (error) {
      console.log("Error fetching documents", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  return (
    <div className="page">
      <h2>Uploaded Documents</h2>

      {loading ? (
        <p>Loading documents...</p>
      ) : documents.length === 0 ? (
        <p>No documents uploaded yet.</p>
      ) : (
        documents.map((doc) => (
          <div className="document-card" key={doc.doc_id}>
            <h4>{doc.name}</h4>
            <small>ID: {doc.doc_id}</small>
          </div>
        ))
      )}
    </div>
  );
}

export default Documents;