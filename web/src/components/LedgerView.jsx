import { useEffect, useState } from "react";
import React from "react";
import { getLedger } from "../api";

export default function LedgerView() {
  const [json, setJson] = useState("{}");
  useEffect(()=>{
    const t = setInterval(async ()=> {
      const data = await getLedger();
      setJson(JSON.stringify(data, null, 2));
    }, 800);
    return ()=>clearInterval(t);
  },[]);
  return (
    <div className="card">
      <h2>Simulated Ledger (JSON)</h2>
      <pre>{json}</pre>
      <div className="small">In production, this becomes Hyperledger Fabric (chaincode + CouchDB).</div>
    </div>
  );
}
