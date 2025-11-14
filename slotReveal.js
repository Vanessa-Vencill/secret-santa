// Loads encrypted pairings (AES-GCM) and keeps two-step reveal behaviour.
(async function () {
  const WARNING = "Only click if this is you!";
  const CONFIRM = "Click again to reveal your pair.";
  const resetDelay = 3000;

  // === Replace this with your encrypted data objects (produced locally) ===
  // Example entry shape:
  // { display: { ct: "...", iv: "...", salt: "..." }, reveal: { ct: "...", iv: "...", salt: "..." } }
/* paste the following into slotReveal.js as the encryptedPairs array */
const encryptedPairs = 
[
  {
    "display": {
      "ct": "SFZSPzQt2q1pa5MKUko6Xw==",
      "iv": "u2hvfXbAQVupgsN6",
      "salt": "9cTZkk2NXxm3Bt4/dPIDyQ=="
    },
    "reveal": {
      "ct": "G9V2YYot+RHeNaP7zQMQUg==",
      "iv": "Ll5NEX4iuQ/J8THW",
      "salt": "OGkHrRvZCCeAtwc2b4laGg=="
    }
  },
  {
    "display": {
      "ct": "FtmGcGUuzXs8vVWR5rQZT+lox9+HVaQ=",
      "iv": "ExSSh0KDyKf4gXCY",
      "salt": "fxT0YpytnaThlY8dKNtYcA=="
    },
    "reveal": {
      "ct": "5hYyHOHeDRBoBQMyNecSc42d172QLKg=",
      "iv": "kOep/S5grWqxceNo",
      "salt": "2MbzerOJ41VV3BGwwxXfsw=="
    }
  },
  {
    "display": {
      "ct": "XjWrhr0bTzXpYG7F44TRKOLKSl60DP0=",
      "iv": "XV1/cuZHJB2cnmGx",
      "salt": "7KnWFqqrFQqn5/B3tFAzvg=="
    },
    "reveal": {
      "ct": "qAZK4PVK4nBNELn7myGLupv6BtbO",
      "iv": "uWY/CQaVe1GJZ0Hm",
      "salt": "aaV7Cv1DI/5W6v5DoqCVkw=="
    }
  },
  {
    "display": {
      "ct": "ukOM+xHlatwI3MPL7QbUx5PG7NT1",
      "iv": "cyrgAqMzgmSaltMq",
      "salt": "nsDqVayp665hBCZkyWyLVw=="
    },
    "reveal": {
      "ct": "VBeTfoBJ+LTuydJB2rwGY+MHEX4=",
      "iv": "mp7iSYADV7UMgyja",
      "salt": "22SZDmFGZ5WmZ91W8DB1gw=="
    }
  },
  {
    "display": {
      "ct": "7CdPSHc8UKmjf6oQLG9tIg==",
      "iv": "twnRRYwroekZbKyS",
      "salt": "vKRhb+X30B0cbZQbgOFGVA=="
    },
    "reveal": {
      "ct": "R9EoOx1qsVzr7ILdtw4uEg==",
      "iv": "DPGumaaXsdsZ9KRu",
      "salt": "fkYZJY2f71T9FT1RJTz+JA=="
    }
  },
  {
    "display": {
      "ct": "vx6HUz0BuRMbJvQ+GVS+xvvj36c=",
      "iv": "LGmY8rtHEMlZiKLD",
      "salt": "bZsgqRi8PvB9shvVNZxDqg=="
    },
    "reveal": {
      "ct": "Yhcc95x5lXZRBjYVksgIuyCnNwJkOHY=",
      "iv": "TPf0Lz4trH9MVeOx",
      "salt": "8Pk5R9AX13SkAJCW7RnCbQ=="
    }
  },
  {
    "display": {
      "ct": "72p3fydhkCOtBZsNRXmNMxx/h8Oe86Y=",
      "iv": "9j5JDjAxhwfjeLDM",
      "salt": "Ie6Aiz8gyO5w6A/08us5dA=="
    },
    "reveal": {
      "ct": "UTigaxkJyW5uEo6JNRA2rE+eKOHCo0w=",
      "iv": "MWRwYPWGN0ZKbIkD",
      "salt": "+GXcnM0OWB+EGfIdG20NSg=="
    }
  },
  {
    "display": {
      "ct": "ojk0Tze4WdHYA2ROKsbxfm5Vdtj3iVU=",
      "iv": "kcxHNR37g2dEMnQX",
      "salt": "4viUaBECRd4mwImdhY8d3g=="
    },
    "reveal": {
      "ct": "FQB0Va13boexOFmhAsGArWoXZAszpmGkJQ==",
      "iv": "CqtV7uXkQlYQj3c1",
      "salt": "ZmCsf909GC1ilZSWD30TBQ=="
    }
  },
  {
    "display": {
      "ct": "W9xu1Hhcm+GjbpKtoBlUB2248EQAOw6szQ==",
      "iv": "voWW9QQ4UACBTSZu",
      "salt": "jhE+PrKrzVCJq0+fFZ2blA=="
    },
    "reveal": {
      "ct": "Hm90U/yYGSnCjlN2yLZcedR04PX4Mjfpfw==",
      "iv": "7sE8wsy1SY8aBaBQ",
      "salt": "IE7M4tvBWkU4sl29TNkdNA=="
    }
  },
  {
    "display": {
      "ct": "8wtKHYDvj4fEgvA0Gbr7sUYG3uzzAdlL6Q==",
      "iv": "F9yE6Fem/i+8ej+Y",
      "salt": "1yg8m89hSYiWA59kfPdxDg=="
    },
    "reveal": {
      "ct": "cOUxjvkV0n8dtCZ0izoFK8XIAoH5wg==",
      "iv": "KW4MrePEJhm0gpF0",
      "salt": "ppOxVNY/BDuJnujbuT5AqA=="
    }
  },
  {
    "display": {
      "ct": "mnmCB8/aTEVDQxsMGdIqsqbUVjyhhg==",
      "iv": "nIsT2YSXUtLDgcYS",
      "salt": "pxK9PSyPxFUJLwQ2ETYAUg=="
    },
    "reveal": {
      "ct": "iF8v/frUVcRyRb1kzov4ivj6ISVlw+I=",
      "iv": "TYUJTyornbfjbNRS",
      "salt": "cMM7aEk7P9f8jjY3vLI9mw=="
    }
  }
]
;

  // =====================================================================

  // helpers
  const enc = str => new TextEncoder().encode(str);
  const dec = buf => new TextDecoder().decode(buf);
  const b64ToBuf = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)).buffer;
  const bufToB64 = buf => btoa(String.fromCharCode(...new Uint8Array(buf)));

  async function deriveKey(passphrase, saltBuf) {
    const baseKey = await crypto.subtle.importKey(
      "raw", enc(passphrase), { name: "PBKDF2" }, false, ["deriveKey"]
    );
    return crypto.subtle.deriveKey(
      { name: "PBKDF2", salt: saltBuf, iterations: 200000, hash: "SHA-256" },
      baseKey,
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"]
    );
  }

  async function decryptEntry(entryObj, passphrase) {
    if (!entryObj || !entryObj.ct) return null;
    try {
      const salt = b64ToBuf(entryObj.salt);
      const iv = new Uint8Array(b64ToBuf(entryObj.iv));
      const key = await deriveKey(passphrase, salt);
      const ctBuf = b64ToBuf(entryObj.ct);
      const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, ctBuf);
      return dec(plain);
    } catch (err) {
      console.warn("Decrypt failed:", err);
      return null;
    }
  }

  // Generally don't store this in plaintext but for this application security
  // isn't the goal, obscurity is.
  const passphrase = "hello";

  // decrypt all pairs (in memory)
  const pairs = [];
  for (let i = 0; i < encryptedPairs.length; i++) {
    const ep = encryptedPairs[i];
    const display = passphrase ? await decryptEntry(ep.display, passphrase) : null;
    const reveal = passphrase ? await decryptEntry(ep.reveal, passphrase) : null;
    pairs.push([display, reveal]);
  }

  // now attach to DOM slots as before
  document.querySelectorAll('.slot').forEach((slot, index) => {
    const tooltip = slot.querySelector('.tooltip') || (() => {
      const t = document.createElement('span'); t.className = 'tooltip'; slot.appendChild(t); return t;
    })();

    let secretEl = slot.querySelector('.secret');
    if (!secretEl) { secretEl = document.createElement('span'); secretEl.className = 'secret'; slot.appendChild(secretEl); }

    let labelEl = slot.querySelector('.label');
    if (!labelEl) { labelEl = document.createElement('span'); labelEl.className = 'label'; slot.insertBefore(labelEl, secretEl); }

    const pair = pairs[index] || [];
    const displayText = pair[0] || labelEl.textContent || '';
    const revealText = pair[1] || secretEl.textContent || '';

    // populate UI (revealText kept in memory; visible label = displayText)
    labelEl.textContent = displayText;
    // keep secretEl for potential usage but not required
    secretEl.textContent = revealText;

    tooltip.dataset.tooltip = WARNING;

    let clicks = 0;
    let resetTimer = null;

    slot.addEventListener('click', (e) => {
      e.stopPropagation();
      clicks += 1;

      if (clicks === 1) {
        slot.classList.add('warned');
        tooltip.dataset.tooltip = CONFIRM;
        resetTimer = setTimeout(() => { clicks = 0; slot.classList.remove('warned'); tooltip.dataset.tooltip = WARNING; }, resetDelay);
      } else if (clicks === 2) {
          clearTimeout(resetTimer);
          slot.classList.remove('warned');
          slot.classList.add('revealed');

          const actualReveal = revealText || '—';
          // replace visible text with the secret
          labelEl.textContent = actualReveal;

          // keep tooltip showing the original (pre-reveal) label
          // fall back to actualReveal if no original displayText exists
          tooltip.dataset.tooltip = displayText || actualReveal;

          clicks = 0;
        }
    });

    document.addEventListener('click', () => {
      if (slot.classList.contains('warned')) {
        slot.classList.remove('warned');
        tooltip.dataset.tooltip = WARNING;
        if (resetTimer) { clearTimeout(resetTimer); resetTimer = null; }
      }
    }, true);
  });

  // ===========================
  // OPTIONAL: encrypt helper
  // Run in browser console on an unserved copy (or run here) to create encrypted objects:
  //
  // async function encryptText(plain, passphrase) {
  //   const salt = crypto.getRandomValues(new Uint8Array(16));
  //   const iv = crypto.getRandomValues(new Uint8Array(12));
  //   const key = await deriveKey(passphrase, salt.buffer);
  //   const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, enc(plain));
  //   return { ct: bufToB64(ct), iv: bufToB64(iv.buffer), salt: bufToB64(salt.buffer) };
  // }
  //
  // Example usage in console:
  // const pass = prompt("enter a passphrase to encrypt data locally:");
  // const obj = await encryptText("Elizabeth", pass);
  // console.log(JSON.stringify(obj)); // paste into encryptedPairs
  //
  // Repeat for display and reveal strings for each pair.
  // ===========================

})();