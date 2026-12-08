import { useEffect, useState } from 'react';
import { Depth, DepthLevel, DepthSlot, DepthVisual } from '@unfold-mdx/react';
import '@unfold-mdx/react/theme.css';
import '../../styles/unfold-theme.css';

const TARGETS: Record<number, string[]> = {
  0: ['node-client', 'node-hkdf'],
  1: ['edge-get', 'node-worker'],
  2: ['node-merge', 'node-aes'],
  3: ['edge-put', 'node-hmac'],
  4: ['node-cas', 'node-kv'],
};

const TARGET_LABELS: Record<number, string> = {
  0: 'Browser derives address, encryptionKey, and verifyKey from the raw token using HKDF-SHA-256.',
  1: 'Client fetches the encrypted blob from the Cloudflare Worker via GET /v1/:address.',
  2: 'Client merges local and remote notes, then encrypts the payload locally with AES-GCM-256.',
  3: 'Worker verifies the HMAC writeToken against the stored verifyKey without knowing the raw secret.',
  4: 'Worker performs a Compare-and-Swap hash check before committing the new encrypted blob to KV.',
};

export default function ZeroKnowledgeSyncWalkthrough() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="reactive-surface h-[440px] border border-[#1B1E26] flex items-center justify-center font-mono text-[11px] text-[#6E717A]">
        Loading interactive sync sequence walkthrough…
      </div>
    );
  }

  return (
    <div className="unfold-themed reactive-surface p-5 sm:p-8 relative border border-[#1B1E26] text-[#ECEFF4]">
      <div className="screw absolute top-3 left-3"></div>
      <div className="screw absolute top-3 right-3"></div>
      <div className="screw absolute bottom-3 left-3"></div>
      <div className="screw absolute bottom-3 right-3"></div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1B1E26] pb-3 mb-5 font-mono text-xs">
        <div className="flex items-center gap-2.5">
          <span className="w-1.5 h-1.5 bg-[#34D399] shadow-[0_0_8px_#34D399]"></span>
          <span className="text-[#ECEFF4] font-medium tracking-wider">SYNC SEQUENCE WALKTHROUGH</span>
          <span className="text-[#6E717A] text-[10px]">[@unfold-mdx/react]</span>
        </div>
        <span className="text-[10px] text-[#6E717A] uppercase tracking-wider">
          Step through the protocol and zero-knowledge boundary
        </span>
      </div>

      <Depth
        show="prose"
        orientation="horizontal"
        ratio={0.52}
        resizable
        indicators
        buttonVariant="arrow"
      >
        <DepthLevel label="Derive HKDF keys">
          Instead of sending a password to a server, the browser runs your raw sync token through HKDF-SHA-256 to derive three separate keys: a lookup address, an encryption key, and a verification key. Because the encryption key is non-extractable and stays in browser memory, the server can never decrypt your notes.
        </DepthLevel>
        <DepthLevel label="Fetch remote blob">
          Instead of sending a password to a server, the browser runs your raw sync token through HKDF-SHA-256 to derive three separate keys: a lookup address, an encryption key, and a verification key. Because the encryption key is non-extractable and stays in browser memory, the server can never decrypt your notes. When a sync begins, the client fetches the opaque encrypted blob stored at that derived address from the Cloudflare Worker and decrypts it locally.
        </DepthLevel>
        <DepthLevel label="Merge and encrypt">
          Instead of sending a password to a server, the browser runs your raw sync token through HKDF-SHA-256 to derive three separate keys: a lookup address, an encryption key, and a verification key. Because the encryption key is non-extractable and stays in browser memory, the server can never decrypt your notes. When a sync begins, the client fetches the opaque encrypted blob stored at that derived address from the Cloudflare Worker and decrypts it locally. Local and remote notes are then merged deterministically by timestamp, creating a conflict copy if both devices edited the same note, before re-encrypting the database with AES-GCM-256.
        </DepthLevel>
        <DepthLevel label="Verify HMAC signature">
          Instead of sending a password to a server, the browser runs your raw sync token through HKDF-SHA-256 to derive three separate keys: a lookup address, an encryption key, and a verification key. Because the encryption key is non-extractable and stays in browser memory, the server can never decrypt your notes. When a sync begins, the client fetches the opaque encrypted blob stored at that derived address from the Cloudflare Worker and decrypts it locally. Local and remote notes are then merged deterministically by timestamp, creating a conflict copy if both devices edited the same note, before re-encrypting the database with AES-GCM-256. To authorize the upload without revealing the raw token, the client signs a static tag with HMAC-SHA-256, and the worker checks it against the stored verification key.
        </DepthLevel>
        <DepthLevel label="Compare-and-swap write">
          Instead of sending a password to a server, the browser runs your raw sync token through HKDF-SHA-256 to derive three separate keys: a lookup address, an encryption key, and a verification key. Because the encryption key is non-extractable and stays in browser memory, the server can never decrypt your notes. When a sync begins, the client fetches the opaque encrypted blob stored at that derived address from the Cloudflare Worker and decrypts it locally. Local and remote notes are then merged deterministically by timestamp, creating a conflict copy if both devices edited the same note, before re-encrypting the database with AES-GCM-256. To authorize the upload without revealing the raw token, the client signs a static tag with HMAC-SHA-256, and the worker checks it against the stored verification key. Before writing to Cloudflare KV, the worker compares the previous blob hash to guard against race conditions, returning 409 Conflict if another device synced first so the client can re-merge safely.
        </DepthLevel>

        <DepthSlot area="right">
          <DepthVisual targets={TARGETS} targetLabels={TARGET_LABELS}>
            <div className="space-y-3">
              <div className="flex items-center justify-between font-mono text-[10px] text-[#6E717A] uppercase tracking-wider border-b border-[#1B1E26] pb-2">
                <span>ZERO-KNOWLEDGE BOUNDARY</span>
                <span className="text-[#34D399]">AES-GCM-256</span>
              </div>
              <svg
                viewBox="0 0 360 410"
                className="w-full h-auto block font-mono"
                role="img"
                aria-label="Zero-knowledge sync architecture diagram"
              >
                <rect x="8" y="8" width="344" height="196" fill="#0D0F14" stroke="#1B1E26" strokeDasharray="4 4" />
                <text x="18" y="24" fill="#6E717A" fontSize="9">CLIENT BROWSER (TRUSTED)</text>

                <g id="node-client">
                  <rect x="20" y="36" width="144" height="44" fill="#060709" stroke="#2D3340" />
                  <text x="32" y="55" fill="#ECEFF4" fontSize="10" fontWeight="600">Extension UI</text>
                  <text x="32" y="70" fill="#6E717A" fontSize="8">Raw Sync Token</text>
                </g>

                <g id="node-hkdf">
                  <rect x="196" y="36" width="144" height="44" fill="#060709" stroke="#2D3340" />
                  <text x="208" y="55" fill="#598CAD" fontSize="10" fontWeight="600">HKDF-SHA-256</text>
                  <text x="208" y="70" fill="#6E717A" fontSize="8">Split 3 Keys</text>
                </g>

                <line x1="164" y1="58" x2="196" y2="58" stroke="#2D3340" strokeWidth="1.5" />

                <g id="node-merge">
                  <rect x="20" y="128" width="144" height="52" fill="#060709" stroke="#2D3340" />
                  <text x="32" y="149" fill="#ECEFF4" fontSize="10" fontWeight="600">mergeNotes()</text>
                  <text x="32" y="165" fill="#6E717A" fontSize="8">Version + Conflict Copy</text>
                </g>

                <g id="node-aes">
                  <rect x="196" y="128" width="144" height="52" fill="#060709" stroke="#2D3340" />
                  <text x="208" y="149" fill="#34D399" fontSize="10" fontWeight="600">AES-GCM-256</text>
                  <text x="208" y="165" fill="#6E717A" fontSize="8">Encrypt / Decrypt Blob</text>
                </g>

                <line x1="268" y1="80" x2="268" y2="128" stroke="#2D3340" strokeWidth="1.5" />
                <line x1="164" y1="154" x2="196" y2="154" stroke="#2D3340" strokeWidth="1.5" />

                <g id="edge-get">
                  <line x1="92" y1="180" x2="92" y2="256" stroke="#2D3340" strokeWidth="1.5" />
                  <text x="20" y="228" fill="#598CAD" fontSize="8">GET /v1/:addr</text>
                </g>
                <g id="edge-put">
                  <line x1="268" y1="180" x2="268" y2="256" stroke="#2D3340" strokeWidth="1.5" />
                  <text x="276" y="228" fill="#E0A86B" fontSize="8">PUT + HMAC</text>
                </g>

                <rect x="8" y="244" width="344" height="158" fill="#0D0F14" stroke="#1B1E26" strokeDasharray="4 4" />
                <text x="18" y="260" fill="#6E717A" fontSize="9">CLOUDFLARE EDGE (SERVER-BLIND)</text>

                <g id="node-worker">
                  <rect x="20" y="272" width="144" height="44" fill="#060709" stroke="#2D3340" />
                  <text x="32" y="291" fill="#ECEFF4" fontSize="10" fontWeight="600">Edge Worker</text>
                  <text x="32" y="306" fill="#6E717A" fontSize="8">Blob + Hash Lookup</text>
                </g>

                <g id="node-hmac">
                  <rect x="196" y="272" width="144" height="44" fill="#060709" stroke="#2D3340" />
                  <text x="208" y="291" fill="#E0A86B" fontSize="10" fontWeight="600">HMAC Verify</text>
                  <text x="208" y="306" fill="#6E717A" fontSize="8">writeToken vs verifyKey</text>
                </g>

                <g id="node-cas">
                  <rect x="20" y="340" width="144" height="46" fill="#060709" stroke="#2D3340" />
                  <text x="32" y="359" fill="#ECEFF4" fontSize="10" fontWeight="600">CAS Check</text>
                  <text x="32" y="374" fill="#6E717A" fontSize="8">409 Conflict if stale</text>
                </g>

                <g id="node-kv">
                  <rect x="196" y="340" width="144" height="46" fill="#060709" stroke="#2D3340" />
                  <text x="208" y="359" fill="#34D399" fontSize="10" fontWeight="600">Cloudflare KV</text>
                  <text x="208" y="374" fill="#6E717A" fontSize="8">Opaque Encrypted Blob</text>
                </g>

                <line x1="164" y1="294" x2="196" y2="294" stroke="#2D3340" strokeWidth="1.5" />
                <line x1="268" y1="316" x2="92" y2="340" stroke="#2D3340" strokeWidth="1.5" />
                <line x1="164" y1="363" x2="196" y2="363" stroke="#2D3340" strokeWidth="1.5" />
              </svg>
            </div>
          </DepthVisual>
        </DepthSlot>
      </Depth>
    </div>
  );
}
