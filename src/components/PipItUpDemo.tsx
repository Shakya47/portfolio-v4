import { useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { PipWrapper, PipTrigger } from '@pip-it-up/react';

/**
 * Compact live notepad demo built on @pip-it-up/react.
 * Type notes here, pop it out into a floating Picture-in-Picture window,
 * and keep typing while scrolling or switching tabs.
 */

const INITIAL_NOTE =
  'Quick scratchpad — click "Pop Out" to float this notepad in a native Picture-in-Picture window while you browse.';

function NotepadBody({
  note,
  onChange,
  onClear,
}: {
  note: string;
  onChange: (val: string) => void;
  onClear: () => void;
}) {
  return (
    <div className="w-full h-full flex-1 flex flex-col bg-[#060709] text-[#ECEFF4] font-mono text-xs border border-[#1B1E26] p-3 space-y-2">
      <textarea
        value={note}
        onChange={(e) => onChange(e.target.value)}
        rows={6}
        placeholder="Jot something down..."
        aria-label="Floating notepad"
        className="w-full flex-1 min-h-[140px] bg-transparent text-[#ECEFF4] placeholder:text-[#6E717A] text-xs leading-relaxed resize-none focus:outline-none font-sans"
      />
      <div className="flex items-center justify-between border-t border-[#1B1E26] pt-2 text-[10px] text-[#6E717A]">
        <span className="tabular-nums">{note.length} chars</span>
        {note.length > 0 && (
          <button
            type="button"
            onClick={onClear}
            className="hover:text-[#ECEFF4] uppercase tracking-wider cursor-pointer transition-colors"
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );
}

function Placeholder({ onDock }: { onDock: () => void }) {
  return (
    <div className="w-full flex-1 min-h-[180px] flex flex-col items-center justify-center gap-2.5 border border-dashed border-[#E0A86B]/40 bg-[#0D0F14]/50 p-4 text-center font-mono">
      <div className="flex items-center gap-2">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping bg-[#34D399] opacity-60"></span>
          <span className="relative inline-flex h-2 w-2 bg-[#34D399]"></span>
        </span>
        <span className="text-[#ECEFF4] text-[10px] tracking-wider uppercase">Notepad Floating</span>
      </div>
      <button
        type="button"
        onClick={onDock}
        className="px-3 py-1.5 border border-[#E0A86B]/60 text-[#E0A86B] hover:bg-[#E0A86B] hover:text-[#060709] text-[10px] uppercase tracking-wider transition-colors cursor-pointer"
      >
        Dock back ↓
      </button>
    </div>
  );
}

function FloatingPanel({ children, onClose }: { children: ReactNode; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; left: number; top: number } | null>(null);

  const onDown = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    drag.current = { x: e.clientX, y: e.clientY, left: r.left, top: r.top };
    el.style.left = `${r.left}px`;
    el.style.top = `${r.top}px`;
    el.style.right = 'auto';
    el.style.bottom = 'auto';
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    const d = drag.current;
    if (!el || !d) return;
    const maxL = window.innerWidth - el.offsetWidth - 8;
    const maxT = window.innerHeight - el.offsetHeight - 8;
    el.style.left = `${Math.max(8, Math.min(maxL, d.left + e.clientX - d.x))}px`;
    el.style.top = `${Math.max(8, Math.min(maxT, d.top + e.clientY - d.y))}px`;
  };
  const onUp = () => { drag.current = null; };

  return createPortal(
    <div
      ref={ref}
      className="pip-floating-window fixed bottom-6 right-6 w-[320px] max-w-[calc(100vw-32px)] shadow-2xl"
      role="dialog"
      aria-label="Floating notepad"
    >
      <div
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        className="px-3 py-2 bg-[#12141C] border-b border-[#1B1E26] flex items-center justify-between cursor-move font-mono touch-none"
      >
        <span className="text-[10px] font-semibold tracking-wider text-[#ECEFF4]">NOTEPAD [PiP]</span>
        <button
          type="button"
          onClick={onClose}
          onPointerDown={(e) => e.stopPropagation()}
          aria-label="Dock back to page"
          className="text-[#8E929E] hover:text-[#ECEFF4] px-2 py-0.5 cursor-pointer"
        >
          ✕
        </button>
      </div>
      <div>{children}</div>
    </div>,
    document.body,
  );
}

export default function PipItUpDemo() {
  const [note, setNote] = useState(INITIAL_NOTE);
  const [open, setOpen] = useState(false);
  const [nativeSupported, setNativeSupported] = useState(true);

  useEffect(() => {
    const hasDocPip = 'documentPictureInPicture' in window;
    const isCoarseOrNarrow = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 1024;
    setNativeSupported(hasDocPip && !isCoarseOrNarrow);
  }, []);

  const notepad = <NotepadBody note={note} onChange={setNote} onClear={() => setNote('')} />;
  const dock = () => setOpen(false);

  const buttonClass =
    'px-2.5 py-1 border border-[#E0A86B]/70 text-[#E0A86B] hover:bg-[#E0A86B] hover:text-[#060709] uppercase tracking-wider font-semibold transition-colors duration-200 flex items-center gap-1.5 cursor-pointer text-[10px]';
  const buttonInner = (
    <>
      <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect width="18" height="18" x="3" y="3" rx="0"></rect>
        <rect width="8" height="6" x="11" y="13" rx="0" fill="currentColor"></rect>
      </svg>
      <span>{open ? 'Dock ↓' : 'Pop Out'}</span>
    </>
  );

  return (
    <div className="bg-[#060709] border border-[#1B1E26] p-4 font-mono text-xs flex-1 flex flex-col gap-3" id="pip-sandbox">
      <div className="flex items-center justify-between gap-2 border-b border-[#1B1E26] pb-2">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-[#34D399] animate-pulse shadow-[0_0_8px_#34D399]"></span>
          <span className="text-[10px] text-[#ECEFF4] uppercase tracking-wider">
            {nativeSupported ? 'LIVE DEMO · NOTEPAD' : 'IN-PAGE FLOATING FALLBACK'}
          </span>
        </div>
        {nativeSupported ? (
          <PipTrigger pipId="task-monitor" asChild>
            <button type="button" className={buttonClass}>{buttonInner}</button>
          </PipTrigger>
        ) : (
          <button type="button" onClick={() => setOpen((o) => !o)} className={buttonClass}>{buttonInner}</button>
        )}
      </div>

      {nativeSupported ? (
        <PipWrapper
          id="task-monitor"
          open={open}
          onOpenChange={setOpen}
          fallback="none"
          copyStyles="sync"
          placeholder={<Placeholder onDock={dock} />}
        >
          {notepad}
        </PipWrapper>
      ) : (
        <>
          {open ? <Placeholder onDock={dock} /> : notepad}
          {open && <FloatingPanel onClose={dock}>{notepad}</FloatingPanel>}
        </>
      )}
    </div>
  );
}
