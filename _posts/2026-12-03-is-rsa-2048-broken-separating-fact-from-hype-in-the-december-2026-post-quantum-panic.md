---
title: Is RSA-2048 Broken? Separating Fact from Hype in the December 2026 Post-Quantum Panic
published: true
date: 2026-12-03 20:27:00 +01:00
tags:
  - cryptography
  - cybersecurity
  - rsa
  - ai
excerpt: Viral rumors claim AI labs just cracked RSA-2048. Here is what actually happened with Anthropic’s lattice-cryptography papers, the NSA/CISA advisory, and what system administrators need to do right now.
image: /assets/images/Gemini_Generated_Image_u69mkpu69mkpu69m.webp
---

Over the past few days, social media feeds and cryptocurrency forums have been flooded with alarming claims: frontier AI models have supposedly cracked **RSA-2048**, rendering modern internet encryption obsolete overnight. 

Let’s clear the air immediately: **RSA-2048 has not been broken.** Classic internet traffic, TLS certificates, and SSH keys remain safe from immediate classical attacks. However, real—and significant—cryptographic developments did occur between November 30 and December 3, 2026. As [The Guardian explained in its November 30 breakdown](https://www.theguardian.com/technology/2026/nov/30/anthropic-encryption-algorithm-data-security-post-quantum-cryptography-claude-explainer), the panic stems from a misunderstanding of theoretical research published by Anthropic and an urgent federal cybersecurity advisory from the U.S. government.

> **TL;DR:** Neither AI nor quantum computers have cracked RSA-2048 in practice. Anthropic published theoretical quantum algorithms targeting **post-quantum lattice cryptography** (ML-KEM and ML-DSA), which still require fault-tolerant quantum hardware that does not exist yet. Meanwhile, the NSA and CISA urged organizations to accelerate their migration toward post-quantum standards.

---

## Timeline: How the Rumor Mill Started

To understand why markets dipped and security teams went on high alert, it helps to look at the exact sequence of events:

* **November 30, 2026 — Anthropic’s Lattice Papers:** Anthropic released four theoretical research papers—developed with assistance from its Claude frontier models—describing a new quantum algorithm aimed at the mathematical foundations of lattice-based cryptography ([The Guardian](https://www.theguardian.com/technology/2026/nov/30/anthropic-encryption-algorithm-data-security-post-quantum-cryptography-claude-explainer)).
* **December 1, 2026 — Rumors Spiral & Security Researchers Push Back:** Unverified claims conflating Anthropic’s findings with an immediate break of **RSA-2048** went viral online, prompting Germany’s Federal Office for Information Security (BSI) to publicly look into the rumors while security teams at [Cloudflare](https://blog.cloudflare.com/pq-is-still-safe/) and [Tenable](https://www.tenable.com/blog/anthropics-lattice-cryptography-papers-what-they-mean-for-post-quantum-security) published technical analyses debunking the panic.
* **December 2, 2026 — NSA, CISA, and ONCD Issue Joint Guidance:** The U.S. National Security Agency ([NSA](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/)), the Cybersecurity and Infrastructure Security Agency ([CISA](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities)), and the White House Office of the National Cyber Director (ONCD) released coordinated statements acknowledging recent AI-assisted cryptographic discoveries and calling for an accelerated transition to Post-Quantum Cryptography (PQC).
* **December 3, 2026 — Industry Coalition Backs Migration:** A coalition of eight major technology firms—including Anthropic, Apple, Cloudflare, Google, Microsoft, and OpenAI—issued a supporting statement urging organizations not to delay PQC adoption, echoed by further industry guidance from [Cisco Security](https://blogs.cisco.com/security/ai-just-stress-tested-post-quantum-cryptography-dont-pause-accelerate) and [Palo Alto Networks Unit 42](https://unit42.paloaltonetworks.com/cryptographic-threat-horizon/).

---

## What Anthropic Actually Discovered

The viral rumors got the target algorithm completely wrong. Anthropic’s November 30 papers do not address integer factorization—the mathematical problem behind **RSA**—nor do they break elliptic-curve cryptography (ECC).

Instead, as detailed in [Tenable’s technical FAQ on the papers](https://www.tenable.com/blog/anthropics-lattice-cryptography-papers-what-they-mean-for-post-quantum-security), the research focuses on **lattice-based cryptography**, specifically the mathematics underlying NIST’s standardized post-quantum algorithms:

* **ML-KEM** (Module-Lattice-Based Key-Encapsulation Mechanism, formerly Kyber)
* **ML-DSA** (Module-Lattice-Based Digital Signature Algorithm, formerly Dilithium)

According to [Cloudflare’s December 1 security assessment](https://blog.cloudflare.com/pq-is-still-safe/), Anthropic’s researchers—aided by AI mathematical reasoning—outlined a theoretical quantum algorithm capable of weakening certain lattice assumptions. Crucially, **this is not a classical attack**. Executing the algorithm requires large-scale, fault-tolerant quantum computers that do not currently exist. As [Cisco’s security team emphasized](https://blogs.cisco.com/security/ai-just-stress-tested-post-quantum-cryptography-dont-pause-accelerate), post-quantum cryptography in production today remains safe, though the findings prove that AI can stress-test and accelerate cryptanalysis faster than previously projected.

---

## What the NSA and CISA Actually Said

On December 2, the [NSA published an advisory](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/) directed at owners, operators, and vendors of National Security Systems (NSS), alongside a [joint statement from CISA and ONCD](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities) referencing [Executive Order 14412 (*Securing the Nation Against Advanced Cryptographic Attacks*)](https://www.whitehouse.gov/presidential-actions/2026/06/securing-the-nation-against-advanced-cryptographic-attacks/), signed in June 2026.

Key takeaways from the federal guidance and [Palo Alto Networks Unit 42’s threat horizon analysis](https://unit42.paloaltonetworks.com/cryptographic-threat-horizon/) include:

1. **No Immediate Widespread Threat:** Federal agencies explicitly assessed—in consultation with frontier AI labs—that these recent discoveries do not pose an immediate, widespread threat to everyday internet encryption ([CISA & ONCD Joint Statement](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities)).
2. **"Harvest Now, Decrypt Later" Remains the Primary Risk:** Adversaries can intercept and store encrypted traffic today with the intention of decrypting sensitive long-lived data once quantum hardware matures ([NSA Press Release](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/)).
3. **Cryptographic Agility Is Mandatory:** Organizations must design systems so cryptographic primitives can be swapped out quickly if a specific post-quantum standard is weakened in the future ([Unit 42](https://unit42.paloaltonetworks.com/cryptographic-threat-horizon/), [Cisco Security](https://blogs.cisco.com/security/ai-just-stress-tested-post-quantum-cryptography-dont-pause-accelerate)).

---

## Practical Steps for Developers and Sysadmins

Even though RSA-2048 has not fallen today, treating this week as a wake-up call is the right move. Based on recommendations from the [NSA](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/), [CISA](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities), and [Cloudflare](https://blog.cloudflare.com/pq-is-still-safe/), developers and system administrators should focus on three immediate actions:

### 1. Audit Your Cryptographic Inventory
Identify where legacy RSA-1024, RSA-2048, and static elliptic-curve keys are hardcoded across TLS endpoints, SSH configurations, VPNs, and code-signing pipelines. You can quickly inspect the public key parameters of any live TLS certificate using OpenSSL:

```bash
openssl s_client -connect example.com:443 -servername example.com </dev/null 2>/dev/null \
  | openssl x509 -noout -text \
  | grep -E "Public Key Algorithm:|Public-Key:"
```

### 2. Enforce TLS 1.3 and Hybrid Key Exchange
Ensure your reverse proxies (Nginx, Caddy, Cloudflare) default to **TLS 1.3** and enable hybrid post-quantum key exchange (`X25519MLKEM768`) where supported ([Cloudflare](https://blog.cloudflare.com/pq-is-still-safe/)). Hybrid key exchange combines classical elliptic-curve security with post-quantum protection—meaning an attacker must break *both* algorithms to compromise the session.

For example, in **Nginx** (built with OpenSSL 3.5+ or BoringSSL), explicitly prioritize `X25519MLKEM768` alongside classical curves:

```nginx
ssl_protocols TLSv1.3;
ssl_ecdh_curve X25519MLKEM768:X25519:prime256v1:secp384r1;
ssl_prefer_server_ciphers off;
```

### 3. Retire Legacy RSA-1024 Immediately
If you have internal services or legacy devices still relying on **RSA-1024**, decommission or upgrade them immediately. Where post-quantum algorithms cannot yet be deployed due to legacy hardware constraints, federal guidance recommends using **RSA-3072** or modern elliptic curves (such as `Ed25519` for SSH) as an interim measure while planning full PQC migration ([NSA](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/)).

To replace legacy RSA keys on servers and developer machines, generate modern `Ed25519` (or `RSA-3072` for older systems) SSH keys:

```bash
# Recommended modern standard
ssh-keygen -t ed25519 -C "admin@example.com"

# Interim fallback for legacy systems that do not support Ed25519
ssh-keygen -t rsa -b 3072 -C "legacy-host@example.com"
```

---

## Bibliography & Primary Sources

1. **National Security Agency (NSA).** (2026, December 2). [*NSA Advises Immediate Transition to Post-Quantum Cryptography to Protect National Security Systems*](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/) (Press Release / Cybersecurity Advisory).
2. **Cybersecurity and Infrastructure Security Agency (CISA) & Office of the National Cyber Director (ONCD).** (2026, December 2). [*Joint Statement on Recent Advances in Cryptographic and Cybersecurity Capabilities*](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities).
3. **The White House.** (2026, June). [*Executive Order 14412: Securing the Nation Against Advanced Cryptographic Attacks*](https://www.whitehouse.gov/presidential-actions/2026/06/securing-the-nation-against-advanced-cryptographic-attacks/).
4. **Cloudflare Security Research.** (2026, December 1). [*Post-Quantum Cryptography Is Still Safe*](https://blog.cloudflare.com/pq-is-still-safe/).
5. **Tenable Research.** (2026, December 1). [*Anthropic Lattice Cryptography FAQ: What the ML-KEM Papers Mean for Post-Quantum Security*](https://www.tenable.com/blog/anthropics-lattice-cryptography-papers-what-they-mean-for-post-quantum-security).
6. **Cisco Security Blog.** (2026, December 3). [*AI Just Stress-Tested Post-Quantum Cryptography. Don’t Pause. Accelerate.*](https://blogs.cisco.com/security/ai-just-stress-tested-post-quantum-cryptography-dont-pause-accelerate)
7. **Palo Alto Networks Unit 42.** (2026, December 3). [*Perspectives on the Cryptographic Threat Horizon*](https://unit42.paloaltonetworks.com/cryptographic-threat-horizon/).
8. **The Guardian.** (2026, November 30). [*What Is Anthropic’s Encryption Breakthrough and How Will It Affect Data Security?*](https://www.theguardian.com/technology/2026/nov/30/anthropic-encryption-algorithm-data-security-post-quantum-cryptography-claude-explainer)
