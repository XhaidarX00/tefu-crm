import type { Lead } from '@/types';

/**
 * Parse CSV text menjadi array Lead[].
 * Mendukung kolom: name, jabatan, location, company, email, profile_url
 */
export function parseCSVToLeads(text: string): Lead[] {
    const rows = text.split('\n');
    const newLeads: Lead[] = [];

    for (let i = 1; i < rows.length; i++) {
        if (!rows[i].trim()) continue;
        const cols = rows[i].match(/(\".*?\"|[^",\s]+)(?=\s*,|\s*$)/g) || [];
        if (cols.length >= 4) {
            newLeads.push({
                id: Date.now().toString() + i,
                name: cols[0]?.replace(/"/g, '') || 'Unknown',
                jabatan: cols[1]?.replace(/"/g, '') || '-',
                location: cols[2]?.replace(/"/g, '') || '-',
                company: cols[3]?.replace(/"/g, '') || '-',
                email: cols[4]?.replace(/"/g, '') || '',
                profile_url: cols[5]?.replace(/"/g, '') || '',
                status: 'new',
                notes: '',
                phone: '',
            });
        }
    }

    return newLeads;
}

/**
 * Baca File object dan return Lead[]
 */
export async function readCSVFile(file: File): Promise<Lead[]> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            const text = e.target?.result as string;
            resolve(parseCSVToLeads(text));
        };
        reader.onerror = () => reject(new Error('Gagal membaca file CSV'));
        reader.readAsText(file);
    });
}
