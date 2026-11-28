import { useState, type ChangeEvent } from 'react';
import { Pencil, Check, X, Upload, Trash2, User } from 'lucide-react';
import type { Leader } from '../types';

interface LeadershipSectionProps {
  leaders: Leader[];
  isAdmin: boolean;
  onUpdateLeader: (updated: Leader) => void;
}

function getInitials(name: string): string {
  const parts = name
    .replace(/\./g, ' ')
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'SL';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function LeadershipSection({
  leaders,
  isAdmin,
  onUpdateLeader,
}: LeadershipSectionProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftName, setDraftName] = useState('');
  const [draftRoleEn, setDraftRoleEn] = useState('');
  const [draftRoleSi, setDraftRoleSi] = useState('');

  const startEdit = (leader: Leader) => {
    setEditingId(leader.id);
    setDraftName(leader.name);
    setDraftRoleEn(leader.roleEn);
    setDraftRoleSi(leader.roleSi);
  };

  const cancelEdit = () => {
    setEditingId(null);
  };

  const saveEdit = (leader: Leader) => {
    onUpdateLeader({
      ...leader,
      name: draftName.trim() || leader.name,
      roleEn: draftRoleEn.trim() || leader.roleEn,
      roleSi: draftRoleSi.trim() || leader.roleSi,
    });
    setEditingId(null);
  };

  const handlePhotoUpload = (leader: Leader, event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpdateLeader({
          ...leader,
          photoUrl: reader.result,
        });
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <section id="leadership" className="py-20 lg:py-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#B51224] mb-3">
              Executive Leadership
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#222222] tracking-tight mb-3">
              අපගේ වත්මන් නායකත්වය
            </h2>
            <p className="text-[15px] text-neutral-600 leading-relaxed">
              Principal executive officers leading the Sri Lanka Postal and Telecommunication
              Service Union. Official portraits can be uploaded directly by authorized union
              administrators.
            </p>
          </div>
          {isAdmin && (
            <p className="text-xs font-medium text-[#800D1B] bg-[#B51224]/6 border border-[#B51224]/25 px-3.5 py-2 rounded-sm">
              Admin Demo Mode active — click Edit or Upload Photo on any officer card.
            </p>
          )}
        </div>

        <div id="office-bearers" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {leaders.map((leader) => {
            const isEditing = editingId === leader.id;

            return (
              <article
                key={leader.id}
                className="bg-white border border-neutral-200 rounded-sm overflow-hidden flex flex-col justify-between transition-colors duration-150 hover:border-[#B51224]/50"
              >
                {/* Portrait Placeholder or Uploaded Official Photo */}
                <div className="relative aspect-[4/4] bg-[#F5F5F5] border-b border-neutral-200 flex flex-col items-center justify-center overflow-hidden">
                  {leader.photoUrl ? (
                    <img
                      src={leader.photoUrl}
                      alt={`${leader.name} — ${leader.roleEn}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center p-6 text-center select-none">
                      <div className="w-20 h-20 rounded-full bg-white border border-neutral-300 flex items-center justify-center mb-3 shadow-xs">
                        <span className="font-display text-xl font-bold text-[#800D1B] tracking-wide">
                          {getInitials(leader.name)}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-neutral-400 text-xs">
                        <User className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Official Portrait Pending</span>
                      </div>
                    </div>
                  )}

                  {isAdmin && (
                    <div className="absolute bottom-3 inset-x-3 flex items-center justify-center gap-2">
                      <label className="inline-flex items-center gap-1.5 bg-[#222222]/90 hover:bg-[#B51224] text-white text-xs font-medium px-3 py-1.5 rounded-sm cursor-pointer transition-colors">
                        <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{leader.photoUrl ? 'Change Photo' : 'Upload Photo'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          onChange={(e) => handlePhotoUpload(leader, e)}
                        />
                      </label>
                      {leader.photoUrl && (
                        <button
                          type="button"
                          onClick={() => onUpdateLeader({ ...leader, photoUrl: undefined })}
                          aria-label={`Remove photo for ${leader.name}`}
                          className="inline-flex items-center justify-center bg-white/95 hover:bg-neutral-100 text-[#222222] p-1.5 rounded-sm border border-neutral-300 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {/* Officer Details / Admin Inline Editor */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  {isEditing ? (
                    <div className="space-y-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-neutral-500 mb-1">
                          Officer Name
                        </label>
                        <input
                          type="text"
                          value={draftName}
                          onChange={(e) => setDraftName(e.target.value)}
                          className="w-full px-2.5 py-1.5 text-sm border border-neutral-300 rounded-sm focus:outline-none focus:border-[#B51224]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-neutral-500 mb-1">
                          Position (English)
                        </label>
                        <input
                          type="text"
                          value={draftRoleEn}
                          onChange={(e) => setDraftRoleEn(e.target.value)}
                          className="w-full px-2.5 py-1.5 text-sm border border-neutral-300 rounded-sm focus:outline-none focus:border-[#B51224]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-neutral-500 mb-1">
                          Position (Sinhala)
                        </label>
                        <input
                          type="text"
                          value={draftRoleSi}
                          onChange={(e) => setDraftRoleSi(e.target.value)}
                          className="w-full px-2.5 py-1.5 text-sm border border-neutral-300 rounded-sm focus:outline-none focus:border-[#B51224]"
                        />
                      </div>
                      <div className="flex items-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => saveEdit(leader)}
                          className="inline-flex items-center gap-1 bg-[#B51224] hover:bg-[#800D1B] text-white text-xs font-semibold px-3 py-1.5 rounded-sm cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Save</span>
                        </button>
                        <button
                          type="button"
                          onClick={cancelEdit}
                          className="inline-flex items-center gap-1 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-semibold px-3 py-1.5 rounded-sm cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                          <span>Cancel</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div>
                        <p className="text-xs font-semibold text-[#B51224] uppercase tracking-wider">
                          {leader.roleEn}
                        </p>
                        <p className="text-xs font-medium text-neutral-500 mt-0.5">
                          {leader.roleSi}
                        </p>
                        <h3 className="text-lg font-bold text-[#222222] mt-2.5 leading-snug">
                          {leader.name}
                        </h3>
                      </div>

                      {isAdmin && (
                        <div className="mt-4 pt-3 border-t border-neutral-100">
                          <button
                            type="button"
                            onClick={() => startEdit(leader)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#800D1B] hover:text-[#B51224] cursor-pointer"
                          >
                            <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Edit Officer Details</span>
                          </button>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
