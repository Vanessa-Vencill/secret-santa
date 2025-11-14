# usage: pip install cryptography
#        python3 tools/encrypt_pairs.py pairing.txt > encrypted_pairs.js
import sys
import json
import base64
import secrets
from getpass import getpass
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

def b64(b: bytes) -> str:
    return base64.b64encode(b).decode('ascii')

def derive_key(passphrase: str, salt: bytes) -> bytes:
    kdf = PBKDF2HMAC(
        algorithm=hashes.SHA256(),
        length=32,
        salt=salt,
        iterations=200000,
    )
    return kdf.derive(passphrase.encode('utf-8'))

def encrypt(plaintext: str, passphrase: str):
    salt = secrets.token_bytes(16)
    iv = secrets.token_bytes(12)
    key = derive_key(passphrase, salt)
    aes = AESGCM(key)
    ct = aes.encrypt(iv, plaintext.encode('utf-8'), None)
    return {"ct": b64(ct), "iv": b64(iv), "salt": b64(salt)}

def load_pairs(path):
    pairs = []
    with open(path, 'r', encoding='utf-8') as f:
        for line in f:
            line = line.strip()
            if not line or line.startswith('#'):
                continue
            parts = [p.strip() for p in line.split(',', 1)]
            if len(parts) == 2:
                pairs.append(parts)
    return pairs

def main():
    if len(sys.argv) < 2:
        print("Usage: python3 tools/encrypt_pairs.py pairing.txt > encrypted_pairs.js", file=sys.stderr)
        sys.exit(1)
    infile = sys.argv[1]
    pairs = load_pairs(infile)
    passphrase = getpass("Enter passphrase to encrypt with (keep this safe): ")
    if not passphrase:
        print("Passphrase required", file=sys.stderr)
        sys.exit(1)

    out = []
    for display, reveal in pairs:
        out.append({
            "display": encrypt(display, passphrase),
            "reveal":  encrypt(reveal, passphrase)
        })

    # print JS snippet ready to paste into slotReveal.js
    print("/* paste the following into slotReveal.js as the encryptedPairs array */")
    print("const encryptedPairs = ")
    print(json.dumps(out, indent=2))
    print(";")

if __name__ == '__main__':
    main()