import type { Lead } from '@/types';

// 5 sample leads sebagai fallback sebelum CSV di-upload
// Data 528 prospek diakses via fitur Upload CSV
export const INITIAL_DATA: Lead[] = [
    { id: '1', name: 'Richi Angraini, S.Kom', jabatan: 'Head of Information Technology', location: 'Jakarta Selatan', company: 'Mayapada Hospital', profile_url: 'https://www.linkedin.com/in/richi-angraini-s-kom-48a33a57', status: 'new', notes: '', phone: '' },
    { id: '2', name: 'Effendi Tan', jabatan: 'Head of Information Technology', location: 'Indonesia', company: 'PT Energi Sejahtera Mas (ESM)', profile_url: 'https://www.linkedin.com/in/effendi-tan-ba2a4231', status: 'new', notes: '', phone: '' },
    { id: '3', name: 'Yanuar Widjaja', jabatan: 'IST Division Head', location: 'Jakarta', company: 'PT Lippo General Insurance Tbk', profile_url: 'https://www.linkedin.com/in/yanuarwidjaja', status: 'new', notes: '', phone: '' },
    { id: '4', name: 'Alfa Waris', jabatan: 'Departmen head IT Operation', location: 'Jakarta Raya', company: 'PT. Pegadaian', profile_url: 'https://www.linkedin.com/in/alfa-waris-bb45008', status: 'new', notes: '', phone: '' },
    { id: '5', name: 'Muharto MSc, CISA', jabatan: 'Director of Information Technology', location: 'Indonesia', company: 'Bank Syariah Indonesia Tbk', profile_url: 'https://www.linkedin.com/in/muharto-msc-cisa', status: 'new', notes: '', phone: '' },
];
