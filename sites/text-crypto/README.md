# Text encryption

Encrypt and decrypt text with a password (AES-256-GCM in the browser), plus classic ciphers for learning

- **Status:** in progress
- **Live:** https://nqu97.github.io/sites/text-crypto/

## Notes

- What I'm practicing: the Web Crypto API (PBKDF2 key derivation + AES-256-GCM), random salts and nonces, a self-describing output format, clear error messages for wrong passwords, a password strength estimate and a word-based password generator, a strict Content-Security-Policy that blocks all network requests, and classic ciphers (Caesar, ROT13, Vigenère, Atbash, Morse) plus encodings (Base64, hex, binary) with a frequency-analysis Caesar cracker.
- Security notes: no custom crypto, nothing leaves the browser, and the classic ciphers are clearly marked as not secure. It's still a practice project, not an audited tool.
- What to try next: encrypting files, sharing via a link with the payload in the URL fragment, Argon2 via WebAssembly.
