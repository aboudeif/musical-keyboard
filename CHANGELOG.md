# Changelog

## 2.1.0 — 2026-12-30

- Real desktop app (Tauri): single installers for Windows, macOS and Linux
  built and published by GitHub Actions, with SHA256SUMS.
- Asset paths are now relative so the SoundFont, AudioWorklet and MIDI
  rhythms load inside the desktop window and under subpath hosting.
- License notices (MIT, SpessaSynth Apache-2.0, GeneralUser GS) ship inside
  the installers under `legal/`.

## 2.0.0 — 2026-12-05

- Open-source release under the MIT License for the code.
- Updated README with the text-to-music idea, screenshots, and license notes.
- Added screenshots in `screenshots/`.
- Renamed the repository from `musical-keyboard-v2` to `musical-keyboard`.
- Added `.gitignore` for `node_modules/`, `dist/`, and environment files.
- Set the package as public (`private: false`).
- GeneralUser GS SoundFont remains under its own separate license; see `SOUNDFONT-LICENSE.txt`.
