# 0x636a

Open content/ as an Obsidian vault. In Files and links, disable Wikilinks, choose relative links and save attachments in a subfolder named screenshots under the current folder. Configure the Templates core plugin to use templates. Keep raw notes and drafts in a separate private vault. Every pushed file, including on branches, is public here.

## Publish

1. Create a lowercase hyphenated file like writeups/independent-labs/metasploitable3.md or research/dns.md or articles/my-note.md. Create subfolders as needed. Avoid index.md. Keep the filename stable for permanent links.
2. Use the automatic Templater write-up template under writeups, or insert publication.md with the core Templates plugin elsewhere. Fill in the title, description and date. Use lowercase hyphenated tags. Delete optional fields you do not use. Both templates supply publication metadata and leave the body blank. Add, rename, reorder or omit sections to suit the publication. The title becomes the H1. Use ## and ### for automatically generated navigation. Use standard relative Markdown links including .md and ![caption](screenshots/figure.png) for screenshots. Use fenced code with a language, including mermaid for diagrams.
3. Review publication rights, personal identifiers, screenshots and metadata before pushing. Set publish to true in the approved copy. A false or missing value excludes the note from the production site. Use unquoted YAML booleans. It cannot make a Git file private.
4. Commit this Markdown and its images on a branch, open a pull request, check Publish / build, then merge into main. The Publish workflow builds the indexes, RSS, search and article navigation, checks links, and deploys to https://0x636a-sec.github.io/ after successful validation. No sidebar edits are needed. Direct pushes to main also trigger deployment.

## Local preview (optional)

Use Node 24. Run `npm ci` then `npm run dev`. Open http://localhost:4321/writeups/ and select your draft. With `publish: false`, title and date are enough to start. Keep the development server local. Avoid linking published notes to drafts. For search and final checks run npm run build then npm run preview. Production preview and Pagefind include only published notes. Validation includes limited pattern checks, not comprehensive secret scanning. Do not put private files in public/ or tracked directories.

## Reinstalling the laptop

Before erasing anything, close Obsidian and run `just stop`. With an encrypted external drive mounted, run `just backup "/path/to/drive/0x636a-vault-YYYY-MM-DD"` from the project. Replace the example with a new directory under an existing folder. This is an unencrypted copy of content/ including hidden settings, plugins, drafts, screenshots and any trash. Keep it private. Check the copy on a separate device and open a sample note and screenshot before erasing the laptop. Back up other vaults, local work outside content/, Git credentials and recovery information separately.

On CachyOS install Git, mise, just, Python 3.11+ and Obsidian. Then run:

```sh
git clone https://github.com/0x636a-sec/0x636a-sec.github.io.git
cd 0x636a-sec.github.io
just setup
just restore "/path/to/drive/0x636a-vault-YYYY-MM-DD"
just start
```

Restore only your own trusted backup before opening content/ as a vault. Existing files win. Review reported differences manually. Confirm Templater's per-device trigger is on and writeups maps to templates/writeup.md. Check Files and links uses relative Markdown paths, Wikilinks off and screenshots as the subfolder under the current folder. Verify a local draft with an image. HTTPS cloning needs no SSH key to read, but authenticate again before pushing. Inspect git status and stage only intended public files.

## Recreate the writing environment without a settings backup

On a fresh clone with Git, curl, Python 3.11+, mise, just and Obsidian installed, leave Obsidian closed. Run `just bootstrap` from the repository root before opening the vault. For the Obsidian profile alone run `just obsidian`. Use this path instead of restoring .obsidian from a backup. If recovering a complete vault, use the restore instructions above first.

The profile in config/obsidian.json configures relative Markdown links, automatic link updates, new notes in the current folder, ./screenshots beside the note, the core template location and the Templater writeups rule. The installer downloads Templater 2.27.0 from its upstream GitHub release and verifies three SHA-256 digests before installing. Requires Obsidian 1.13 or newer. Generated settings and plugin files stay in the ignored content/.obsidian folder.

1. Open content/ as your vault. Review the plugin and template, allow community plugins and enable Templater. Leave the native default template for new notes empty.
2. Under Templater, enable Trigger Templater on new file creation on this device. Confirm only matching files is enabled. No user system commands or startup templates are needed.
3. Right-click writeups, create a note and enter a title. Check that publish is unchecked. Paste an image and confirm it appears under screenshots beside the note.
4. Run `just start` to preview. Use `just obsidian-check` for a read-only comparison. It cannot verify device-local consent or test the Obsidian UI.

Existing .obsidian directories are checked only. Any differences, including a newer plugin, are reported without overwriting files. Never commit .obsidian, personal settings, credentials or drafts. Other personal plugins, themes, keyboard shortcuts and notes require a separate private backup.

## Manual Obsidian setup

Use this checklist if you opened the vault before running `just bootstrap`, or if you want to reproduce the writing setup by hand. Keep existing settings you prefer. The reference profile is [config/obsidian.json](config/obsidian.json).

1. Open the repository's `content/` folder as the vault. Paths below start inside that folder.
2. In **Settings → Files and links**, apply the table below.
3. In **Core plugins**, enable **Templates**. In **Templates**, select `templates` as the template folder. Use **Templates: Insert template** from the command palette to insert `publication.md` in articles or research notes.
4. In **Community plugins**, allow plugins for this trusted vault. If Templater is missing, browse for **Templater** by SilentVoid13 and install it. Enable it. The community catalog may offer a different version from the pinned installer.
5. In **Templater**, set the template folder to `templates`. Enable **Trigger Templater on new file creation** on each device. Choose folder templates, enable triggering only for matching files and add the rule below. Leave startup templates and user system commands off.

| Files and links | Value |
| --- | --- |
| Default location for new notes | Same folder as the current file |
| Default template for new notes | Leave blank |
| Default location for new attachments | Subfolder under the current folder |
| Subfolder name | `screenshots` |
| New link format | Path from current file |
| Automatically update internal links | On |
| Use Wikilinks | Off |

| Templater folder | Template file |
| --- | --- |
| `writeups` | `templates/writeup.md` |

Enable **Automatic jump to cursor** and desktop syntax highlighting. Leave **Jump to note content after creating note** and mobile syntax highlighting off to match the profile.

### Verify the writing workflow

Right-click `writeups` and choose **New note**. At the Templater prompt enter `Preview Test`. With that filename available, expect `writeups/preview-test.md`, title `Preview Test`, today's date, an unchecked publish box and a blank body with the cursor ready for writing. If you see literal `{{title}}`, check that the rule points to `writeup.md` and the native default template is blank.

Add any heading you want, then paste a harmless screenshot beneath it. Check that the file lands in `writeups/screenshots/` and the Markdown link is relative. Run `just start` from the repository root and open [local write-ups](http://localhost:4321/writeups/). Confirm the draft and image render, then run `just stop`. Remove only the test note and its test image before committing.

Run `just obsidian-check` to compare the saved settings and plugin files. A nonzero exit reports differences. Review them in Obsidian. The check cannot confirm the per-device trigger, so repeat the new-note test on each device.
