'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Maximize, X, ZoomIn } from 'lucide-react';

type Drawing = { src: string; caption: string };

export function DrawingDialog({ src, caption, onClose, children }: Drawing & {
  onClose: () => void; children?: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [enlarged, setEnlarged] = useState(false);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    const opener = document.activeElement;
    element.showModal();
    return () => {
      element.close();
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({preventScroll: true});
    };
  }, []);

  useEffect(() => {
    setEnlarged(false);
    stage.current?.scrollTo(0, 0);
  }, [src]);

  return createPortal(
    <dialog ref={dialog} className="drawing-dialog" aria-label="Full drawing"
      onCancel={event => { event.preventDefault(); event.stopPropagation(); onClose(); }}>
      <div className="drawing-toolbar">
        <button type="button" onClick={() => setEnlarged(!enlarged)} aria-pressed={enlarged}>
          {enlarged ? <Maximize size={18}/> : <ZoomIn size={18}/>}
          {enlarged ? 'Fit drawing' : 'Zoom in'}
        </button>
        <button type="button" autoFocus onClick={onClose}><X size={19}/> Close drawing</button>
      </div>
      <div className="drawing-stage" ref={stage} data-enlarged={enlarged}>
        <img src={src} alt={caption}/>
      </div>
      <div className="drawing-legend"><p>{caption}</p>{children}</div>
    </dialog>, document.body);
}

export default function DrawingView({ src, caption, label, className, children }: Drawing & {
  label?: string; className?: string; children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return <>
    <button ref={trigger} type="button" className={className ?? 'drawing-trigger'}
      aria-label={label ?? 'Open drawing. ' + caption} aria-haspopup="dialog"
      onClick={() => { trigger.current?.focus({preventScroll:true}); setOpen(true); }}>
      {children}
    </button>
    {open && <DrawingDialog src={src} caption={caption} onClose={() => setOpen(false)}/>}
  </>;
}
