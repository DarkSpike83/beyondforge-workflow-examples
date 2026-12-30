import { createHash } from "node:crypto";
import { TextDecoder } from "node:util";
function requireSafe(ok, msg) { if (!ok) throw new Error(msg); }
function bytes(text, hash) {
  requireSafe(typeof text==="string" && text.length>0 && text.length<=4000000 && /^[a-zA-Z0-9+/]+={0,2}$/.test(text), "Supply up to 3 MB per file as canonical base64.");
  const b=Buffer.from(text,"base64");
  requireSafe(b.toString("base64")===text && createHash("sha256").update(b).digest("hex")===hash, "Delivery missing or different. Retrieve the original bytes from the same job.");
  return b;
}
export function check(receipt, expectedJob, inputHash, report, view) {
  requireSafe(typeof expectedJob==="string" && typeof inputHash==="string" && receipt && receipt.format==="paired-json-html-v1" && /^[A-Za-z0-9_-]{1,90}$/.test(expectedJob) && receipt.job===expectedJob && /^[a-f0-9]{64}$/.test(inputHash) && receipt.inputSha256===inputHash,"Check the receipt against your trusted job and input.");
  const json=bytes(report,receipt.sha256), html=bytes(view,receipt.reviewSha256);
  const dec=new TextDecoder("utf-8",{fatal:true});
  const body=JSON.parse(dec.decode(json));
  requireSafe(Array.isArray(body.results) && Array.isArray(body.issues) && body.inputSha256===inputHash && Number.isSafeInteger(receipt.rows) && receipt.rows>0 && body.summary?.rows===receipt.rows && body.results.length===receipt.useful && Number.isSafeInteger(receipt.useful) && receipt.useful>0 && body.issues.length===receipt.issues && /<html\b/i.test(dec.decode(html)),"Check the format, counts and input. Hold delivery.");
  return {job:expectedJob, matched:true, bytes:json.length+html.length,rows:receipt.rows,useful:receipt.useful,issues:receipt.issues, decision:receipt.issues?"REVIEW":"READY_FOR_REVIEW"};
}
