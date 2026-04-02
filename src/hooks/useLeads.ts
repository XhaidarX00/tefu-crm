'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import type { Lead } from '@/types';
import { readCSVFile } from '@/utils/csvParser';
import { exportLeadsToCSV } from '@/utils/csvExporter';
import { STATUSES } from '@/constants/statuses';

export function useLeads() {
    const [leads, setLeads] = useState<Lead[]>([]);
    const [activeTab, setActiveTab] = useState<string>('all');
    const [expandedLeadId, setExpandedLeadId] = useState<string | null>(null);
    const [isMounted, setIsMounted] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // ─── Fetch leads dari Supabase via API ─────────────────────────────────────

    const fetchLeads = useCallback(async () => {
        try {
            setIsLoading(true);
            setError(null);

            const res = await fetch('/api/leads');
            if (!res.ok) throw new Error(`HTTP ${res.status}`);

            const json = await res.json();
            setLeads(json.leads ?? []);
        } catch (err) {
            console.error('[useLeads] Gagal fetch leads:', err);
            setError('Gagal memuat data dari database. Periksa koneksi Supabase.');
        } finally {
            setIsLoading(false);
        }
    }, []);

    // Load saat pertama mount
    useEffect(() => {
        setIsMounted(true);
        fetchLeads();
    }, [fetchLeads]);

    // ─── Update satu field pada satu lead (optimistic + sync ke Supabase) ─────

    const updateLead = useCallback(async (id: string, field: keyof Lead, value: string) => {
        // 1. Optimistic update — langsung update UI
        setLeads(prev =>
            prev.map(lead => (lead.id === id ? { ...lead, [field]: value } : lead))
        );

        // 2. Sync ke Supabase via API
        try {
            const res = await fetch('/api/leads', {
                method : 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body   : JSON.stringify({ id, field, value }),
            });

            if (!res.ok) {
                const err = await res.json();
                throw new Error(err.error ?? 'Gagal update');
            }
        } catch (err) {
            console.error('[useLeads] Gagal update lead:', err);
            // Rollback: refetch dari server jika gagal
            fetchLeads();
        }
    }, [fetchLeads]);

    // ─── Toggle expand/collapse ────────────────────────────────────────────────

    const toggleExpand = useCallback((id: string) => {
        setExpandedLeadId(prev => (prev === id ? null : id));
    }, []);

    // ─── Upload CSV → parse → simpan file + upsert ke Supabase ───────────────

    const handleFileUpload = useCallback(async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        try {
            setIsLoading(true);

            // 1. Parse CSV di client (untuk preview cepat)
            const parsedLeads = await readCSVFile(file);

            // 2. Upload file ke server → simpan ke public/data/ + upsert ke Supabase
            const formData = new FormData();
            formData.append('file', file);

            const uploadRes = await fetch('/api/csv', { method: 'POST', body: formData });
            if (!uploadRes.ok) {
                const err = await uploadRes.json();
                throw new Error(err.error ?? 'Upload gagal');
            }

            const uploadResult = await uploadRes.json();
            console.log(`✅ Upload berhasil: ${uploadResult.message}`);

            // 3. Refresh dari Supabase untuk dapat data terkini (dengan UUID dari DB)
            await fetchLeads();

            // Fallback: jika Supabase belum selesai, tampilkan parsed data dulu
            if (parsedLeads.length > 0 && leads.length === 0) {
                setLeads(parsedLeads);
            }
        } catch (err) {
            console.error('[useLeads] Gagal upload CSV:', err);
            setError('Gagal mengupload CSV. Coba lagi.');
        } finally {
            setIsLoading(false);
        }

        // Reset input agar file yang sama bisa di-upload ulang
        event.target.value = '';
    }, [fetchLeads, leads.length]);

    // ─── Export CSV ────────────────────────────────────────────────────────────

    const handleExport = useCallback(() => {
        exportLeadsToCSV(leads);
    }, [leads]);

    // ─── Filtered leads berdasarkan tab aktif ──────────────────────────────────

    const filteredLeads = useMemo(() => {
        if (activeTab === 'all') return leads;
        return leads.filter(lead => lead.status === activeTab);
    }, [leads, activeTab]);

    // ─── Stats ringkasan ───────────────────────────────────────────────────────

    const stats = useMemo(() => ({
        total  : leads.length,
        success: leads.filter(l => l.status === STATUSES.SUCCESS.id).length,
    }), [leads]);

    return {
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
        refetch: fetchLeads,
    };
}
