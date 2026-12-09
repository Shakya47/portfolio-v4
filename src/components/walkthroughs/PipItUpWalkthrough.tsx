import { useEffect, useState } from 'react';
import { Depth, DepthLevel, DepthSlot, DepthVisual } from '@unfold-mdx/react';
import '@unfold-mdx/react/theme.css';
import '../../styles/unfold-theme.css';

const TARGETS: Record<number, string[]> = {
  0: ['pip-measure', 'pip-open'],
  1: ['pip-styles', 'pip-observer'],
  2: ['pip-portal', 'pip-restore'],
};

const TARGET_LABELS: Record<number, string> = {
  0: 'ResizeObserver measures the node and opens a sized Document PiP window.',
  1: 'MutationObserver mirrors head stylesheets and runtime CSS-in-JS updates into the PiP window.',
  2: 'The live DOM subtree moves into the PiP document and returns to its placeholder on pagehide.',
};

export default function PipItUpWalkthrough() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="reactive-surface h-[360px] border border-[#1B1E26] flex items-center justify-center font-mono text-[11px] text-[#6E717A]">
        Loading Pip-It-Up core walkthrough…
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
          <span className="text-[#ECEFF4] font-medium tracking-wider">CORE ENGINE WALKTHROUGH</span>
          <span className="text-[#6E717A] text-[10px]">[@pip-it-up/core]</span>
        </div>
        <span className="text-[10px] text-[#6E717A] uppercase tracking-wider">
          Step through the prose and lifecycle diagram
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
        <DepthLevel label="Measure and spawn window">
          Before opening a floating window, the core reads the component bounding box with ResizeObserver so the Document Picture-in-Picture window spawns at the exact dimensions of the widget. This avoids jarring layout shifts and unwanted scrollbars on first paint.
        </DepthLevel>
        <DepthLevel label="Clone and watch styles">
          Before opening a floating window, the core reads the component bounding box with ResizeObserver so the Document Picture-in-Picture window spawns at the exact dimensions of the widget. This avoids jarring layout shifts and unwanted scrollbars on first paint. Because a fresh PiP document starts with an empty head, the core clones all existing stylesheets and attaches a MutationObserver to mirror any runtime Tailwind or CSS-in-JS updates automatically.
        </DepthLevel>
        <DepthLevel label="Move node and restore">
          Before opening a floating window, the core reads the component bounding box with ResizeObserver so the Document Picture-in-Picture window spawns at the exact dimensions of the widget. This avoids jarring layout shifts and unwanted scrollbars on first paint. Because a fresh PiP document starts with an empty head, the core clones all existing stylesheets and attaches a MutationObserver to mirror any runtime Tailwind or CSS-in-JS updates automatically. Finally, it reparents the live DOM subtree into the floating window instead of re-mounting it, preserving React state, timers, and scroll position until pagehide restores the node to its original placeholder.
        </DepthLevel>

        <DepthSlot area="right">
          <DepthVisual targets={TARGETS} targetLabels={TARGET_LABELS}>
            <div className="space-y-3">
              <div className="font-mono text-[10px] text-[#6E717A] uppercase tracking-wider border-b border-[#1B1E26] pb-2">
                DOCUMENT PIP LIFECYCLE
              </div>
              <svg viewBox="0 0 320 260" className="w-full h-auto block font-mono" role="img" aria-label="Pip-It-Up Document PiP lifecycle diagram">
                <g id="pip-measure">
                  <rect x="16" y="16" width="132" height="48" fill="#060709" stroke="#2D3340" />
                  <text x="26" y="36" fill="#ECEFF4" fontSize="10" fontWeight="600">ResizeObserver</text>
                  <text x="26" y="51" fill="#6E717A" fontSize="8">Measure BoundingBox</text>
                </g>

                <g id="pip-open">
                  <rect x="172" y="16" width="132" height="48" fill="#060709" stroke="#2D3340" />
                  <text x="182" y="36" fill="#E0A86B" fontSize="10" fontWeight="600">requestWindow()</text>
                  <text x="182" y="51" fill="#6E717A" fontSize="8">Spawn PiP Window</text>
                </g>

                <line x1="148" y1="40" x2="172" y2="40" stroke="#2D3340" strokeWidth="1.5" />

                <g id="pip-styles">
                  <rect x="16" y="102" width="132" height="48" fill="#060709" stroke="#2D3340" />
                  <text x="26" y="122" fill="#598CAD" fontSize="10" fontWeight="600">Style Cloner</text>
                  <text x="26" y="137" fill="#6E717A" fontSize="8">Copy CSS &amp; Fonts</text>
                </g>

                <g id="pip-observer">
                  <rect x="172" y="102" width="132" height="48" fill="#060709" stroke="#2D3340" />
                  <text x="182" y="122" fill="#598CAD" fontSize="10" fontWeight="600">MutationObserver</text>
                  <text x="182" y="137" fill="#6E717A" fontSize="8">Sync Live Head Edits</text>
                </g>

                <line x1="238" y1="64" x2="238" y2="102" stroke="#2D3340" strokeWidth="1.5" />
                <line x1="148" y1="126" x2="172" y2="126" stroke="#2D3340" strokeWidth="1.5" />

                <g id="pip-portal">
                  <rect x="16" y="188" width="132" height="48" fill="#060709" stroke="#2D3340" />
                  <text x="26" y="208" fill="#34D399" fontSize="10" fontWeight="600">DOM Reparent</text>
                  <text x="26" y="223" fill="#6E717A" fontSize="8">Keep React State</text>
                </g>

                <g id="pip-restore">
                  <rect x="172" y="188" width="132" height="48" fill="#060709" stroke="#2D3340" />
                  <text x="182" y="208" fill="#E0A86B" fontSize="10" fontWeight="600">pagehide Hook</text>
                  <text x="182" y="223" fill="#6E717A" fontSize="8">Restore to Placeholder</text>
                </g>

                <line x1="82" y1="150" x2="82" y2="188" stroke="#2D3340" strokeWidth="1.5" />
                <line x1="148" y1="212" x2="172" y2="212" stroke="#2D3340" strokeWidth="1.5" />
              </svg>
            </div>
          </DepthVisual>
        </DepthSlot>
      </Depth>
    </div>
  );
}
