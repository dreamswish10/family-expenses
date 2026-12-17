// 用法: node encrypt.mjs <明文 data.json> <密碼檔> [輸出, 預設 data.enc.json]
// 以 PBKDF2-SHA256 (250,000 次) 衍生金鑰，AES-256-GCM 加密。明文 data.json 不可放進 repo。
import { readFileSync, writeFileSync } from "node:fs";
import { webcrypto as crypto } from "node:crypto";

const [, , src, pwFile, out = "data.enc.json"] = process.argv;
if (!src || !pwFile) {
  console.error("用法: node encrypt.mjs <data.json> <password.txt> [data.enc.json]");
  process.exit(1);
}
const plain = readFileSync(src, "utf8");
JSON.parse(plain); // 確認是合法 JSON
const password = readFileSync(pwFile, "utf8").trim();
const ITER = 250000;
const salt = crypto.getRandomValues(new Uint8Array(16));
const iv = crypto.getRandomValues(new Uint8Array(12));
const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveKey"]);
const key = await crypto.subtle.deriveKey(
  { name: "PBKDF2", salt, iterations: ITER, hash: "SHA-256" },
  base, { name: "AES-GCM", length: 256 }, false, ["encrypt"]);
const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(plain));
const b64 = (u) => Buffer.from(u).toString("base64");
writeFileSync(out, JSON.stringify({ v: 1, iter: ITER, salt: b64(salt), iv: b64(iv), ct: b64(new Uint8Array(ct)) }));
console.log(`已寫入 ${out}`);
