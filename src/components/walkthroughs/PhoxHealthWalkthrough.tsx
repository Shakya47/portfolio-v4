import { useEffect, useState } from 'react';
import { Depth, DepthLevel, DepthSlot, DepthVisual } from '@unfold-mdx/react';
import '@unfold-mdx/react/theme.css';
import '../../styles/unfold-theme.css';

const TARGETS: Record<number, string[]> = {
  0: ['ph-nx', 'ph-libs'],
  1: ['ph-zustand'],
  2: ['ph-sw', 'ph-push'],
};

const TARGET_LABELS: Record<number, string> = {
  0: 'Three React apps consolidated into an Nx monorepo with shared UI and type contracts.',
  1: 'Focused Zustand slice stores replace deeply nested React Context providers.',
  2: 'Service Worker background sync and Web Push deliver courier alerts offline.',
};

export default function PhoxHealthWalkthrough() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="reactive-surface h-[360px] border border-[#1B1E26] flex items-center justify-center font-mono text-[11px] text-[#6E717A]">
        Loading Nx monorepo walkthrough…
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
          <span className="text-[#ECEFF4] font-medium tracking-wider">MONOREPO &amp; OFFLINE SYNC</span>
          <span className="text-[#6E717A] text-[10px]">[@unfold-mdx/react]</span>
        </div>
        <span className="text-[10px] text-[#6E717A] uppercase tracking-wider">
          Nx + Zustand + Service Worker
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
        <DepthLevel label="Unify shared contracts">
          Three separate React repositories for dispatchers, couriers, and operations were merged into a single Nx monorepo. Extracting shared UI primitives and domain types into boundary-enforced libraries cut duplicate code by roughly 40% and sped up CI builds.
        </DepthLevel>
        <DepthLevel label="Isolate Zustand state">
          Three separate React repositories for dispatchers, couriers, and operations were merged into a single Nx monorepo. Extracting shared UI primitives and domain types into boundary-enforced libraries cut duplicate code by roughly 40% and sped up CI builds. Inside the apps, replacing deeply nested React Context trees with granular Zustand slice stores eliminated cascading dashboard re-renders during live route updates.
        </DepthLevel>
        <DepthLevel label="Queue offline dispatches">
          Three separate React repositories for dispatchers, couriers, and operations were merged into a single Nx monorepo. Extracting shared UI primitives and domain types into boundary-enforced libraries cut duplicate code by roughly 40% and sped up CI builds. Inside the apps, replacing deeply nested React Context trees with granular Zustand slice stores eliminated cascading dashboard re-renders during live route updates. For couriers in low-connectivity areas, a Service Worker queues failed stop mutations in IndexedDB and replays them automatically on reconnect alongside Web Push delivery alerts.
        </DepthLevel>

        <DepthSlot area="right">
          <DepthVisual targets={TARGETS} targetLabels={TARGET_LABELS}>
            <div className="space-y-3">
              <div className="font-mono text-[10px] text-[#6E717A] uppercase tracking-wider border-b border-[#1B1E26] pb-2">
                NX WORKSPACE &amp; OFFLINE LAYER
              </div>
              <svg viewBox="0 0 320 260" className="w-full h-auto block font-mono" role="img" aria-label="Phox Health Nx monorepo architecture diagram">
                <g id="ph-nx">
                  <rect x="16" y="16" width="132" height="48" fill="#060709" stroke="#2D3340" />
                  <text x="26" y="36" fill="#ECEFF4" fontSize="10" fontWeight="600">Nx Apps (3x)</text>
                  <text x="26" y="51" fill="#6E717A" fontSize="8">Dispatch · Courier · Ops</text>
                </g>

                <g id="ph-libs">
                  <rect x="172" y="16" width="132" height="48" fill="#060709" stroke="#2D3340" />
                  <text x="182" y="36" fill="#34D399" fontSize="10" fontWeight="600">Shared Libs</text>
                  <text x="182" y="51" fill="#6E717A" fontSize="8">-40% Duplicate Code</text>
                </g>

                <line x1="148" y1="40" x2="172" y2="40" stroke="#2D3340" strokeWidth="1.5" />

                <g id="ph-zustand">
                  <rect x="16" y="102" width="288" height="48" fill="#060709" stroke="#2D3340" />
                  <text x="28" y="122" fill="#598CAD" fontSize="10" fontWeight="600">Zustand Selector Stores</text>
                  <text x="28" y="137" fill="#6E717A" fontSize="8">Granular subscriptions · Zero context cascades</text>
                </g>

                <line x1="82" y1="64" x2="82" y2="102" stroke="#2D3340" strokeWidth="1.5" />

                <g id="ph-sw">
                  <rect x="16" y="188" width="132" height="48" fill="#060709" stroke="#2D3340" />
                  <text x="26" y="208" fill="#E0A86B" fontSize="10" fontWeight="600">Service Worker</text>
                  <text x="26" y="223" fill="#6E717A" fontSize="8">Background Sync Queue</text>
                </g>

                <g id="ph-push">
                  <rect x="172" y="188" width="132" height="48" fill="#060709" stroke="#2D3340" />
                  <text x="182" y="208" fill="#34D399" fontSize="10" fontWeight="600">Web Push API</text>
                  <text x="182" y="223" fill="#6E717A" fontSize="8">+25% Courier Engagement</text>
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
