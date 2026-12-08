import { useEffect, useState } from 'react';
import { Depth, DepthLevel, DepthSlot, DepthVisual } from '@unfold-mdx/react';
import '@unfold-mdx/react/theme.css';
import '../../styles/unfold-theme.css';

const TARGETS: Record<number, string[]> = {
  0: ['lp-raw', 'lp-wire'],
  1: ['lp-group', 'lp-payload'],
  2: ['lp-frac', 'lp-db'],
};

const TARGET_LABELS: Record<number, string> = {
  0: 'Legacy pipeline dumped 13,000 raw pricing rows (240 MB) to the Angular client.',
  1: 'Kotlin server-side grouping aggregates rules before serialization, cutting payload to 3 MB.',
  2: 'Fractional indexing computes a midpoint rank string for O(1) single-row drag-and-drop updates.',
};

export default function LenderPriceWalkthrough() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="reactive-surface h-[360px] border border-[#1B1E26] flex items-center justify-center font-mono text-[11px] text-[#6E717A]">
        Loading pipeline optimization walkthrough…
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
          <span className="text-[#ECEFF4] font-medium tracking-wider">PRICING PIPELINE &amp; FRACTIONAL INDEXING</span>
          <span className="text-[#6E717A] text-[10px]">[@unfold-mdx/react]</span>
        </div>
        <span className="text-[10px] text-[#6E717A] uppercase tracking-wider">
          9 min → &lt;1 min · O(1) Reorder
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
        <DepthLevel label="Eliminate raw row dumps">
          Originally, the pricing engine streamed 13,000 ungrouped mortgage rules over HTTP, creating a 240 MB payload that stalled the browser for up to 9 minutes while Angular parsed and grouped the rows in memory.
        </DepthLevel>
        <DepthLevel label="Aggregate on Kotlin JVM">
          Originally, the pricing engine streamed 13,000 ungrouped mortgage rules over HTTP, creating a 240 MB payload that stalled the browser for up to 9 minutes while Angular parsed and grouped the rows in memory. Moving rule grouping and tier projection into the Kotlin service shrank the wire payload from 240 MB to 3 MB and cut end-to-end turnaround to under 1 minute.
        </DepthLevel>
        <DepthLevel label="Reorder with fractional index">
          Originally, the pricing engine streamed 13,000 ungrouped mortgage rules over HTTP, creating a 240 MB payload that stalled the browser for up to 9 minutes while Angular parsed and grouped the rows in memory. Moving rule grouping and tier projection into the Kotlin service shrank the wire payload from 240 MB to 3 MB and cut end-to-end turnaround to under 1 minute. For drag-and-drop rule ordering, fractional indexing computes a lexicographic midpoint key between neighboring rows, turning full-table rewrites into O(1) single-row updates with zero lock contention.
        </DepthLevel>

        <DepthSlot area="right">
          <DepthVisual targets={TARGETS} targetLabels={TARGET_LABELS}>
            <div className="space-y-3">
              <div className="font-mono text-[10px] text-[#6E717A] uppercase tracking-wider border-b border-[#1B1E26] pb-2">
                PIPELINE &amp; REORDER FLOW
              </div>
              <svg viewBox="0 0 320 260" className="w-full h-auto block font-mono" role="img" aria-label="Lender Price optimization diagram">
                <g id="lp-raw">
                  <rect x="16" y="16" width="132" height="48" fill="#060709" stroke="#2D3340" />
                  <text x="26" y="36" fill="#ECEFF4" fontSize="10" fontWeight="600">13,000 Raw Rules</text>
                  <text x="26" y="51" fill="#6E717A" fontSize="8">Legacy 240 MB Dump</text>
                </g>

                <g id="lp-wire">
                  <rect x="172" y="16" width="132" height="48" fill="#060709" stroke="#2D3340" />
                  <text x="182" y="36" fill="#E0A86B" fontSize="10" fontWeight="600">Browser Stall</text>
                  <text x="182" y="51" fill="#6E717A" fontSize="8">9 min Turnaround</text>
                </g>

                <line x1="148" y1="40" x2="172" y2="40" stroke="#2D3340" strokeWidth="1.5" />

                <g id="lp-group">
                  <rect x="16" y="102" width="132" height="48" fill="#060709" stroke="#2D3340" />
                  <text x="26" y="122" fill="#34D399" fontSize="10" fontWeight="600">Kotlin Grouping</text>
                  <text x="26" y="137" fill="#6E717A" fontSize="8">Server-Side Aggregate</text>
                </g>

                <g id="lp-payload">
                  <rect x="172" y="102" width="132" height="48" fill="#060709" stroke="#2D3340" />
                  <text x="182" y="122" fill="#34D399" fontSize="10" fontWeight="600">3 MB Payload</text>
                  <text x="182" y="137" fill="#6E717A" fontSize="8">&lt;1 min · 89% Faster</text>
                </g>

                <line x1="148" y1="126" x2="172" y2="126" stroke="#2D3340" strokeWidth="1.5" />

                <g id="lp-frac">
                  <rect x="16" y="188" width="132" height="48" fill="#060709" stroke="#2D3340" />
                  <text x="26" y="208" fill="#598CAD" fontSize="10" fontWeight="600">Fractional Index</text>
                  <text x="26" y="223" fill="#6E717A" fontSize="8">between(prev, next)</text>
                </g>

                <g id="lp-db">
                  <rect x="172" y="188" width="132" height="48" fill="#060709" stroke="#2D3340" />
                  <text x="182" y="208" fill="#E0A86B" fontSize="10" fontWeight="600">O(1) Row Update</text>
                  <text x="182" y="223" fill="#6E717A" fontSize="8">Zero Table Locks</text>
                </g>

                <line x1="148" y1="212" x2="172" y2="212" stroke="#2D3340" strokeWidth="1.5" />
              </svg>
            </div>
          </DepthVisual>
        </DepthSlot>
      </Depth>
    </div>
  );
}
