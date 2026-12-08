import { useEffect, useState } from 'react';
import { Depth, DepthLevel, DepthSlot, DepthVisual } from '@unfold-mdx/react';
import '@unfold-mdx/react/theme.css';
import '../styles/unfold-theme.css';

const TARGETS: Record<number, string[]> = {
  0: ['uc-tier', 'uc-diff'],
  1: ['uc-diff', 'uc-visual'],
  2: ['uc-visual', 'uc-controls'],
};

const TARGET_LABELS: Record<number, string> = {
  0: 'Cumulative DepthLevel snapshots feed into sentenceDiff().',
  1: 'Added sentences highlight in place while DepthVisual syncs diagram nodes.',
  2: 'Headless controls step through depth tiers without scroll jumps or accordions.',
};

export default function UnfoldCardDemo() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="reactive-surface h-[300px] border border-[#1B1E26] flex items-center justify-center font-mono text-[11px] text-[#6E717A]">
        Loading live Unfold-MDX architecture demo…
      </div>
    );
  }

  return (
    <div className="unfold-themed reactive-surface p-5 sm:p-6 relative border border-[#1B1E26] text-[#ECEFF4]">
      <div className="screw absolute top-3 left-3"></div>
      <div className="screw absolute top-3 right-3"></div>
      <div className="screw absolute bottom-3 left-3"></div>
      <div className="screw absolute bottom-3 right-3"></div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1B1E26] pb-3 mb-4 font-mono text-[11px]">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-[#34D399] animate-pulse shadow-[0_0_8px_#34D399]"></span>
          <span className="text-[#ECEFF4] tracking-wider uppercase">SYSTEM ARCHITECTURE</span>
          <span className="text-[#6E717A] text-[10px]">·</span>
          <span className="text-[#E0A86B] text-[10px] uppercase tracking-wider">Live Demo (powered by itself)</span>
        </div>
        <span className="text-[10px] text-[#6E717A] uppercase tracking-wider">
          Step through to see in-place diffing
        </span>
      </div>

      <Depth
        show="prose"
        orientation="horizontal"
        ratio={0.54}
        resizable
        indicators
        buttonVariant="arrow"
      >
        <DepthLevel label="Cumulative depth tiers">
          Authors write each explanation as a cumulative DepthLevel snapshot so readers start with a concise mental model.
        </DepthLevel>
        <DepthLevel label="In-place sentence diffing">
          Authors write each explanation as a cumulative DepthLevel snapshot so readers start with a concise mental model. As you step deeper, sentenceDiff compares the current tier against the previous one and highlights only the new clauses in place.
        </DepthLevel>
        <DepthLevel label="Synchronized visual targets">
          Authors write each explanation as a cumulative DepthLevel snapshot so readers start with a concise mental model. As you step deeper, sentenceDiff compares the current tier against the previous one and highlights only the new clauses in place. DepthVisual simultaneously highlights matching SVG or Mermaid nodes on the right, keeping prose and architecture diagrams in lockstep without accordions or scroll jumps.
        </DepthLevel>

        <DepthSlot area="right">
          <DepthVisual targets={TARGETS} targetLabels={TARGET_LABELS}>
            <svg viewBox="0 0 320 175" className="w-full h-auto block font-mono" role="img" aria-label="Unfold-MDX system architecture diagram">
              <g id="uc-tier">
                <rect x="12" y="16" width="136" height="48" fill="#060709" stroke="#2D3340" />
                <text x="24" y="36" fill="#ECEFF4" fontSize="10" fontWeight="600">DepthLevel[0..n]</text>
                <text x="24" y="51" fill="#6E717A" fontSize="8">Cumulative Snapshots</text>
              </g>

              <g id="uc-diff">
                <rect x="172" y="16" width="136" height="48" fill="#060709" stroke="#2D3340" />
                <text x="184" y="36" fill="#E0A86B" fontSize="10" fontWeight="600">sentenceDiff()</text>
                <text x="184" y="51" fill="#6E717A" fontSize="8">Highlight New Clauses</text>
              </g>

              <line x1="148" y1="40" x2="172" y2="40" stroke="#2D3340" strokeWidth="1.5" />

              <g id="uc-visual">
                <rect x="172" y="104" width="136" height="48" fill="#060709" stroke="#2D3340" />
                <text x="184" y="124" fill="#34D399" fontSize="10" fontWeight="600">DepthVisual</text>
                <text x="184" y="139" fill="#6E717A" fontSize="8">Sync SVG / Mermaid IDs</text>
              </g>

              <g id="uc-controls">
                <rect x="12" y="104" width="136" height="48" fill="#060709" stroke="#2D3340" />
                <text x="24" y="124" fill="#598CAD" fontSize="10" fontWeight="600">Headless Step</text>
                <text x="24" y="139" fill="#6E717A" fontSize="8">Prev · Dots · Next</text>
              </g>

              <line x1="240" y1="64" x2="240" y2="104" stroke="#2D3340" strokeWidth="1.5" />
              <line x1="148" y1="128" x2="172" y2="128" stroke="#2D3340" strokeWidth="1.5" />
            </svg>
          </DepthVisual>
        </DepthSlot>
      </Depth>
    </div>
  );
}
