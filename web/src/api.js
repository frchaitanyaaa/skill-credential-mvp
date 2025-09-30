const BASE = import.meta.env.VITE_API_URL || "http://localhost:4000";

export async function issue({ learnerName, title, issueDate, file, text }) {
  const form = new FormData();
  form.append("learnerName", learnerName);
  form.append("title", title);
  form.append("issueDate", issueDate);
  if (file) form.append("file", file);
  if (text) form.append("text", text);
  const r = await fetch(`${BASE}/api/issue`, { method: "POST", body: form });
  return r.json();
}

export async function verify({ certificateId, file, text }) {
  const form = new FormData();
  form.append("certificateId", certificateId);
  if (file) form.append("file", file);
  if (text) form.append("text", text);
  const r = await fetch(`${BASE}/api/verify`, { method: "POST", body: form });
  return r.json();
}

export async function revoke({ certificateId, reason }) {
  const r = await fetch(`${BASE}/api/revoke`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ certificateId, reason })
  });
  return r.json();
}

export async function getLedger() {
  const r = await fetch(`${BASE}/api/ledger`);
  return r.json();
}
