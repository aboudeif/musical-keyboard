# Musical Keyboard — SoundFont Arranger

An open-source desktop app (also runnable as a web app). Play any text you give it — compose musical notes with an ordinary keyboard and play them. That is the idea behind Musical Keyboard: type letters, and they become notes you can hear and see as written music.

This rebuild uses SpessaSynth (`spessasynth_lib`) and the supplied GeneralUser GS v2.0.3 SF2 bank. The 30 arranger keys each load a separate four-track MIDI arrangement: percussion, bass, chord accompaniment, and lead melody. MIDI patterns include different rhythmic vocabularies, syncopations, instrument programs and phrase variations.

## Screenshots

![Main keyboard](screenshots/screenshot-01-main-keyboard.jpg)

![Text to score](screenshots/screenshot-02-text-to-score.jpg)

## What it does

- Type any text and hear it played as music, with a written score preview.
- Compose with the ordinary computer keyboard: each key is a note, with sharps on the black keys.
- 30 accompaniment style keys, each a four-track arrangement (percussion, bass, chords, lead).
- Lead instruments include Acoustic Grand Piano, Nylon Guitar, Steel Guitar, Strings, Flute, Sitar, Bag Pipe, Fiddle and Shanai.
- Controls for volume, octave, tempo, and stopping all notes or the accompaniment.
- Text writer: letters play notes, a space makes a rest, `-` lengthens a note, `.` adds extension, and `|` splits bars.
- Arabic RTL interface.

## Desktop download

Download the single installer for your system from the
[latest release](https://github.com/aboudeif/musical-keyboard/releases/latest):
Windows `.exe` (or `.msi`), macOS `.dmg`, Linux `.deb`/`.rpm`/`.AppImage`,
with a `SHA256SUMS` file. Installers are unsigned, so Windows SmartScreen
and macOS Gatekeeper warn on first launch. Everything runs locally; the
~32 MB SoundFont bank is bundled inside the app.

## First-time setup (from source)

Requires Node.js 20+ and internet for the one-time dependency installation.

Open the local URL printed by Vite. Click the enable-sound button once; the local SF2 bank is about 32 MB.

## Offline build

Build the app for offline use. The `dist/` folder includes the app, SF2, MIDI files and AudioWorklet. It can be served locally without internet. Do not open `index.html` directly with `file://`; use the Vite server or another local HTTP server.

## License

- Code in this repository: MIT License — see `LICENSE`.
- `spessasynth_lib` / `spessasynth_core`: Apache-2.0.
- GeneralUser GS: see `SOUNDFONT-LICENSE.txt`. It is under its own separate license, not covered by the MIT license for the code. The license allows use in software projects, while noting some sample provenance uncertainty.

## Important

- The Shanai preset is a reed-like approximation, not an actual Egyptian mizmar recording.
- Regional styles are represented by dedicated programmed MIDI patterns and available General MIDI presets; they are not claimed to be authentic field recordings.
