import crypto from "crypto"
export function sha256Hex(bufferOrString) {
  const buf = Buffer.isBuffer(bufferOrString)
    ? bufferOrString
    : Buffer.from(String(bufferOrString), "utf-8");
  return crypto.createHash("sha256").update(buf).digest("hex");
}

export function certId() {
  // CERT-8 char uppercase
  return "CERT-" + crypto.randomBytes(4).toString("hex").toUpperCase();
}
