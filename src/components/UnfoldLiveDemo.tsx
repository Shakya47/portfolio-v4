import { useState, useEffect } from 'react';
import { Depth, DepthLevel, DepthCode } from '@unfold-mdx/react';
import { createShikiHighlighter } from '@unfold-mdx/react/shiki';
import '@unfold-mdx/react/theme.css';
import '../styles/unfold-theme.css';

let darkHighlighter: any = null;
let lightHighlighter: any = null;
if (typeof window !== 'undefined') {
  darkHighlighter = createShikiHighlighter({
    theme: 'vitesse-dark',
    langs: ['typescript', 'javascript'],
  });
  lightHighlighter = createShikiHighlighter({
    theme: 'vitesse-light',
    langs: ['typescript', 'javascript'],
  });
}

type Pane = 'both' | 'prose' | 'code';

const tabClass = (active: boolean, disabled = false) =>
  `px-3.5 py-2 min-h-[40px] flex items-center justify-center text-[10px] uppercase tracking-wider transition-all duration-200 ${
    active ? 'bg-[#E0A86B] text-[#060709] font-semibold' : 'text-[#6E717A] hover:text-[#ECEFF4]'
  } ${disabled ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer'}`;

export default function UnfoldLiveDemo() {
  const [isMounted, setIsMounted] = useState(false);
  const [isLight, setIsLight] = useState(false);
  const [orientation, setOrientation] = useState<'horizontal' | 'vertical'>('horizontal');
  const [showPane, setShowPane] = useState<Pane>('both');

  useEffect(() => {
    setIsMounted(true);
    setIsLight(document.documentElement.dataset.theme === 'light');
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<{ resolved?: string }>).detail;
      setIsLight(detail?.resolved === 'light');
    };
    window.addEventListener('monograph-theme-change', onChange);
    return () => window.removeEventListener('monograph-theme-change', onChange);
  }, []);

  if (!isMounted) {
    return (
      <div className="reactive-surface h-[750px] md:h-[619px] border-hairline flex items-center justify-center font-mono text-[11px] text-[#6E717A]">
        Loading progressive disclosure demo…
      </div>
    );
  }

  return (
    <div className="unfold-themed reactive-surface p-6 sm:p-8 relative border-hairline mt-2 text-[#ECEFF4]">
      <div className="screw absolute top-3 left-3"></div>
      <div className="screw absolute top-3 right-3"></div>
      <div className="screw absolute bottom-3 left-3"></div>
      <div className="screw absolute bottom-3 right-3"></div>

      {/* Enclosure header, same voice as the Pip-It-Up bench */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1B1E26] pb-3 mb-5 font-mono text-xs">
        <div className="flex items-center gap-2.5">
          <span className="w-1.5 h-1.5 bg-[#34D399] animate-pulse shadow-[0_0_8px_#34D399]"></span>
          <span className="text-[#ECEFF4] font-medium tracking-wider">LIVE DEPTH DEMO</span>
          <span className="text-[#6E717A] text-[10px]">[@unfold-mdx/react]</span>
        </div>
        <span className="text-[10px] text-[#6E717A] uppercase tracking-wider">Step through the depth tiers to trigger diffs</span>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-3 mb-5 font-mono">
        <div className="flex p-1 bg-[#060709] border border-[#1B1E26]" role="tablist" aria-label="Visible panes">
          {(['both', 'prose', 'code'] as Pane[]).map((p) => (
            <button
              key={p}
              role="tab"
              aria-selected={showPane === p}
              onClick={() => setShowPane(p)}
              className={tabClass(showPane === p)}
            >
              {p === 'both' ? 'Both' : p === 'prose' ? 'Prose only' : 'Code only'}
            </button>
          ))}
        </div>
        <div className="flex p-1 bg-[#060709] border border-[#1B1E26]" role="tablist" aria-label="Split direction">
          {(['horizontal', 'vertical'] as const).map((o) => (
            <button
              key={o}
              role="tab"
              aria-selected={orientation === o}
              disabled={showPane !== 'both'}
              onClick={() => setOrientation(o)}
              className={tabClass(orientation === o && showPane === 'both', showPane !== 'both')}
            >
              {o === 'horizontal' ? 'Side by side' : 'Stacked'}
            </button>
          ))}
        </div>
      </div>

      {/* Depth component */}
      <div className="border border-[#1B1E26] p-4 md:p-6 bg-[#060709]/60 min-h-[360px]">
        <Depth
          show={showPane}
          orientation={orientation}
          ratio={0.45}
          indicators={true}
          buttonVariant="arrow"
          highlighter={isLight ? lightHighlighter : darkHighlighter}
          highlight={true}
        >
          {/* STEP 1 */}
          <DepthLevel label="Basic Fetch">
            This fetches data from an API when the component mounts.
            It stores the result in local state.
            The empty dependency array ensures it runs just once.
          </DepthLevel>
          <DepthCode lang="javascript" label="useFetch.js">
{`function useFetch(url) {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(data => setData(data));
  }, []);

  return { data };
}`}
          </DepthCode>

          {/* STEP 2 */}
          <DepthLevel label="Error Handling">
            This fetches data from an API when the component mounts.
            It tracks both loading status and errors explicitly.
            Errors are caught and stored in state so the UI can display error boundaries.
          </DepthLevel>
          <DepthCode lang="javascript" label="useFetch.js">
{`function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(data => {
        setData(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });
  }, []);

  return { data, loading, error };
}`}
          </DepthCode>

          {/* STEP 3 */}
          <DepthLevel label="Race Conditions & Abort">
            This fetches data using an AbortController signal to prevent race conditions.
            If the component unmounts or the URL changes mid-flight, the previous request is cancelled.
            State setters avoid updating state after unmount.
          </DepthLevel>
          <DepthCode lang="javascript" label="useFetch.js">
{`function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch(url, { signal: controller.signal })
      .then(res => res.json())
      .then(data => {
        setData(data);
        setLoading(false);
      })
      .catch(err => {
        if (err.name !== 'AbortError') {
          setError(err);
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [url]);

  return { data, loading, error };
}`}
          </DepthCode>
        </Depth>
      </div>
    </div>
  );
}
