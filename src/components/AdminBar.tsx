import { RotateCcw, Shield, X } from 'lucide-react';

interface AdminBarProps {
  onResetDemo: () => void;
  onExitAdmin: () => void;
}

export function AdminBar({ onResetDemo, onExitAdmin }: AdminBarProps) {
  return (
    <div className="bg-[#222222] text-white border-b border-white/15 no-print">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-[#E84556] shrink-0" aria-hidden="true" />
          <span>
            <strong className="font-semibold text-white">Administrator Demo Mode Active</strong> —
            Edits to Leadership portraits/details, News, Publications, and Contact channels are
            saved in local browser preview state only.
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onResetDemo}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 hover:bg-white/20 text-white rounded-sm transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Demo Data</span>
          </button>
          <button
            type="button"
            onClick={onExitAdmin}
            className="inline-flex items-center gap-1 px-3 py-1 bg-[#B51224] hover:bg-[#800D1B] text-white font-semibold rounded-sm transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Exit</span>
          </button>
        </div>
      </div>
    </div>
  );
}
