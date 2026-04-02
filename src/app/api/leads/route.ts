import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

/**
 * GET /api/leads
 * Ambil semua leads dari Supabase, diurutkan dari terbaru
 */
export async function GET() {
    try {
        const { data, error } = await supabase
            .from('leads')
            .select('*')
            .order('created_at', { ascending: true });

        if (error) {
            console.error('[GET /api/leads] Supabase error:', error);
            return NextResponse.json({ error: error.message }, { status: 500 });
        }

        return NextResponse.json({ leads: data ?? [] });
    } catch (err) {
        console.error('[GET /api/leads] Unexpected error:', err);
        return NextResponse.json({ error: 'Gagal mengambil data leads' }, { status: 500 });
    }
}

/**
 * PATCH /api/leads
 * Update satu atau beberapa field pada satu lead berdasarkan id
 *
 * Body: { id: string, field: keyof Lead, value: string }
 *   atau multi field: { id: string, updates: Partial<Lead> }
 */
export async function PATCH(request: NextRequest) {
    try {
        const body = await request.json();
        const { id, field, value, updates } = body;

        if (!id) {
            return NextResponse.json({ error: 'ID lead tidak disertakan' }, { status: 400 });
        }

        // Support single field update atau multi-field updates
        const updatePayload: Record<string, string> = updates ?? { [field]: value };

        if (Object.keys(updatePayload).length === 0) {
            return NextResponse.json({ error: 'Tidak ada field yang diupdate' }, { status: 400 });
        }

        const { data, error } = await supabase
            .from('leads')
            .update(updatePayload)
            .eq('id', id)
            .select()
            .single();

        if (error) {
            console.error('[PATCH /api/leads] Supabase error:', error);
            return NextResponse.json({ error: error.message }, { status: 500 });
        }

        return NextResponse.json({ success: true, lead: data });
    } catch (err) {
        console.error('[PATCH /api/leads] Unexpected error:', err);
        return NextResponse.json({ error: 'Gagal mengupdate lead' }, { status: 500 });
    }
}

/**
 * POST /api/leads
 * Upsert array of leads ke Supabase (digunakan saat upload CSV)
 *
 * Body: { leads: Lead[] }
 */
export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { leads } = body;

        if (!Array.isArray(leads) || leads.length === 0) {
            return NextResponse.json({ error: 'Data leads tidak valid' }, { status: 400 });
        }

        // Batch upsert — conflict berdasarkan profile_url
        const { data, error } = await supabase
            .from('leads')
            .upsert(leads, {
                onConflict      : 'profile_url',
                ignoreDuplicates: false,
            })
            .select();

        if (error) {
            console.error('[POST /api/leads] Supabase error:', error);
            return NextResponse.json({ error: error.message }, { status: 500 });
        }

        return NextResponse.json({
            success : true,
            count   : data?.length ?? leads.length,
            message : `${data?.length ?? leads.length} leads berhasil disimpan ke database`,
        });
    } catch (err) {
        console.error('[POST /api/leads] Unexpected error:', err);
        return NextResponse.json({ error: 'Gagal menyimpan leads' }, { status: 500 });
    }
}
