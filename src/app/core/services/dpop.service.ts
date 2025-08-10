import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class DpopService {
  private privateKey: CryptoKey | null = null;
  private publicJwk: any | null = null;

  private base64Url(input: Uint8Array | string) {
    let bytes: Uint8Array;
    if (typeof input === 'string') bytes = new TextEncoder().encode(input);
    else bytes = input;
    let str = '';
    for (let i = 0; i < bytes.length; i++) str += String.fromCharCode(bytes[i]);
    return btoa(str).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  }

  private jsonBase64Url(obj: any) {
    return this.base64Url(JSON.stringify(obj));
  }

  private derToJose(signature: ArrayBuffer, keyLen = 32) {
    const sig = new Uint8Array(signature);
    let offset = 0;
    if (sig[offset++] !== 0x30) throw new Error('Expected ASN.1 sequence');
    let seqLen = sig[offset++];
    if (seqLen & 0x80) {
      const n = seqLen & 0x7f;
      seqLen = 0;
      for (let i = 0; i < n; i++) seqLen = (seqLen << 8) + sig[offset++];
    }
    if (sig[offset++] !== 0x02) throw new Error('Expected integer for r');
    let rLen = sig[offset++];
    while (sig[offset] === 0x00 && rLen > 0) { offset++; rLen--; }
    const r = sig.slice(offset, offset + rLen); offset += rLen;
    if (sig[offset++] !== 0x02) throw new Error('Expected integer for s');
    let sLen = sig[offset++];
    while (sig[offset] === 0x00 && sLen > 0) { offset++; sLen--; }
    const s = sig.slice(offset, offset + sLen);
    const rPadded = new Uint8Array(keyLen); rPadded.set(r, keyLen - r.length);
    const sPadded = new Uint8Array(keyLen); sPadded.set(s, keyLen - s.length);
    const out = new Uint8Array(keyLen * 2); out.set(rPadded, 0); out.set(sPadded, keyLen);
    return out.buffer;
  }

  private uuidv4() {
    return ([1e7] as any + -1e3 + -4e3 + -8e3 + -1e11).replace(/[018]/g, (c: any) =>
      (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16)
    );
  }

  async ensureKeyPair() {
    if (this.privateKey) return;
    const kp = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
    this.privateKey = kp.privateKey;
    const jwk = await crypto.subtle.exportKey('jwk', kp.publicKey);
    this.publicJwk = { kty: jwk.kty, crv: jwk.crv, x: jwk.x, y: jwk.y };
  }

  async createDpopProof(httpMethod: string, url: string) {
    await this.ensureKeyPair();
    const header = { alg: 'ES256', typ: 'dpop+jwt', jwk: this.publicJwk };
    const payload = { htm: httpMethod.toUpperCase(), htu: url, jti: this.uuidv4(), iat: Math.floor(Date.now()/1000) };
    const toSign = `${this.jsonBase64Url(header)}.${this.jsonBase64Url(payload)}`;
    const sigDer = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, this.privateKey!, new TextEncoder().encode(toSign));
    const joseSig = this.derToJose(sigDer, 32);
    const dpop = `${toSign}.${this.base64Url(new Uint8Array(joseSig))}`;
    return dpop;
  }
}
