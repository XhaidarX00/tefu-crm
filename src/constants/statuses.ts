import type { StatusMap } from '@/types';

export const STATUSES: StatusMap = {
    NEW: { id: 'new', label: 'Belum Disentuh', color: 'bg-slate-100 text-slate-700 border-slate-200' },
    FOLLOW_UP: { id: 'follow_up', label: 'Follow Up', color: 'bg-blue-100 text-blue-700 border-blue-200' },
    GOT_CONTACT: { id: 'got_contact', label: 'Dapat Kontak', color: 'bg-amber-100 text-amber-700 border-amber-200' },
    SUCCESS: { id: 'success', label: 'Berhasil/Meeting', color: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
    REJECTED: { id: 'rejected', label: 'Ditolak/Tidak Valid', color: 'bg-red-100 text-red-700 border-red-200' },
};
