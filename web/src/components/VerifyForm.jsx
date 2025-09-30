import { useState } from "react";
import React from "react";
import { verify } from "../api";

export default function VerifyForm() {
  const [certificateId, setId] = useState("");
  const [file, setFile] = useState(null);
  const [text, setText] = useState("");
  const [res, setRes] = useState(null);
  const [msg, setMsg] = useState("");

  async function submit() {
    setMsg("...");
    const out = await verify({ certificateId, file, text });
    setRes(out);
    setMsg("");
  }

  return (
    <div className="card">
      <h2>2) Verifier — Verify Credential</h2>
      <label>Certificate ID</label>
      <input value={certificateId} onChange={(e)=>setId(e.target.value)}/>
      <label>Upload File (or paste text below)</label>
      <input type="file" onChange={(e)=>setFile(e.target.files[0] || null)}/>
      <textarea rows="4" value={text} onChange={(e)=>setText(e.target.value)}
        placeholder="Paste same text used at issuance (or modify to see INVALID)"/>
      <div className="row">
        <button onClick={submit}>Verify</button>
        <div className="small">{msg}</div>
      </div>
      {res && (
        <div style={{marginTop:8}}>
          {res.valid ? <div className="ok">VALID ✓</div> : <div className="bad">INVALID ✗</div>}
          <div className="small">
            Status: <b>{res.status}</b>{res.meta && ` • Title: ${res.meta.title} • Issued: ${res.meta.issueDate}`}
            {res.reason && ` • Reason: ${res.reason}`}
          </div>
        </div>
      )}
    </div>
  );
}
