import { useState } from "react";
import React from "react";
import { issue } from "../api";

export default function IssueForm({ onIssued }) {
  const [form, setForm] = useState({
    learnerName: "",
    title: "",
    issueDate: "",
    text: ""
  });
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState("");

  const onChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  async function submit() {
    setMsg("...");
    const out = await issue({ ...form, file, text: form.text });
    if (out?.id) {
      setMsg(`Issued ${out.id}`);
      onIssued?.(out.id);
    } else {
      setMsg(out?.error || "Failed");
    }
  }

  return (
    <div className="card">
      <h2>1) Issuer — Issue Credential</h2>
      <label>Learner Name</label>
      <input name="learnerName" value={form.learnerName} onChange={onChange}/>
      <label>Qualification Title</label>
      <input name="title" value={form.title} onChange={onChange}/>
      <label>Issue Date</label>
      <input type="date" name="issueDate" value={form.issueDate} onChange={onChange}/>
      <label>Certificate File (optional) or Text</label>
      <input type="file" onChange={(e)=>setFile(e.target.files[0] || null)}/>
      <textarea rows="4" name="text" value={form.text} onChange={onChange}
        placeholder="Paste text to simulate PDF if no file"/>
      <div className="row">
        <button onClick={submit}>Issue</button>
        <div className="small">{msg}</div>
      </div>
    </div>
  );
}
