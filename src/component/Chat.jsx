import { useEffect, useState } from "react";
import API from "../api";

function Chat() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [selectedDocs, setSelectedDocs] = useState([]);
  const [useWeb, setUseWeb] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      const response = await API.get("/documents");
      setDocuments(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleAsk = async () => {
    const userQuestion = question.trim();

    if (!userQuestion || loading) return;

    setMessages((prev) => [
      ...prev,
      { role: "user", text: userQuestion },
    ]);

    setQuestion("");
    setLoading(true);

    try {
      const payload = {
        question: userQuestion,
        doc_ids: selectedDocs.length ? selectedDocs : null,
        use_web: useWeb,
      };

      const response = await API.post("/ask", payload);

      const data = response.data;

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.answer,
          task_id: data.task_id,
          status: data.status,
          review_issues: data.review_issues || [],
        },
      ]);

    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text:
            error.response?.data?.detail ||
            "Something went wrong. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleDecision = async (taskId, approved) => {
    const feedback = approved
      ? ""
      : window.prompt("Please enter your feedback:") || "";

    try {
      const response = await API.post(
        `/tasks/${taskId}/decision`,
        {
          approved,
          feedback,
        }
      );

      setMessages((prev) =>
        prev.map((msg) =>
          msg.task_id === taskId
            ? { ...msg, status: response.data.status }
            : msg
        )
      );
    } catch (error) {
      alert(
        error.response?.data?.detail || "Decision failed"
      );
    }
  };

  return (
    <div className="page chat-page">
      <h2>NextBuy AI Assistant</h2>

      <div className="document-selection">
        <h4>Select Documents</h4>

        {documents.map((doc) => (
          <label key={doc.doc_id}>
            <input
              type="checkbox"
              checked={selectedDocs.includes(doc.doc_id)}
              onChange={(e) => {
                if (e.target.checked) {
                  setSelectedDocs((prev) => [
                    ...prev,
                    doc.doc_id,
                  ]);
                } else {
                  setSelectedDocs((prev) =>
                    prev.filter((id) => id !== doc.doc_id)
                  );
                }
              }}
            />
            {doc.name}
          </label>
        ))}


        <label>
          <input
            type="checkbox"
            checked={useWeb}
            onChange={(e) => setUseWeb(e.target.checked)}
          />
          Enable Web Research
        </label>
      </div>

      <div className="chat-messages">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`message ${msg.role}`}
          >
            <strong>
              {msg.role === "user" ? "You" : "AI Assistant"}
            </strong>

            <p>{msg.text}</p>

            {msg.task_id && (
              <div className="review-section">
                <p>
                  Status: <strong>{msg.status}</strong>
                </p>

                {msg.review_issues.length > 0 && (
                  <div>
                    <strong>Review issues:</strong>
                    <ul>
                      {msg.review_issues.map((issue, i) => (
                        <li key={i}>{issue}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {msg.status === "pending_approval" && (
                  <div className="decision-buttons">
                    <button
                      onClick={() =>
                        handleDecision(msg.task_id, true)
                      }
                    >
                      Approve
                    </button>

                    <button
                      onClick={() =>
                        handleDecision(msg.task_id, false)
                      }
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}

        {loading && <p>AI is thinking...</p>}
      </div>

      <div className="chat-input">
        <input
          type="text"
          placeholder="Ask your question..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleAsk();
          }}
        />

        <button onClick={handleAsk} disabled={loading}>
          {loading ? "Please wait..." : "Ask"}
        </button>
      </div>
    </div>
  );
}

export default Chat;