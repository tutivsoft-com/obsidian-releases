# obsidian-releases architecture

Repository: [tutivsoft-com/obsidian-releases](https://github.com/tutivsoft-com/obsidian-releases).

Community plugins list, theme list, and releases of Obsidian.

The JSON files are data snapshots. Desktop release metadata describes downloadable software. This checkout contains no Obsidian application source or user interface.

- [start.sh](start.sh) prints guidance and exits.
- [package.json](package.json) defines a Prettier command that rewrites community JSON files.
- [catalog.test.cjs](catalog.test.cjs) reads local files without modifying them.

The repository version in [VERSION](VERSION) and [the manifest](rahul_manifest.yaml) is independent of the desktop versions in [desktop-releases.json](desktop-releases.json).
