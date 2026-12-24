# 0x636a

Open content/ as an Obsidian vault. In Files and links, disable Wikilinks, choose relative links and save attachments in a subfolder named images under the current folder. Configure the Templates core plugin to use templates. Keep raw notes and drafts in a separate private vault. Every pushed file, including on branches, is public here.

## Publish

1. Create a lowercase hyphenated file like writeups/independent-labs/metasploitable3.md or research/dns.md or articles/my-note.md. Create subfolders as needed. Avoid index.md. Keep the filename stable for permanent links.
2. Insert the publication template. Fill in the title, description and date. Use lowercase hyphenated tags. Delete optional fields you do not use. The title becomes the H1. Use ## and ### for navigation. Use standard relative Markdown links including .md and ![caption](images/figure.png) for screenshots. Use fenced code with a language, including mermaid for diagrams.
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
