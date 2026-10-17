<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Architecture rules
- All site content (events, media, stories, blog, stats, team, partners, settings) lives in Lovable Cloud tables with `published` flags; public pages read via `src/lib/content.ts` query options — never hard-code organisational facts.
- Admin CRUD is config-driven from `src/lib/admin-config.ts`; add a table there instead of writing new admin pages.
- Media bucket is private (workspace blocks public buckets); images are served through `/api/public/media/$` and stored as that path in `*_url` columns.
- Staff access = row in `user_roles` (admin/editor); the first account to sign up becomes admin via trigger.
- AI media drafting uses an admin-verified server function and Responses streaming; video input is five browser-sampled frames, explicitly not audio/subtitles, and reviewed drafts populate existing media fields before Save.
- Preserve unedited site settings keys on contact saves because settings also holds persistent AI provider-denial state.
