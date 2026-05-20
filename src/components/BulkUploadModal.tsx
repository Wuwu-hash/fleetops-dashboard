import { useEffect, useRef, useState, useCallback } from "react";
import closeIcon from "../../assets/icons/close-regular.svg";
import { icons } from "../lib/icons";
import { Spinner } from "./Spinner";
import { generateReviewCards } from "../lib/reviewData";
import type { ReviewCard } from "../lib/reviewData";

export type { BulkUploadMode } from "../lib/reviewData";
export type { ReviewCard } from "../lib/reviewData";

type Props = {
  mode: import("../lib/reviewData").BulkUploadMode;
  onBack: () => void;
  onClose: () => void;
  onReviewReady: (cards: ReviewCard[]) => void;
};

const CLOSE_DURATION = 150;
const FOCUSABLE = 'button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

const COPY = {
  vehicle: {
    title: "Upload registration documents",
    subtitle: "We'll extract the details so you can review before adding",
    headline: "Drag and drop registration documents here",
    subtext: "PDF or photo · Multiple uploads allowed",
    accept: ".pdf,.png,.jpg,.jpeg",
  },
  shipment: {
    title: "Upload shipment list",
    subtitle: "We'll extract the shipment details so you can review before adding",
    headline: "Drag and drop your shipment list here",
    subtext: "CSV, XLSX, or PDF · Multiple uploads allowed",
    accept: ".csv,.xlsx,.pdf,.png,.jpg,.jpeg",
  },
};

type FileEntry = {
  id: string;
  name: string;
  sizeLabel: string;
  fileType: "pdf" | "image" | "other";
  progress: number;
  duration: number;
  startedAt: number;
};

function formatSize(bytes: number): string {
  if (bytes === 0) return "—";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function getFileType(file: File): "pdf" | "image" | "other" {
  if (file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")) return "pdf";
  if (file.type.startsWith("image/") || /\.(png|jpg|jpeg)$/i.test(file.name)) return "image";
  return "other";
}

function PdfIcon() {
  return <img src={icons.pdfFilled} alt="" aria-hidden="true" width={16} height={16} />;
}

function ImageIcon() {
  return <img src={icons.pic2Filled} alt="" aria-hidden="true" width={16} height={16} />;
}

function FileIcon() {
  return <img src={icons.pdfFilled} alt="" aria-hidden="true" width={16} height={16} />;
}

export function BulkUploadModal({ mode, onBack, onClose, onReviewReady }: Props) {
  const dialogRef   = useRef<HTMLDivElement>(null);
  const fileRef     = useRef<HTMLInputElement>(null);
  const rafRef      = useRef<number>(0);
  const [closing,          setClosing]          = useState(false);
  const [dragging,         setDragging]         = useState(false);
  const [extractingDragging, setExtractingDragging] = useState(false);
  const [files,            setFiles]            = useState<FileEntry[]>([]);

  const phase = files.length === 0 ? "empty" : "uploading";
  const copy  = COPY[mode];

  const dismiss = useCallback(() => {
    if (closing) return;
    setClosing(true);
    setTimeout(onClose, CLOSE_DURATION);
  }, [closing, onClose]);

  const handleBack = useCallback(() => {
    if (closing) return;
    setClosing(true);
    setTimeout(onBack, CLOSE_DURATION);
  }, [closing, onBack]);

  // Keyboard trap
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const getFocusable = () => Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE));
    getFocusable()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { handleBack(); return; }
      if (e.key === "Tab") {
        const els   = getFocusable();
        const first = els[0];
        const last  = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [handleBack]);

  // Continuous rAF loop — restarts only when file count changes
  const filesLen = files.length;
  useEffect(() => {
    if (filesLen === 0) return;

    const tick = () => {
      const now = Date.now();
      setFiles(prev => prev.map(f => ({
        ...f,
        progress: Math.min(100, ((now - f.startedAt) / f.duration) * 100),
      })));
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filesLen]);

  // All files done → stop loop, generate review cards, transition
  useEffect(() => {
    if (files.length === 0 || !files.every(f => f.progress >= 100)) return;
    cancelAnimationFrame(rafRef.current);
    const t = setTimeout(() => {
      onReviewReady(generateReviewCards(files, mode));
    }, 500);
    return () => clearTimeout(t);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [files]);

  const addFiles = useCallback((incoming: FileList | null) => {
    if (!incoming || incoming.length === 0) return;
    const now = Date.now();
    setFiles(prev => [
      ...prev,
      ...Array.from(incoming).map(f => ({
        id: `${f.name}-${now}-${Math.random()}`,
        name: f.name,
        sizeLabel: formatSize(f.size),
        fileType: getFileType(f),
        progress: 0,
        duration: 3000 + Math.random() * 3000,
        startedAt: now,
      })),
    ]);
  }, []);

  const handleBackdrop = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) dismiss();
  };

  // Drop zone handlers (empty state)
  const handleDragOver  = (e: React.DragEvent) => { e.preventDefault(); setDragging(true); };
  const handleDragLeave = (e: React.DragEvent) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node)) setDragging(false);
  };
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault(); setDragging(false); addFiles(e.dataTransfer.files);
  };

  // Extracting box drag handlers (uploading state — only that box is the drop target)
  const handleExtractingDragOver  = (e: React.DragEvent) => { e.preventDefault(); setExtractingDragging(true); };
  const handleExtractingDragLeave = (e: React.DragEvent) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node)) setExtractingDragging(false);
  };
  const handleExtractingDrop = (e: React.DragEvent) => {
    e.preventDefault(); setExtractingDragging(false); addFiles(e.dataTransfer.files);
  };

  return (
    <div
      className={`modal-backdrop bu-backdrop${closing ? " closing" : ""}`}
      onClick={handleBackdrop}
    >
      <div
        ref={dialogRef}
        className="modal-dialog bu-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="bu-title"
      >
        {/* ── Header ─────────────────────────────────────────── */}
        <div className="bu-header">
          <div className="bu-header-row1">
            <button className="modal-close-btn bu-back-btn" type="button" aria-label="Go back" onClick={handleBack}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M10 12.5L5.5 8L10 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button className="modal-close-btn" type="button" aria-label="Close" onClick={dismiss}>
              <img src={closeIcon} alt="" aria-hidden="true" width={16} height={16} />
            </button>
          </div>
          <div className="bu-header-row2">
            <h2 id="bu-title" className="modal-title">{copy.title}</h2>
            <p className="modal-subtitle">{copy.subtitle}</p>
          </div>
        </div>

        {/* ── Body: empty state ──────────────────────────────── */}
        {phase === "empty" && (
          <div className="bu-body">
            <div
              className={`bu-dropzone${dragging ? " bu-dropzone--active" : ""}`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <div className="bu-icon-wrap">
                <img src={icons.upload3Filled} alt="" aria-hidden="true" width={24} height={24} />
              </div>
              <p className="bu-headline">{dragging ? "Drop to upload" : copy.headline}</p>
              <p className="bu-subtext">{copy.subtext}</p>
              <button type="button" className="bu-add-btn" onClick={() => fileRef.current?.click()}>
                Add file
              </button>
              <input
                ref={fileRef}
                type="file"
                multiple
                accept={copy.accept}
                style={{ display: "none" }}
                onChange={(e) => { addFiles(e.target.files); e.target.value = ""; }}
              />
            </div>
          </div>
        )}

        {/* ── Body: uploading state ──────────────────────────── */}
        {phase === "uploading" && (
          <div className="bu-body bu-body--uploading">
            {/* Extraction status box — also the drop zone for adding more files */}
            <div
              className={`bu-extracting-box${extractingDragging ? " bu-extracting-box--drag-over" : ""}`}
              onDragOver={handleExtractingDragOver}
              onDragLeave={handleExtractingDragLeave}
              onDrop={handleExtractingDrop}
            >
              <Spinner size={32} />
              <p className="bu-extracting-label">Extracting information…</p>
              <p className="bu-extracting-sub">This might take a moment</p>
            </div>

            {/* File rows */}
            <div className="bu-file-list">
              {files.map(f => (
                <div key={f.id} className="bu-file-row">
                  <div className="bu-file-icon">
                    {f.fileType === "pdf"   ? <PdfIcon />   :
                     f.fileType === "image" ? <ImageIcon /> : <FileIcon />}
                  </div>
                  <div className="bu-file-info">
                    <p className="bu-file-name">{f.name}</p>
                    <p className="bu-file-size">{f.sizeLabel}</p>
                    <div className="bu-progress-track">
                      <div className="bu-progress-fill" style={{ width: `${f.progress}%` }} />
                    </div>
                  </div>
                  <span className="bu-file-pct">{Math.round(f.progress)}%</span>
                </div>
              ))}
            </div>

            {/* Hidden input — accessible for keyboard/screen-reader users */}
            <input
              ref={fileRef}
              type="file"
              multiple
              accept={copy.accept}
              style={{ display: "none" }}
              onChange={(e) => { addFiles(e.target.files); e.target.value = ""; }}
            />
          </div>
        )}

        {/* ── Footer ─────────────────────────────────────────── */}
        <div className="ns-footer">
          <button
            type="button"
            className="ns-btn ns-btn--cancel bu-cancel-full"
            onClick={handleBack}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
