import { useState } from "react";
import React from "react";
import { revoke } from "../api";

export default function RevokePanel() {
  const [certificateId, setId] = useState("");
  const [reason, setReason] = useState("");
  const [msg, setMsg] = useState("");

  async function submit() {
    setMsg("...");
    const out = await revoke({ certificateId, reason });
    setMsg(out?.ok ? "Revoked." : out?.error || "Failed");
  }

  return (
    <div className="card">
      <h2>3) Admin — Revoke Credential</h2>
      <label>Certificate ID</label>
      <input value={certificateId} onChange={(e)=>setId(e.target.value)}/>
      <label>Reason</label>
      <input value={reason} onChange={(e)=>setReason(e.target.value)} placeholder="e.g., Discovered fraud"/>
      <div className="row">
        <button onClick={submit}>Revoke</button>
        <div className="small">{msg}</div>
      </div>
    </div>
  );
}
