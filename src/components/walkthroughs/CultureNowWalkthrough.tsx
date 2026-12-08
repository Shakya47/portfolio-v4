import { useEffect, useState } from 'react';
import { Depth, DepthLevel, DepthSlot, DepthVisual } from '@unfold-mdx/react';
import '@unfold-mdx/react/theme.css';
import '../../styles/unfold-theme.css';

const TARGETS: Record<number, string[]> = {
  0: ['cn-quirks', 'cn-safari'],
  1: ['cn-roving', 'cn-aria'],
  2: ['cn-defer', 'cn-lighthouse'],
};

const TARGET_LABELS: Record<number, string> = {
  0: 'Resolved 30+ legacy CSS, Safari flex, and z-index layering bugs.',
  1: 'Added roving tabindex and ARIA live announcements for keyboard and screen-reader map navigation.',
  2: 'Deferred heavy map geometry and wired Lighthouse CI gates, cutting FCP from 3.8s to 1.1s.',
};

export default function CultureNowWalkthrough() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="reactive-surface h-[360px] border border-[#1B1E26] flex items-center justify-center font-mono text-[11px] text-[#6E717A]">
        Loading remediation walkthrough…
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
          <span className="text-[#ECEFF4] font-medium tracking-wider">A11Y &amp; VITALS REMEDIATION</span>
          <span className="text-[#6E717A] text-[10px]">[@unfold-mdx/react]</span>
        </div>
        <span className="text-[10px] text-[#6E717A] uppercase tracking-wider">
          3.8s → 1.1s FCP · WCAG 2.1 AA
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
        <DepthLevel label="Triage legacy UI quirks">
          First, we audited cross-browser layout regressions across the civic art map, resolving over 30 Safari flexbox quirks, overlapping modal z-index bugs, and broken responsive breakpoints.
        </DepthLevel>
        <DepthLevel label="Enforce WCAG 2.1 AA">
          First, we audited cross-browser layout regressions across the civic art map, resolving over 30 Safari flexbox quirks, overlapping modal z-index bugs, and broken responsive breakpoints. Next, we replaced unlabelled map pins with a roving tabindex pattern, added ARIA live regions so screen readers announce filtered landmarks, and removed keyboard focus traps inside detail popovers.
        </DepthLevel>
        <DepthLevel label="Automate Lighthouse CI">
          First, we audited cross-browser layout regressions across the civic art map, resolving over 30 Safari flexbox quirks, overlapping modal z-index bugs, and broken responsive breakpoints. Next, we replaced unlabelled map pins with a roving tabindex pattern, added ARIA live regions so screen readers announce filtered landmarks, and removed keyboard focus traps inside detail popovers. Finally, we deferred heavy map geometry bundles and added Lighthouse CI gates, cutting First Contentful Paint from 3.8s to 1.1s and preventing future accessibility regressions.
        </DepthLevel>

        <DepthSlot area="right">
          <DepthVisual targets={TARGETS} targetLabels={TARGET_LABELS}>
            <div className="space-y-3">
              <div className="font-mono text-[10px] text-[#6E717A] uppercase tracking-wider border-b border-[#1B1E26] pb-2">
                REMEDIATION PIPELINE
              </div>
              <svg viewBox="0 0 320 260" className="w-full h-auto block font-mono" role="img" aria-label="CultureNow remediation pipeline diagram">
                <g id="cn-quirks">
                  <rect x="16" y="16" width="132" height="48" fill="#060709" stroke="#2D3340" />
                  <text x="26" y="36" fill="#ECEFF4" fontSize="10" fontWeight="600">UI Bug Triage</text>
                  <text x="26" y="51" fill="#6E717A" fontSize="8">30+ Layout Fixes</text>
                </g>

                <g id="cn-safari">
                  <rect x="172" y="16" width="132" height="48" fill="#060709" stroke="#2D3340" />
                  <text x="182" y="36" fill="#E0A86B" fontSize="10" fontWeight="600">Cross-Browser</text>
                  <text x="182" y="51" fill="#6E717A" fontSize="8">Safari Flex &amp; Z-Index</text>
                </g>

                <line x1="148" y1="40" x2="172" y2="40" stroke="#2D3340" strokeWidth="1.5" />

                <g id="cn-roving">
                  <rect x="16" y="102" width="132" height="48" fill="#060709" stroke="#2D3340" />
                  <text x="26" y="122" fill="#598CAD" fontSize="10" fontWeight="600">Roving Tabindex</text>
                  <text x="26" y="137" fill="#6E717A" fontSize="8">Keyboard Map Pins</text>
                </g>

                <g id="cn-aria">
                  <rect x="172" y="102" width="132" height="48" fill="#060709" stroke="#2D3340" />
                  <text x="182" y="122" fill="#598CAD" fontSize="10" fontWeight="600">ARIA Live Region</text>
                  <text x="182" y="137" fill="#6E717A" fontSize="8">WCAG 2.1 AA</text>
                </g>

                <line x1="82" y1="64" x2="82" y2="102" stroke="#2D3340" strokeWidth="1.5" />
                <line x1="148" y1="126" x2="172" y2="126" stroke="#2D3340" strokeWidth="1.5" />

                <g id="cn-defer">
                  <rect x="16" y="188" width="132" height="48" fill="#060709" stroke="#2D3340" />
                  <text x="26" y="208" fill="#34D399" fontSize="10" fontWeight="600">Defer Geometry</text>
                  <text x="26" y="223" fill="#6E717A" fontSize="8">3.8s → 1.1s FCP</text>
                </g>

                <g id="cn-lighthouse">
                  <rect x="172" y="188" width="132" height="48" fill="#060709" stroke="#2D3340" />
                  <text x="182" y="208" fill="#34D399" fontSize="10" fontWeight="600">Lighthouse CI</text>
                  <text x="182" y="223" fill="#6E717A" fontSize="8">Automated PR Gates</text>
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
