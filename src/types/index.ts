export interface Lead {
    id         : string;
    name       : string;
    jabatan    : string;
    location   : string;
    company    : string;
    email?     : string;
    profile_url: string;
    status     : string;
    notes      : string;
    phone      : string;
    created_at?: string;
    updated_at?: string;
}

export interface StatusDef {
    id   : string;
    label: string;
    color: string;
}

export type StatusMap = Record<string, StatusDef>;
