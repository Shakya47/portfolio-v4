import { useEffect, useState } from 'react';
import { Depth, DepthLevel, DepthSlot, DepthVisual } from '@unfold-mdx/react';
import '@unfold-mdx/react/theme.css';
import '../../styles/unfold-theme.css';

const TARGETS: Record<number, string[]> = {
  0: ['nid-extension', 'nid-pip'],
  1: ['nid-shadow', 'nid-pip'],
  2: ['nid-indexeddb'],
  3: ['nid-worker'],
};

const TARGET_LABELS: Record<number, string> = {
  0: 'PipWrapper opens a native always-on-top Document PiP window for the active note.',
  1: 'Shadow DOM isolates extension styles from the host page and PiP window.',
  2: 'Notes persist locally in IndexedDB and Chrome storage for instant offline editing.',
  3: 'Optional encrypted sync pushes AES-GCM-256 blobs to your Cloudflare Worker.',
};

export default function NoteItDownWalkthrough() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="reactive-surface h-[360px] border border-[#1B1E26] flex items-center justify-center font-mono text-[11px] text-[#6E717A]">
        Loading Note It Down architecture walkthrough…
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
          <span className="text-[#ECEFF4] font-medium tracking-wider">EDITOR &amp; PIP ARCHITECTURE</span>
          <span className="text-[#6E717A] text-[10px]">[@unfold-mdx/react]</span>
        </div>
        <span className="text-[10px] text-[#6E717A] uppercase tracking-wider">
          Step through the prose and extension topology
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
        <DepthLevel label="Float with PipWrapper">
          Note It Down wraps its React editor in PipWrapper from Pip-It-Up so any note can pop out of the browser drawer into an always-on-top desktop window while you read docs or watch videos.
        </DepthLevel>
        <DepthLevel label="Isolate extension styles">
          Note It Down wraps its React editor in PipWrapper from Pip-It-Up so any note can pop out of the browser drawer into an always-on-top desktop window while you read docs or watch videos. Because the extension injects UI across arbitrary websites, a Shadow DOM boundary keeps host page stylesheets from breaking the editor layout or leaking into the floating window.
        </DepthLevel>
        <DepthLevel label="Persist locally first">
          Note It Down wraps its React editor in PipWrapper from Pip-It-Up so any note can pop out of the browser drawer into an always-on-top desktop window while you read docs or watch videos. Because the extension injects UI across arbitrary websites, a Shadow DOM boundary keeps host page stylesheets from breaking the editor layout or leaking into the floating window. Every keystroke is saved immediately to local IndexedDB so editing works offline with zero network latency, and closing the PiP window simply returns focus without dropping drafts.
        </DepthLevel>
        <DepthLevel label="Sync encrypted blobs">
          Note It Down wraps its React editor in PipWrapper from Pip-It-Up so any note can pop out of the browser drawer into an always-on-top desktop window while you read docs or watch videos. Because the extension injects UI across arbitrary websites, a Shadow DOM boundary keeps host page stylesheets from breaking the editor layout or leaking into the floating window. Every keystroke is saved immediately to local IndexedDB so editing works offline with zero network latency, and closing the PiP window simply returns focus without dropping drafts. When cross-device sync is enabled, the background service worker encrypts notes with AES-GCM-256 and exchanges opaque blobs through your Cloudflare Worker.
        </DepthLevel>

        <DepthSlot area="right">
          <DepthVisual targets={TARGETS} targetLabels={TARGET_LABELS}>
            <div className="space-y-3">
              <div className="font-mono text-[10px] text-[#6E717A] uppercase tracking-wider border-b border-[#1B1E26] pb-2">
                EXTENSION &amp; SYNC TOPOLOGY
              </div>
              <svg viewBox="0 0 320 270" className="w-full h-auto block font-mono" role="img" aria-label="Note It Down architecture diagram">
                <g id="nid-extension">
                  <rect x="16" y="16" width="132" height="48" fill="#060709" stroke="#2D3340" />
                  <text x="26" y="36" fill="#ECEFF4" fontSize="10" fontWeight="600">MV3 Extension</text>
                  <text x="26" y="51" fill="#6E717A" fontSize="8">React + EditorOverlay</text>
                </g>

                <g id="nid-pip">
                  <rect x="172" y="16" width="132" height="48" fill="#060709" stroke="#2D3340" />
                  <text x="182" y="36" fill="#E0A86B" fontSize="10" fontWeight="600">Document PiP</text>
                  <text x="182" y="51" fill="#6E717A" fontSize="8">@pip-it-up/react</text>
                </g>

                <line x1="148" y1="40" x2="172" y2="40" stroke="#2D3340" strokeWidth="1.5" />

                <g id="nid-shadow">
                  <rect x="16" y="100" width="288" height="44" fill="#060709" stroke="#2D3340" />
                  <text x="28" y="119" fill="#598CAD" fontSize="10" fontWeight="600">Shadow DOM Style Boundary</text>
                  <text x="28" y="134" fill="#6E717A" fontSize="8">Zero CSS collisions with host pages</text>
                </g>

                <line x1="82" y1="64" x2="82" y2="100" stroke="#2D3340" strokeWidth="1.5" />
                <line x1="238" y1="64" x2="238" y2="100" stroke="#2D3340" strokeWidth="1.5" />

                <g id="nid-indexeddb">
                  <rect x="16" y="182" width="132" height="52" fill="#060709" stroke="#2D3340" />
                  <text x="26" y="203" fill="#34D399" fontSize="10" fontWeight="600">IndexedDB</text>
                  <text x="26" y="218" fill="#6E717A" fontSize="8">Offline-first notes</text>
                </g>

                <g id="nid-worker">
                  <rect x="172" y="182" width="132" height="52" fill="#060709" stroke="#2D3340" />
                  <text x="182" y="203" fill="#E0A86B" fontSize="10" fontWeight="600">CF Worker + KV</text>
                  <text x="182" y="218" fill="#6E717A" fontSize="8">AES-GCM-256 Blobs</text>
                </g>

                <line x1="82" y1="144" x2="82" y2="182" stroke="#2D3340" strokeWidth="1.5" />
                <line x1="148" y1="208" x2="172" y2="208" stroke="#2D3340" strokeWidth="1.5" />
              </svg>
            </div>
          </DepthVisual>
        </DepthSlot>
      </Depth>
    </div>
  );
}
