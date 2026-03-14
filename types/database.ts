// @/types/database.ts
// TypeScript types untuk Supabase PostgreSQL schema
// Menggantikan: models/Certificate.ts dan models/NjawiLook.ts

export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[];

// =====================================================
// DATABASE SCHEMA TYPES
// =====================================================

export interface Database {
    public: {
        Tables: {
            certificates: {
                Row: {
                    id: string;
                    nama: string;
                    gambar_url: string;
                    gambar_public_id: string;
                    created_at: string;
                    updated_at: string;
                };
                Insert: {
                    id?: string;
                    nama: string;
                    gambar_url: string;
                    gambar_public_id: string;
                    created_at?: string;
                    updated_at?: string;
                };
                Update: {
                    id?: string;
                    nama?: string;
                    gambar_url?: string;
                    gambar_public_id?: string;
                    created_at?: string;
                    updated_at?: string;
                };
            };
            njawi_look: {
                Row: {
                    id: string;
                    slug: string;
                    image_url: string;
                    image_public_id: string;
                    created_at: string;
                    updated_at: string;
                };
                Insert: {
                    id?: string;
                    slug: string;
                    image_url: string;
                    image_public_id: string;
                    created_at?: string;
                    updated_at?: string;
                };
                Update: {
                    id?: string;
                    slug?: string;
                    image_url?: string;
                    image_public_id?: string;
                    created_at?: string;
                    updated_at?: string;
                };
            };
            kosakata: {
                Row: {
                    id: string;
                    indo: string;
                    ngoko: string;
                    krama: string;
                    krama_inggil: string;
                    image_url: string | null;
                    created_at: string;
                };
                Insert: {
                    id: string;
                    indo: string;
                    ngoko: string;
                    krama: string;
                    krama_inggil: string;
                    image_url?: string | null;
                    created_at?: string;
                };
                Update: {
                    id?: string;
                    indo?: string;
                    ngoko?: string;
                    krama?: string;
                    krama_inggil?: string;
                    image_url?: string | null;
                    created_at?: string;
                };
            };
            kosakata_audio: {
                Row: {
                    id: string;
                    kosakata_id: string;
                    tingkatan: 'indo' | 'ngoko' | 'krama' | 'kramaInggil';
                    audio_url: string;
                };
                Insert: {
                    id?: string;
                    kosakata_id: string;
                    tingkatan: 'indo' | 'ngoko' | 'krama' | 'kramaInggil';
                    audio_url: string;
                };
                Update: {
                    id?: string;
                    kosakata_id?: string;
                    tingkatan?: 'indo' | 'ngoko' | 'krama' | 'kramaInggil';
                    audio_url?: string;
                };
            };
            musik: {
                Row: {
                    id: number;
                    title: string;
                    src: string | null;
                    image: string | null;
                    created_at: string;
                };
                Insert: {
                    id?: number;
                    title: string;
                    src?: string | null;
                    image?: string | null;
                    created_at?: string;
                };
                Update: {
                    id?: number;
                    title?: string;
                    src?: string | null;
                    image?: string | null;
                    created_at?: string;
                };
            };
            tembang_bait: {
                Row: {
                    id: number;
                    musik_id: number;
                    urutan: number;
                    audio_line: string;
                    alt_text: string | null;
                    notation: string | null;
                    lyrics: string | null;
                };
                Insert: {
                    id?: number;
                    musik_id: number;
                    urutan: number;
                    audio_line: string;
                    alt_text?: string | null;
                    notation?: string | null;
                    lyrics?: string | null;
                };
                Update: {
                    id?: number;
                    musik_id?: number;
                    urutan?: number;
                    audio_line?: string;
                    alt_text?: string | null;
                    notation?: string | null;
                    lyrics?: string | null;
                };
            };
        };
        Views: {
            kosakata_lengkap: {
                Row: {
                    id: string;
                    indo: string;
                    ngoko: string;
                    krama: string;
                    krama_inggil: string;
                    image_url: string | null;
                    created_at: string;
                    audio: Json;
                };
            };
            tembang_lengkap: {
                Row: {
                    id: number;
                    title: string;
                    src: string | null;
                    image: string | null;
                    created_at: string;
                    lyrics: Json;
                };
            };
        };
        Functions: Record<string, never>;
        Enums: Record<string, never>;
    };
}

// =====================================================
// CONVENIENCE TYPES (shorthand)
// =====================================================

export type Certificate = Database['public']['Tables']['certificates']['Row'];
export type CertificateInsert = Database['public']['Tables']['certificates']['Insert'];
export type CertificateUpdate = Database['public']['Tables']['certificates']['Update'];

export type NjawiLook = Database['public']['Tables']['njawi_look']['Row'];
export type NjawiLookInsert = Database['public']['Tables']['njawi_look']['Insert'];
export type NjawiLookUpdate = Database['public']['Tables']['njawi_look']['Update'];

export type Kosakata = Database['public']['Tables']['kosakata']['Row'];
export type KosakataaAudio = Database['public']['Tables']['kosakata_audio']['Row'];
export type Musik = Database['public']['Tables']['musik']['Row'];
export type TembangBait = Database['public']['Tables']['tembang_bait']['Row'];
