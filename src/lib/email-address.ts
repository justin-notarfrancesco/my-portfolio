/**
 * Server-only. Imported solely by the on-demand `/api/email` route, so the
 * address never appears in prerendered HTML or the client bundle — it is only
 * handed out after a Turnstile check passes. The repo is public, so production
 * reads it from Vercel env settings (see `.env.example`); dev uses a placeholder.
 */
export const EMAIL: string | undefined =
  import.meta.env.CONTACT_EMAIL?.trim() || (import.meta.env.DEV ? 'someone@example.com' : undefined);
