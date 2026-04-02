import {
    UserCircle,
    MapPin,
    Building2,
    ExternalLink,
    Phone,
    FileText,
    Briefcase,
} from 'lucide-react';
import type { Lead, StatusMap } from '@/types';

interface LeadCardProps {
    lead: Lead;
    isExpanded: boolean;
    onToggleExpand: (id: string) => void;
    onUpdate: (id: string, field: keyof Lead, value: string) => void;
    statuses: StatusMap;
}

export default function LeadCard({
    lead,
    isExpanded,
    onToggleExpand,
    onUpdate,
    statuses,
}: LeadCardProps) {
    const currentStatusKey = Object.keys(statuses).find(
        k => statuses[k].id === lead.status
    );
    const currentStatus = currentStatusKey ? statuses[currentStatusKey] : statuses.NEW;

    return (
        <div
            className={`bg-white border rounded-2xl p-4 sm:p-6 transition-all shadow-sm hover:shadow-md ${isExpanded ? 'border-indigo-300 ring-4 ring-indigo-50' : 'border-slate-200'}`}
        >
            {/* Top Section / Basic Info */}
            <div className="flex flex-col md:flex-row justify-between items-start gap-4 md:gap-6">

                {/* User Profile Info */}
                <div className="flex gap-3 sm:gap-4 w-full md:w-auto overflow-hidden">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 shrink-0">
                        <UserCircle className="w-6 h-6 sm:w-7 sm:h-7" />
                    </div>
                    <div className="min-w-0 flex-1">
                        <h3 className="text-base sm:text-lg font-semibold text-slate-900 truncate" title={lead.name}>
                            {lead.name}
                        </h3>
                        <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-x-4 gap-y-1 sm:gap-y-2 mt-1 text-xs sm:text-sm text-slate-600">
                            <span className="flex items-center gap-1.5 truncate w-full sm:w-auto">
                                <Briefcase size={14} className="text-slate-400 shrink-0" />
                                <span className="truncate">{lead.jabatan}</span>
                            </span>
                            <span className="flex items-center gap-1.5 truncate w-full sm:w-auto">
                                <Building2 size={14} className="text-slate-400 shrink-0" />
                                <span className="truncate">{lead.company}</span>
                            </span>
                            <span className="flex items-center gap-1.5 truncate w-full sm:w-auto">
                                <MapPin size={14} className="text-slate-400 shrink-0" />
                                <span className="truncate">{lead.location}</span>
                            </span>
                        </div>
                    </div>
                </div>

                {/* Actions: Status Dropdown & LinkedIn Link */}
                <div className="flex flex-row sm:flex-row md:flex-col items-center sm:items-center md:items-end gap-2 sm:gap-3 w-full md:w-auto border-t md:border-t-0 border-slate-100 pt-3 md:pt-0 shrink-0">
                    <select
                        value={lead.status}
                        onChange={(e) => onUpdate(lead.id, 'status', e.target.value)}
                        className={`text-xs sm:text-sm font-medium px-3 sm:px-4 py-2 rounded-lg border appearance-none cursor-pointer outline-none w-full sm:w-auto ${currentStatus.color}`}
                        style={{
                            paddingRight: '2.5rem',
                            backgroundImage: 'url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23666%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E")',
                            backgroundRepeat: 'no-repeat',
                            backgroundPosition: 'right .7em top 50%',
                            backgroundSize: '.65em auto',
                        }}
                    >
                        {Object.values(statuses).map(s => (
                            <option key={s.id} value={s.id}>{s.label}</option>
                        ))}
                    </select>

                    <a
                        href={lead.profile_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1.5 text-xs sm:text-sm font-medium text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 px-3 py-2 sm:py-1.5 rounded-lg transition-colors w-full sm:w-auto"
                    >
                        <span className="hidden sm:inline">Buka LinkedIn</span>
                        <span className="sm:hidden">LinkedIn</span>
                        <ExternalLink size={14} />
                    </a>
                </div>
            </div>

            {/* Expansion Toggle */}
            <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div className="flex flex-wrap gap-2 sm:gap-4 text-xs sm:text-sm w-full sm:w-auto">
                    {lead.phone ? (
                        <span className="flex items-center gap-1.5 text-emerald-600 font-medium bg-emerald-50 px-2.5 py-1 sm:px-2 sm:py-1 rounded">
                            <Phone size={14} /> {lead.phone}
                        </span>
                    ) : (
                        <span className="flex items-center gap-1.5 text-slate-400">
                            <Phone size={14} /> Belum ada nomor
                        </span>
                    )}
                    {lead.notes && (
                        <span className="flex items-center gap-1.5 text-amber-600 font-medium bg-amber-50 px-2.5 py-1 sm:px-2 sm:py-1 rounded">
                            <FileText size={14} /> Ada catatan
                        </span>
                    )}
                </div>

                <button
                    onClick={() => onToggleExpand(lead.id)}
                    className="text-xs sm:text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors bg-slate-50 sm:bg-transparent px-3 py-2 sm:px-0 sm:py-0 rounded-lg w-full sm:w-auto text-center"
                >
                    {isExpanded ? 'Tutup Detail' : 'Tulis Catatan / Follow Up'}
                </button>
            </div>

            {/* Expanded Edit Section */}
            {isExpanded && (
                <div className="mt-4 pt-4 border-t border-slate-100 bg-slate-50 -mx-4 sm:-mx-6 -mb-4 sm:-mb-6 p-4 sm:p-6 rounded-b-2xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                        <div>
                            <label className="text-xs sm:text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
                                <Phone size={14} className="sm:w-4 sm:h-4" /> Update Nomor Telepon
                            </label>
                            <input
                                type="text"
                                placeholder="Contoh: 081234567890"
                                value={lead.phone}
                                onChange={(e) => onUpdate(lead.id, 'phone', e.target.value)}
                                className="w-full px-3 py-2 sm:px-4 sm:py-2.5 text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-white"
                            />
                        </div>
                        <div>
                            <label className="text-xs sm:text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
                                <FileText size={14} className="sm:w-4 sm:h-4" /> Log Catatan (Notes)
                            </label>
                            <textarea
                                rows={3}
                                placeholder="Catat hasil pembicaraan, jadwal meeting, dll..."
                                value={lead.notes}
                                onChange={(e) => onUpdate(lead.id, 'notes', e.target.value)}
                                className="w-full px-3 py-2 sm:px-4 sm:py-2.5 text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-white resize-none"
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
