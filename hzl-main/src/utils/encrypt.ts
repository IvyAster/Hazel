import { secp256k1 } from '@noble/curves/secp256k1.js'
import { hkdf } from '@noble/hashes/hkdf.js'
import { sha256 } from '@noble/hashes/sha2.js'
import { gcm } from '@noble/ciphers/aes.js'
import { Buffer } from 'buffer'

export const encrypt = (publicKey: string, data: string): string => {
  const key = Uint8Array.from(Buffer.from(publicKey, 'hex'))
  const d = Uint8Array.from(Buffer.from(data))
  return Buffer.from(standardEncrypt(key, d)).toString('hex')
}

export function standardEncrypt(receiverPublicKey: Uint8Array, plaintext: Uint8Array): Uint8Array {
  // 1. 生成临时密钥对
  const ephemeralPrivate = secp256k1.utils.randomSecretKey() //secp256k1.utils.randomPrivateKey()
  const ephemeralPublic = secp256k1.getPublicKey(ephemeralPrivate, true)

  // 2. ECDH
  const sharedSecret = secp256k1.getSharedSecret(ephemeralPrivate, receiverPublicKey)

  // 3. HKDF（标准方式！仅使用 sharedSecret）
  // 取消02/03兼容前缀
  const aesKey = hkdf(sha256, sharedSecret.slice(1), undefined, undefined, 32)

  // 4. AES-GCM
  const nonce = crypto.getRandomValues(new Uint8Array(12))
  const cipher = gcm(aesKey, nonce)
  const ciphertext = cipher.encrypt(plaintext) // 返回 data || tag

  // 5. 组合 payload（标准格式）
  return Uint8Array.from([
    ...ephemeralPublic, // 33字节
    ...nonce, // 12字节
    ...ciphertext, // data + tag（tag在末尾）
  ])
}
