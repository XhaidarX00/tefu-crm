import { Briefcase } from 'lucide-react';
import type { Lead, StatusMap } from '@/types';

interface SidebarProps {
    activeTab: string;
    setActiveTab: (tab: string) => void;
    leads: Lead[];
    statuses: StatusMap;
    totalCount: number;
}

export default function Sidebar({
    activeTab,
    setActiveTab,
    leads,
    statuses,
    totalCount,
}: SidebarProps) {
    return (
        <div className="w-full lg:w-64 shrink-0">
            <div className="lg:sticky lg:top-32 flex flex-col">
                <h2 className="hidden lg:block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 ml-2">
                    To-Do List / Status
                </h2>

                {/* Scrollable horizontal di mobile, vertikal di desktop */}
                <div
                    className="flex flex-row lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0 -mx-4 px-4 lg:mx-0 lg:px-0 hide-scrollbar"
                    style={{ scrollbarWidth: 'none' }}
                >
                    {/* Tombol Semua Data */}
                    <button
                        onClick={() => setActiveTab('all')}
                        className={`flex items-center justify-between p-2 lg:p-3 rounded-xl transition-all whitespace-nowrap shrink-0 ${activeTab === 'all'
                            ? 'bg-indigo-50 text-indigo-700 font-medium'
                            : 'text-slate-600 bg-white lg:bg-transparent border lg:border-transparent border-slate-200 hover:bg-slate-100'
                            }`}
                    >
                        <span className="flex items-center gap-2 text-sm lg:text-base">
                            <Briefcase size={16} className="lg:w-[18px] lg:h-[18px]" /> Semua Data
                        </span>
                        <span className="ml-2 bg-white lg:bg-white text-xs px-2 py-0.5 lg:py-1 rounded-full border border-slate-200 shadow-sm lg:shadow-none">
                            {totalCount}
                        </span>
                    </button>

                    {/* Loop status buttons */}
                    {Object.entries(statuses).map(([, status]) => (
                        <button
                            key={status.id}
                            onClick={() => setActiveTab(status.id)}
                            className={`flex items-center justify-between p-2 lg:p-3 rounded-xl transition-all whitespace-nowrap shrink-0 ${activeTab === status.id
                                ? 'bg-indigo-50 text-indigo-700 font-medium'
                                : 'text-slate-600 bg-white lg:bg-transparent border lg:border-transparent border-slate-200 hover:bg-slate-100'
                                }`}
                        >
                            <div className="flex items-center gap-2 text-sm lg:text-base">
                                <div className={`w-2 h-2 lg:w-3 lg:h-3 rounded-full ${status.color.split(' ')[0]}`} />
                                <span>{status.label}</span>
                            </div>
                            <span className="ml-2 bg-white text-xs px-2 py-0.5 lg:py-1 rounded-full border border-slate-200 shadow-sm lg:shadow-none">
                                {leads.filter(l => l.status === status.id).length}
                            </span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
