import { NextRequest, NextResponse } from 'next/server';
import { writeFile, readFile } from 'fs/promises';
import path from 'path';
import { supabase } from '@/lib/supabase';

const CSV_PATH = path.join(process.cwd(), 'public', 'data', 'linkedin_profiles_IT Departemen.csv');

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
 * Upload file CSV: simpan ke public/data/ DAN upsert data ke Supabase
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

        // 1. Simpan file ke public/data/
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);
        await writeFile(CSV_PATH, buffer);

        const text = buffer.toString('utf-8');

        // 2. Parse CSV
        const leads = parseCSVToLeads(text);

        // 3. Upsert ke Supabase (conflict on profile_url)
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
        }

        return NextResponse.json({
            success: true,
            count  : leads.length,
            upserted,
            message: `${leads.length} leads berhasil diupload dan disimpan ke database`,
        });
    } catch (error) {
        console.error('Error upload CSV:', error);
        return NextResponse.json({ error: 'Gagal menyimpan file' }, { status: 500 });
    }
}

// ─── GET /api/csv — Download CSV ─────────────────────────────────────────────

/**
 * GET /api/csv
 * Download CSV dari public/data/
 */
export async function GET() {
    try {
        const fileBuffer = await readFile(CSV_PATH);

        return new NextResponse(fileBuffer, {
            status: 200,
            headers: {
                'Content-Type'       : 'text/csv; charset=utf-8',
                'Content-Disposition': 'attachment; filename="linkedin_profiles_IT_Departemen.csv"',
            },
        });
    } catch {
        return NextResponse.json(
            { error: 'File CSV tidak ditemukan. Upload terlebih dahulu.' },
            { status: 404 }
        );
    }
}
