import { useEffect, useState } from 'react';
import { Depth, DepthLevel, DepthSlot, DepthVisual } from '@unfold-mdx/react';
import '@unfold-mdx/react/theme.css';
import '../../styles/unfold-theme.css';

const TARGETS: Record<number, string[]> = {
  0: ['um-prose', 'um-diff'],
  1: ['um-visual', 'um-highlight'],
  2: ['um-controls', 'um-announcer'],
};

const TARGET_LABELS: Record<number, string> = {
  0: 'DepthLevel plain text is tokenized on sentence boundaries and diffed against the previous step.',
  1: 'DepthVisual maps the active step to SVG or Mermaid target IDs and sets data-unfold-visual-highlight.',
  2: 'Headless controls update selectedIndex and announce visual changes to screen readers.',
};

export default function UnfoldMdxWalkthrough() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="reactive-surface h-[360px] border border-[#1B1E26] flex items-center justify-center font-mono text-[11px] text-[#6E717A]">
        Loading architecture walkthrough…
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
          <span className="text-[#ECEFF4] font-medium tracking-wider">UNDER THE HOOD</span>
          <span className="text-[#6E717A] text-[10px]">[@unfold-mdx/react]</span>
        </div>
        <span className="text-[10px] text-[#6E717A] uppercase tracking-wider">
          Sentence diffing + visual target sync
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
        <DepthLevel label="Tokenize prose snapshots">
          Each depth tier is written as a cumulative snapshot rather than isolated fragments. The diff engine splits the prose on sentence boundaries and compares step i against step i minus 1 so only newly added or revised sentences light up in place.
        </DepthLevel>
        <DepthLevel label="Sync visual targets">
          Each depth tier is written as a cumulative snapshot rather than isolated fragments. The diff engine splits the prose on sentence boundaries and compares step i against step i minus 1 so only newly added or revised sentences light up in place. Alongside the text, DepthVisual watches the active step index and marks matching SVG or Mermaid diagram nodes with data-unfold-visual-highlight so readers can trace architecture changes visually.
        </DepthLevel>
        <DepthLevel label="Announce and navigate">
          Each depth tier is written as a cumulative snapshot rather than isolated fragments. The diff engine splits the prose on sentence boundaries and compares step i against step i minus 1 so only newly added or revised sentences light up in place. Alongside the text, DepthVisual watches the active step index and marks matching SVG or Mermaid diagram nodes with data-unfold-visual-highlight so readers can trace architecture changes visually. Headless controls and a live region announcer keep keyboard and screen-reader navigation synchronized without forcing a rigid visual theme.
        </DepthLevel>

        <DepthSlot area="right">
          <DepthVisual targets={TARGETS} targetLabels={TARGET_LABELS}>
            <div className="space-y-3">
              <div className="font-mono text-[10px] text-[#6E717A] uppercase tracking-wider border-b border-[#1B1E26] pb-2">
                UNFOLD-MDX ENGINE PIPELINE
              </div>
              <svg viewBox="0 0 320 260" className="w-full h-auto block font-mono" role="img" aria-label="Unfold-MDX internal pipeline diagram">
                <g id="um-prose">
                  <rect x="16" y="16" width="132" height="48" fill="#060709" stroke="#2D3340" />
                  <text x="26" y="36" fill="#ECEFF4" fontSize="10" fontWeight="600">DepthLevel[i]</text>
                  <text x="26" y="51" fill="#6E717A" fontSize="8">Cumulative Snapshot</text>
                </g>

                <g id="um-diff">
                  <rect x="172" y="16" width="132" height="48" fill="#060709" stroke="#2D3340" />
                  <text x="182" y="36" fill="#E0A86B" fontSize="10" fontWeight="600">sentenceDiff()</text>
                  <text x="182" y="51" fill="#6E717A" fontSize="8">Mark Added Clauses</text>
                </g>

                <line x1="148" y1="40" x2="172" y2="40" stroke="#2D3340" strokeWidth="1.5" />

                <g id="um-visual">
                  <rect x="16" y="102" width="132" height="48" fill="#060709" stroke="#2D3340" />
                  <text x="26" y="122" fill="#598CAD" fontSize="10" fontWeight="600">DepthVisual</text>
                  <text x="26" y="137" fill="#6E717A" fontSize="8">targets[selectedIndex]</text>
                </g>

                <g id="um-highlight">
                  <rect x="172" y="102" width="132" height="48" fill="#060709" stroke="#2D3340" />
                  <text x="182" y="122" fill="#34D399" fontSize="10" fontWeight="600">SVG / Mermaid</text>
                  <text x="182" y="137" fill="#6E717A" fontSize="8">Visual Highlight Attr</text>
                </g>

                <line x1="82" y1="64" x2="82" y2="102" stroke="#2D3340" strokeWidth="1.5" />
                <line x1="148" y1="126" x2="172" y2="126" stroke="#2D3340" strokeWidth="1.5" />

                <g id="um-controls">
                  <rect x="16" y="188" width="132" height="48" fill="#060709" stroke="#2D3340" />
                  <text x="26" y="208" fill="#E0A86B" fontSize="10" fontWeight="600">DepthContext</text>
                  <text x="26" y="223" fill="#6E717A" fontSize="8">Prev · Dots · Next</text>
                </g>

                <g id="um-announcer">
                  <rect x="172" y="188" width="132" height="48" fill="#060709" stroke="#2D3340" />
                  <text x="182" y="208" fill="#34D399" fontSize="10" fontWeight="600">Live Announcer</text>
                  <text x="182" y="223" fill="#6E717A" fontSize="8">Accessible Step Status</text>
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
