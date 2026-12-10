/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL: string
  readonly VITE_SUPABASE_ANON_KEY: string
  /** Set this to put the public site back behind the "coming soon" gate. */
  readonly VITE_SITE_PASSWORD?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
