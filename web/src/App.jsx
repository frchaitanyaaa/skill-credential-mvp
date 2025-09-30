import React from "react";
import IssueForm from "./components/IssueForm.jsx";
import VerifyForm from "./components/VerifyForm.jsx";
import RevokePanel from "./components/RevokePanel.jsx";
import LedgerView from "./components/LedgerView.jsx";
import "./styles.css";
import { useState } from "react";

export default function App() {
  const [lastId, setLastId] = useState(null);

  return (
    <>
      <header>
        <h1>Blockchain-Based Skill Credentialing — MVP</h1>
        <div className="small">
          Demo of Issue → Verify → Revoke with hash-based authenticity (PII off-chain).
        </div>
      </header>
      <div className="app">
        <IssueForm onIssued={(id)=>setLastId(id)} />
        <VerifyForm key={lastId} />
        <RevokePanel />
        <div className="footer">
          <LedgerView />
        </div>
      </div>
    </>
  );
}
