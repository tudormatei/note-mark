## NoteMark — Minimal, local-first Markdown notes

A fast, distraction‑free Markdown note‑taking app built with Electron, React, and TypeScript. Notes are plain `.md` files saved locally on your machine for full ownership and portability.

[![NoteMark UI](docs/ui.png)](docs/ui.png)

### Why NoteMark?

Most note apps either lock your data into a cloud or feel heavy. NoteMark focuses on the essentials: create, edit, and manage Markdown notes as real files on disk—no sign‑in, no server, no fuss.

---

## Description

NoteMark is a desktop note‑taking application that stores each note as a Markdown file in a dedicated folder under your user Documents directory. It offers a smooth editing experience powered by a modern React Markdown editor, automatic saving to prevent data loss, and a clean, custom window chrome that blends nicely with your OS.

- Local‑first by design: your notes are simple `.md` files you can open with any editor.
- Opinionated but flexible: the app guides you to keep notes under a single folder to simplify backups and syncing (with tools like OneDrive, iCloud Drive, Dropbox, or Git).
- Productivity‑focused: auto‑save, sorted by last edited, and quick switching between notes.

---

## Features

- **Local Markdown notes**: Each note is saved as `Documents/NoteMark/<title>.md` in your home directory.
- **Create, open, delete**: Start a new note, switch between existing ones, and remove notes with confirmation.
- **Auto‑save**: Edits are automatically persisted while typing and on editor blur to avoid data loss.
- **Sorted by recency**: Notes are listed by last edit time, keeping your active work on top.
- **Modern Markdown editor**: Backed by `@mdxeditor/editor` for a pleasant editing experience.
- **Frameless window with custom title bar**: Clean UI with window controls exposed in the renderer.
- **Cross‑platform build targets**: Scripts for Windows, macOS, and Linux builds using `electron-builder`.
- **Type‑safe architecture**: End‑to‑end TypeScript across main, preload, and renderer.

---

## Tech Stack

- **Application**: Electron 34, React 18, TypeScript 5
- **Tooling**: Vite 6 (`electron-vite`), ESLint 9, Prettier 3, electron-builder 25
- **State management**: Jotai
- **Styling/UI**: Emotion (`@emotion/react`, `@emotion/styled`), `react-icons`
- **Editor**: `@mdxeditor/editor`
- **Filesystem**: `fs-extra`
- **Utilities**: `lodash` (throttle)
- **Electron tooling**: `@electron-toolkit/utils`, `@electron-toolkit/preload`

Key project files:

- `src/main` — Electron main process and file operations
- `src/preload` — Secure IPC bridge (`contextIsolation: true`)
- `src/renderer` — React UI (App layout, notes list, editor)
- `src/shared` — Shared models/constants/types across processes

---

## Installation

### Prerequisites

- Node.js 18 or newer (LTS recommended)
- npm 9+ (bundled with Node) or a compatible package manager
- macOS, Windows, or Linux

Optional platform requirements for packaging:

- Windows: It’s recommended to install “Desktop development with C++” (Visual Studio Build Tools) if you add native deps later.
- macOS: Xcode Command Line Tools for signing/notarization workflows.

### Clone and install

```bash
git clone https://github.com/tudormatei/note-mark.git
cd note-mark
npm install
```

### Run in development

```bash
npm run dev
```

This starts the Electron app with hot reload for both the main and renderer processes.

### Preview a production build locally

```bash
npm run build
npm start
```

### Package installers

```bash
# Windows (.exe)
npm run build:win

# macOS (.dmg/.pkg)
npm run build:mac

# Linux (.AppImage/.deb/etc.)
npm run build:linux
```

Artifacts are created by `electron-builder` in the `dist/` directory (the exact folder name may vary by platform).

---

## Usage

### First run

1. Launch the app via `npm run dev` or by opening the packaged app.
2. The main window shows a sidebar with your notes and the editor area.
3. Your notes live in a local folder: `Documents/NoteMark` within your home directory. The app will create it if it doesn’t exist.

### Create a new note

- Click the “New” button (plus icon) in the UI. You’ll be prompted with a save dialog that defaults to the app’s notes folder. Name your note and confirm.
- Note: Notes must be saved inside the designated folder. If you pick a different directory, the app will show an error and cancel the creation to keep your library consistent.

### Edit and auto‑save

- Type in the editor area. Changes are auto‑saved every few seconds and when the editor loses focus.
- The note list automatically sorts by the most recently edited note.

### Select and delete notes

- Click any note in the list to open it.
- Use the delete action to remove the current note. You’ll be asked to confirm before it’s permanently deleted from disk.

### Window controls

- The app uses a custom title bar. Use the provided minimize, maximize/restore, and close buttons.

---

## Configuration

Most defaults are sensible, but you can tweak a few things in code:

- `src/shared/constants.ts`
  - `appDirectoryName`: The folder under your user’s Documents directory where notes are stored. Default: `NoteMark`.
  - `autoSavingTime`: Auto‑save throttle interval in milliseconds. Default: `3000`.
  - `fileEncoding`: Encoding used when reading/writing notes. Default: `utf8`.

Build and packaging configuration:

- `electron.vite.config.ts`: Vite configuration for main, preload, and renderer.
- `electron-builder.yml`: App packaging targets, app metadata, and platform‑specific settings.

After changing constants or build configs, re‑run the dev server or rebuild the app.

---

## Contributing

Contributions are welcome! To propose a change:

1. Fork the repository and create a feature branch.
2. Enable a consistent dev environment:
   - Use VS Code with the ESLint and Prettier extensions for best results.
3. Make your changes with type‑safe, readable code.
4. Run quality checks:
   - `npm run lint`
   - `npm run typecheck`
5. Open a Pull Request describing the motivation, approach, and screenshots (if UI changes).

Coding guidelines (brief):

- Favor clear naming and early returns.
- Keep components focused; colocate logic with hooks when appropriate.
- Avoid catching errors without handling or surfacing them.

---

## Testing

This project does not include a formal automated test suite yet. If you add tests, consider:

- Unit tests for shared logic and hooks with Vitest or Jest
- Component tests with React Testing Library
- End‑to‑end smoke tests with Playwright

You can still run type and lint checks today:

```bash
npm run typecheck
npm run lint
```

---

## Deployment

For distributing a production build to users:

1. Bump version in `package.json`.
2. Build for your target platform:
   - Windows: `npm run build:win`
   - macOS: `npm run build:mac`
   - Linux: `npm run build:linux`
3. Sign the binaries if your platform requires it (macOS notarization, Windows code signing).
4. Distribute the generated installers from the `dist/` folder.

Tips:

- Build on each target OS for best results (cross‑platform builds can be limited by signing requirements).
- Keep your update channel in mind if you later add auto‑updates.

---

## FAQ / Troubleshooting

- **Where are my notes stored?**

  - By default: `~/Documents/NoteMark`. Each note is a plain Markdown file named `<title>.md`.

- **Why can’t I create a note outside the default folder?**

  - To keep your library consistent, the app requires notes to live under the configured folder. Pick a name; the file will be created there.

- **I don’t see my notes in the list.**

  - The list shows files with a `.md` extension inside the notes folder. Ensure your files end with `.md` and are located in that folder.

- **Auto‑save timing feels too slow/fast.**

  - Adjust `autoSavingTime` in `src/shared/constants.ts` and rebuild or restart the app.

- **Blank screen in development.**

  - Ensure `npm run dev` is running without errors and that the Electron window isn’t behind others. Check the terminal output for vite errors.

- **Packaging fails on my machine.**
  - Make sure you’re on Node 18+, clean `node_modules` (`rm -rf node_modules && npm install`), and check platform prerequisites for `electron-builder`.

---

## License

Unless otherwise specified, this project is licensed under the **MIT License**. You are free to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, subject to the terms of the MIT license. Consider adding a `LICENSE` file if distributing publicly.

---

## Acknowledgements / Credits

- Built on top of the excellent Electron + Vite tooling (`electron-vite`).
- UI and developer experience powered by React, Emotion, and Jotai.
- Markdown editing courtesy of `@mdxeditor/editor`.
- Thanks to the open‑source community for the libraries and tools used in this app.

If you found NoteMark helpful, consider sharing feedback or contributing improvements!
