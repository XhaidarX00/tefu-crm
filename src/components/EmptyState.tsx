import { CheckCircle2 } from 'lucide-react';

export default function EmptyState() {
    return (
        <div className="bg-white border border-slate-200 border-dashed rounded-2xl p-8 sm:p-12 text-center">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 size={32} className="text-slate-300 w-8 h-8 sm:w-8 sm:h-8" />
            </div>
            <h3 className="text-base sm:text-lg font-medium text-slate-900">Tidak ada prospek</h3>
            <p className="text-sm sm:text-base text-slate-500 mt-1">Tidak ada data di status ini. Pekerjaan Anda selesai.</p>
        </div>
    );
}
