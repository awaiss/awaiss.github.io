import { useEffect } from 'react';
import { Download, X } from 'lucide-react';
import { CV_PDF_URL } from '../data/profileData';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvModal({ open, onClose }: CvModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4 backdrop-blur-[2px] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={onClose}
    >
      <div
        className="flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#E2E8F0] px-5 py-3.5">
          <div className="min-w-0">
            <h2 id="cv-modal-title" className="truncate font-serif text-lg font-medium text-[#0F172A]">
              Curriculum Vitae — Muhammad Awais Sattar, PhD
            </h2>
            <p className="text-xs text-[#64748B]">
              Full 5-page academic CV · PDF Document
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={CV_PDF_URL}
              download="Muhammad_Awais_Sattar_CV.pdf"
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#1B3A5C] px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#132A43] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3A5C]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download PDF
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Curriculum Vitae viewer"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#475569] transition-colors duration-150 hover:bg-[#F1F5F9] hover:text-[#0F172A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3A5C]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="relative flex-1 bg-[#F1F5F9]">
          <iframe
            src={CV_PDF_URL}
            title="Muhammad Awais Sattar Curriculum Vitae PDF"
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
