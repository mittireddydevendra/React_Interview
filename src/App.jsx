import { useState } from "react";
import Upload from "./component/Upload";
import Chat from "./component/Chat";
import Documents from "./component/Documents";
import History from "./component/History";
import "./App.css";
import ServiceRouter from "./components/ServiceRouter";

function App() {
  const [activeTab, setActiveTab] = useState("upload");

  return (
    <div className="app">
      
      <ServiceRouter/>
      
      <aside className="sidebar">
        <h2>NextBuy AI</h2>

        <button onClick={() => setActiveTab("chat")}>
          AI Assistant
        </button>

        <button onClick={() => setActiveTab("upload")}>
          Upload Documents
        </button>

        <button onClick={() => setActiveTab("documents")}>
          Documents
        </button>

        <button onClick={() => setActiveTab("history")}>
          Task History
        </button>
      </aside>

      <main className="main-content">
        {activeTab === "chat" && <Chat />}
        {activeTab === "upload" && <Upload />}
        {activeTab === "documents" && <Documents />}
        {activeTab === "history" && <History />}
      </main>
    </div>
  );
}

export default App;