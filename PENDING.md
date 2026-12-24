# Pending

- [ ] After publishing `whatever-expressive-core` 0.2.1: raise it to `^0.2.1` in
  `package.json`. It adds the missing `more_horiz` and `progress_activity` icons.
- [ ] Words still fixed in English, mostly for screen readers: `badge`,
  `breadcrumb`, `carousel`, `combobox`, `expressive-carousel`, `fab-menu`,
  `pagination`, `search`, `sidebar` and the close button of `sonner`. Give them
  props, as `closeLabel` in `dialog.tsx` or `labels` in `date-picker.tsx`.

After adding or removing components, run `pnpm registry:build` and commit
`registry.json`.
