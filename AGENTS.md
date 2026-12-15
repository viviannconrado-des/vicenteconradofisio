<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project architecture
- Keep the one-page composition in `src/routes/index.tsx` and its site components in `src/components/site/`; this preserves the requested independently editable sections.
- Keep text, professional details, WhatsApp configuration, and photo paths in separate `src/config` modules; shared values must have one source of truth.
- Keep palette, typography, spacing, and motion in separate `src/config/*.css` files imported by `src/styles.css`; use semantic tokens and keep light-only styling.
- All WhatsApp controls use `WhatsAppLink` and the centralized URL; this prevents divergent contact destinations.
- Render only the supplied section copy from `src/config/content.ts`; preserve wording and punctuation, with only the explicitly permitted pillar-description capitalization.
- Share expandable behavior in `ExpandableCard`; pillars always show content on desktop while FAQ remains interactive at every size.
- Place `Footer` inside `ContactSection`; this keeps the last section and footer in one dark card.
- Keep optional photo sources and focal positions in `photographs.ts`; absent photos must produce text-only layouts without blank slots.
- Use `EntranceAnimations` for one-shot Intersection Observer entry animations via WAAPI; never pre-hide content or animate hero text and its primary CTA, and cancel on reduced motion.
- `FloatingWhatsAppCTA` observes the hero button and whole contact card, receives menu state from the route, and is CSS-hidden at the same desktop threshold as header navigation.
- On mobile the body remains a native scroll area with a reserved bottom dock zone; this prevents the persistent contact link from covering readable or interactive content.
