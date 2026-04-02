import type { Lead } from '@/types';

const CSV_HEADERS = ['name', 'jabatan', 'location', 'company', 'email', 'profile_url', 'status', 'phone', 'notes'];

function escapeCsvValue(val: string): string {
    if (!val) return '';
    // Wrap in quotes if value contains comma, newline, or quote
    if (val.includes(',') || val.includes('\n') || val.includes('"')) {
        return `"${val.replace(/"/g, '""')}"`;
    }
    return val;
}

/**
 * Convert Lead[] ke string CSV (termasuk status, phone, notes terkini)
 */
export function leadsToCSVString(leads: Lead[]): string {
    const header = CSV_HEADERS.join(',');
    const rows = leads.map((lead) => {
        return [
            escapeCsvValue(lead.name),
            escapeCsvValue(lead.jabatan),
            escapeCsvValue(lead.location),
            escapeCsvValue(lead.company),
            escapeCsvValue(lead.email || ''),
            escapeCsvValue(lead.profile_url),
            escapeCsvValue(lead.status),
            escapeCsvValue(lead.phone),
            escapeCsvValue(lead.notes),
        ].join(',');
    });
    return [header, ...rows].join('\n');
}

/**
 * Trigger download file CSV di browser
 */
export function exportLeadsToCSV(leads: Lead[], filename = 'tefu_leads_export.csv'): void {
    const csvString = leadsToCSVString(leads);
    const blob = new Blob(['\uFEFF' + csvString], { type: 'text/csv;charset=utf-8;' }); // BOM for Excel
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}
