'use client';

import { useLeads } from '@/hooks/useLeads';
import { STATUSES } from '@/constants/statuses';
import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';
import LeadCard from '@/components/LeadCard';
import EmptyState from '@/components/EmptyState';

export default function App() {
    const {
        leads,
        filteredLeads,
        stats,
        activeTab,
        setActiveTab,
        expandedLeadId,
        toggleExpand,
        updateLead,
        handleFileUpload,
        handleExport,
        isMounted,
        isLoading,
        error,
        refetch,
    } = useLeads();

    // Mencegah hydration mismatch di Next.js
    if (!isMounted) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center text-slate-500">
                Memuat CRM...
            </div>
        );
    }

    // Error state — koneksi Supabase gagal
    if (error) {
        return (
            <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center gap-4 text-slate-600 px-4">
                <div className="text-4xl">⚠️</div>
                <h2 className="text-xl font-semibold text-slate-800">Koneksi Database Gagal</h2>
                <p className="text-sm text-center max-w-md">{error}</p>
                <button
                    onClick={refetch}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700 transition-colors"
                >
                    Coba Lagi
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-800 selection:bg-indigo-100">

            <Header
                stats={stats}
                onFileUpload={handleFileUpload}
                onExport={handleExport}
            />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex flex-col lg:flex-row gap-6 lg:gap-8">

                <Sidebar
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                    leads={leads}
                    statuses={STATUSES}
                    totalCount={stats.total}
                />

                {/* Content Area */}
                <div className="flex-1 min-w-0">

                    {/* Loading indicator */}
                    {isLoading && (
                        <div className="flex items-center justify-center py-16 text-slate-400">
                            <div className="flex flex-col items-center gap-3">
                                <div className="w-8 h-8 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin" />
                                <span className="text-sm">Memuat dari database...</span>
                            </div>
                        </div>
                    )}

                    {/* Content */}
                    {!isLoading && (
                        filteredLeads.length === 0 ? (
                            <EmptyState />
                        ) : (
                            <div className="flex flex-col gap-4">
                                {filteredLeads.map((lead) => (
                                    <LeadCard
                                        key={lead.id}
                                        lead={lead}
                                        isExpanded={expandedLeadId === lead.id}
                                        onToggleExpand={toggleExpand}
                                        onUpdate={updateLead}
                                        statuses={STATUSES}
                                    />
                                ))}
                            </div>
                        )
                    )}
                </div>

            </main>
        </div>
    );
}
