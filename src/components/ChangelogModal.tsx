import React, { useState } from 'react';
import {
  Sparkles,
  Rocket,
  Zap,
  CheckCircle2,
  Bug,
  ChevronRight,
  History,
  X,
  Layers,
  ArrowRight
} from 'lucide-react';
import { CHANGELOG_DATA, ChangelogRelease, APP_VERSION } from '../data/changelog';

interface ChangelogModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialVersion?: string;
}

export const ChangelogModal: React.FC<ChangelogModalProps> = ({
  isOpen,
  onClose,
  initialVersion,
}) => {
  const [selectedVersion, setSelectedVersion] = useState<string>(
    initialVersion || APP_VERSION
  );

  if (!isOpen) return null;

  const currentRelease: ChangelogRelease =
    CHANGELOG_DATA.find((r) => r.version === selectedVersion) || CHANGELOG_DATA[0];

  const getCategoryBadge = (type: string, badgeText?: string) => {
    switch (type) {
      case 'feature':
        return (
          <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 shadow-[0_0_10px_rgba(16,185,129,0.15)]">
            <Sparkles className="w-3 h-3" />
            <span>{badgeText || 'Yeni Özellik'}</span>
          </span>
        );
      case 'improvement':
        return (
          <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-500/15 text-blue-400 border border-blue-500/30 shadow-[0_0_10px_rgba(59,130,246,0.15)]">
            <Zap className="w-3 h-3" />
            <span>{badgeText || 'İyileştirme'}</span>
          </span>
        );
      case 'fix':
        return (
          <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-400 border border-amber-500/30 shadow-[0_0_10px_rgba(245,158,11,0.15)]">
            <Bug className="w-3 h-3" />
            <span>{badgeText || 'Düzeltme'}</span>
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6 animate-fadeIn select-none">
      <div className="glass-modal max-w-2xl w-full rounded-2xl border border-white/20 shadow-2xl overflow-hidden flex flex-col max-h-[90vh] bg-[#10141d]/95">
        
        {/* Header */}
        <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between bg-gradient-to-r from-blue-900/30 via-purple-900/20 to-black/40 relative">
          <div className="flex items-center space-x-3.5">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 text-white flex items-center justify-center shadow-lg shadow-blue-500/20 border border-blue-400/30">
              <Rocket className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center space-x-2.5">
                <h2 className="text-xl font-bold text-white tracking-tight">Yenilikler & Sürüm Notları</h2>
                <span className="px-2 py-0.5 text-[11px] font-extrabold bg-blue-500 text-white rounded-md uppercase tracking-wider shadow-sm">
                  v{currentRelease.version}
                </span>
                {currentRelease.version === APP_VERSION && (
                  <span className="px-2 py-0.5 text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-md">
                    Güncel
                  </span>
                )}
              </div>
              <p className="text-xs text-gray-400 mt-0.5">
                Yayınlanma Tarihi: <span className="text-gray-300 font-medium">{currentRelease.releaseDate}</span>
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-gray-300 hover:text-white transition-colors cursor-pointer"
            title="Kapat"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Version History Selector Pills */}
        <div className="px-6 py-2.5 bg-black/40 border-b border-white/5 flex items-center space-x-2 overflow-x-auto scrollbar-none">
          <span className="text-[11px] font-semibold text-gray-400 flex items-center space-x-1 mr-1">
            <History className="w-3.5 h-3.5" />
            <span>Sürümler:</span>
          </span>
          {CHANGELOG_DATA.map((rel) => {
            const isSelected = rel.version === selectedVersion;
            return (
              <button
                key={rel.version}
                onClick={() => setSelectedVersion(rel.version)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all duration-200 cursor-pointer flex items-center space-x-1.5 whitespace-nowrap ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30 border border-blue-400/40'
                    : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/5'
                }`}
              >
                <span>v{rel.version}</span>
                {rel.version === APP_VERSION && (
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block animate-ping" />
                )}
              </button>
            );
          })}
        </div>

        {/* Content Area */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1 custom-scrollbar">
          
          {/* Highlight Card */}
          {currentRelease.highlightText && (
            <div className="p-4 rounded-xl bg-gradient-to-r from-blue-500/10 via-indigo-500/10 to-transparent border border-blue-500/20 flex items-start space-x-3">
              <Sparkles className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="text-xs font-bold text-blue-300 uppercase tracking-wide">Özet</h4>
                <p className="text-xs text-gray-200 mt-0.5 leading-relaxed font-medium">
                  {currentRelease.highlightText}
                </p>
              </div>
            </div>
          )}

          {/* List of changes */}
          <div className="space-y-3 pt-1">
            {currentRelease.changes.map((change, idx) => (
              <div
                key={idx}
                className="group p-4 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-white/20 transition-all duration-200 flex items-start space-x-3.5"
              >
                <div className="mt-0.5 flex-shrink-0">
                  {change.type === 'feature' && (
                    <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
                      <Sparkles className="w-4 h-4" />
                    </div>
                  )}
                  {change.type === 'improvement' && (
                    <div className="w-7 h-7 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center border border-blue-500/30">
                      <Zap className="w-4 h-4" />
                    </div>
                  )}
                  {change.type === 'fix' && (
                    <div className="w-7 h-7 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
                      <Bug className="w-4 h-4" />
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between flex-wrap gap-2 mb-1">
                    <h4 className="text-sm font-bold text-white group-hover:text-blue-300 transition-colors">
                      {change.title}
                    </h4>
                    {getCategoryBadge(change.type, change.badge)}
                  </div>
                  <p className="text-xs text-gray-300 leading-relaxed font-normal">
                    {change.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 px-6 border-t border-white/10 bg-black/50 flex items-center justify-between">
          <div className="text-[11px] text-gray-400 flex items-center space-x-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Keyifli seyirler dileriz!</span>
          </div>

          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold transition-all duration-200 active:scale-95 shadow-lg shadow-blue-600/30 flex items-center space-x-2 cursor-pointer"
          >
            <span>Harika, Başla</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
