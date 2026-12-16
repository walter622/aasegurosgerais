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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Application conventions
- Keep approved campaign text in `src/content/lp.ts` and photography in `src/content/images.ts` so editorial updates stay independent of layout.
- Use a shared validated schema for quotation input and an isolated POST server function for storage; quotation submissions are private and have no visitor read policies.
- Define the campaign's visual roles and responsive component styles in `src/styles.css`; shared Button variants implement all quotation CTAs.
- Keep the main video in its own section after the quotation hero and FAQ as the final content section immediately before the footer, so client review follows a clear reading order.
- Navigate to `/obrigado` only after a quotation insert succeeds; keep the WhatsApp CTA on that route rather than floating on the campaign, so failed submissions never appear confirmed.
