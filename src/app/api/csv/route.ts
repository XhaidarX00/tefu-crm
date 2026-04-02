import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

// ─── CSV Parser (server-side) ─────────────────────────────────────────────────

/**
 * Parse satu baris CSV yang mendukung quoted values
 */
function parseCSVRow(row: string): string[] {
    const result: string[] = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < row.length; i++) {
        const char = row[i];
        if (char === '"') {
            if (inQuotes && row[i + 1] === '"') {
                current += '"';
                i++;
            } else {
                inQuotes = !inQuotes;
            }
        } else if (char === ',' && !inQuotes) {
            result.push(current.trim());
            current = '';
        } else {
            current += char;
        }
    }
    result.push(current.trim());
    return result;
}

/**
 * Parse CSV text menjadi array of lead objects untuk di-upsert ke Supabase
 */
function parseCSVToLeads(text: string) {
    const lines = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
    const leads = [];

    for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;

        const cols = parseCSVRow(line);
        const name = cols[0] || '';
        if (!name) continue;

        leads.push({
            name,
            jabatan    : cols[1] || '',
            location   : cols[2] || '',
            company    : cols[3] || '',
            email      : cols[4] || '',
            profile_url: cols[5] || '',
            status     : 'new',
            notes      : '',
            phone      : '',
        });
    }

    return leads;
}

// ─── POST /api/csv — Upload CSV → simpan file + upsert ke Supabase ────────────

/**
 * POST /api/csv
 * Upload file CSV: upsert data langsung ke Supabase tanpa menyimpan file ke disk
 */
export async function POST(request: NextRequest) {
    try {
        const formData = await request.formData();
        const file = formData.get('file') as File | null;

        if (!file) {
            return NextResponse.json({ error: 'Tidak ada file yang dikirim' }, { status: 400 });
        }

        if (!file.name.endsWith('.csv')) {
            return NextResponse.json({ error: 'File harus berformat .csv' }, { status: 400 });
        }

        // BACA FILE LANGSUNG KE MEMORI, JANGAN GUNAKAN writeFile
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);
        const text = buffer.toString('utf-8');

        // Parse CSV
        const leads = parseCSVToLeads(text);

        // Upsert ke Supabase (conflict on profile_url)
        let upserted = 0;
        const BATCH_SIZE = 50;

        for (let i = 0; i < leads.length; i += BATCH_SIZE) {
            const batch = leads.slice(i, i + BATCH_SIZE);
            const { error } = await supabase
                .from('leads')
                .upsert(batch, {
                    onConflict      : 'profile_url',
                    ignoreDuplicates: false,
                });

            if (!error) upserted += batch.length;
            else console.error('Supabase Upsert Error:', error);
        }

        return NextResponse.json({
            success: true,
            count  : leads.length,
            upserted,
            message: `${leads.length} leads berhasil diupload dan disimpan ke database`,
        });
    } catch (error) {
        console.error('Error upload CSV:', error);
        return NextResponse.json({ error: 'Gagal memproses file' }, { status: 500 });
    }
}

// ─── GET /api/csv — Download CSV ─────────────────────────────────────────────

/**
 * GET /api/csv
 * Generate CSV langsung dari Supabase (bukan dari file disk)
 */
export async function GET() {
    try {
        const { data, error } = await supabase.from('leads').select('*');
        if (error) throw error;
        
        if (!data || data.length === 0) {
            return NextResponse.json({ error: 'Tidak ada data di database' }, { status: 404 });
        }

        const header = ['name', 'jabatan', 'location', 'company', 'email', 'profile_url', 'status', 'notes', 'phone'].join(',');
        const rows = data.map((lead: any) => {
            return [
                `"${lead.name || ''}"`,
                `"${lead.jabatan || ''}"`,
                `"${lead.location || ''}"`,
                `"${lead.company || ''}"`,
                `"${lead.email || ''}"`,
                `"${lead.profile_url || ''}"`,
                `"${lead.status || ''}"`,
                `"${lead.notes || ''}"`,
                `"${lead.phone || ''}"`
            ].join(',');
        });
        const csvContent = [header, ...rows].join('\\n');

        return new NextResponse(csvContent, {
            status: 200,
            headers: {
                'Content-Type'       : 'text/csv; charset=utf-8',
                'Content-Disposition': 'attachment; filename="linkedin_profiles_export.csv"',
            },
        });
    } catch (error) {
        console.error('Error generate CSV:', error);
        return NextResponse.json(
            { error: 'Gagal generate CSV dari database.' },
            { status: 500 }
        );
    }
}
