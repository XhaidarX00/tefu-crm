import { Upload, Download } from 'lucide-react';

interface HeaderStats {
    total: number;
    success: number;
}

interface HeaderProps {
    stats: HeaderStats;
    onFileUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
    onExport: () => void;
}

export default function Header({ stats, onFileUpload, onExport }: HeaderProps) {
    return (
        <header className="bg-white border-b border-slate-200 sticky top-0 z-20 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                        Tele - CRM Workspace
                    </h1>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1">
                        Kelola prospek LinkedIn untuk departemen IT
                    </p>
                </div>

                <div className="flex w-full sm:w-auto items-center justify-between sm:justify-end gap-4">
                    {/* Stats */}
                    <div className="flex gap-4 text-sm mr-0 sm:mr-4 border-r-0 sm:border-r border-slate-200 pr-0 sm:pr-6">
                        <div className="flex flex-col items-start sm:items-end">
                            <span className="text-xs sm:text-sm text-slate-500">Total Prospek</span>
                            <span className="font-semibold text-slate-900">{stats.total}</span>
                        </div>
                        <div className="flex flex-col items-start sm:items-end">
                            <span className="text-xs sm:text-sm text-emerald-600">Berhasil</span>
                            <span className="font-semibold text-emerald-700">{stats.success}</span>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-2">
                        {/* Export CSV */}
                        <button
                            onClick={onExport}
                            title="Export data leads terkini ke CSV"
                            className="flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-4 py-2 sm:px-5 sm:py-2.5 rounded-lg text-sm font-medium transition-colors shadow-sm shrink-0"
                        >
                            <Download size={16} />
                            <span className="hidden sm:inline">Export CSV</span>
                        </button>

                        {/* Import CSV */}
                        <label className="cursor-pointer bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 sm:px-5 sm:py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 shadow-sm shrink-0">
                            <Upload size={16} />
                            <span className="hidden sm:inline">Import CSV Baru</span>
                            <span className="sm:hidden">Import CSV</span>
                            <input
                                type="file"
                                accept=".csv"
                                className="hidden"
                                onChange={onFileUpload}
                            />
                        </label>
                    </div>
                </div>
            </div>
        </header>
    );
}
