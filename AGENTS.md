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

- Private screens live under `src/routes/_authenticated/` (client-only gate to `/auth`); landing, language, market, product pages stay public. Why: session lives in the browser.
- All writes to products/inquiries go through SECURITY DEFINER RPCs that check `auth.uid()` ownership (product_keys/inquiry_keys); inquiries are readable only by buyer and listing owner. Why: no direct table writes for anon/authenticated.
