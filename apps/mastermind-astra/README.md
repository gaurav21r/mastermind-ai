# Introduction

Since Electron has still not been integrated with Astra, Mastermind runs as a simple `electron-forge` scaffold.

This respository `mastermind-astra` is a NextJS based app built with ASTRA.

This is a temporary solution until Electron is integrated with Astra:

## Development Mode with Front End HMR

1. From here run `astra dev web` as usual.
2. Navigate to the electron repo and run `pnpm start`.


## Packaging for Use

1. Run `astra build web` to create NextJS Static files into `out` folder.

2. Run `pnpm package` from `mastermind-electron` repo, ascript copies the contents of `out` folder to `mastermind-electron/dist-web` folder.

3. This creates a folder called `out` in the `mastermind-electron` repo, which contains the final executable.

4. You can transfer this into the `Applications` folder and run it from Spotlight.

## A note on Dharana Sutra

The _Actual_ DharanaSutra content is in the `/models/` folder as `sampleDharanaSutra.ts` and not stored in Firestore via the <Settings> Page etc.

This is because:

1. We can use AI 
2. Get syntax highlighting etc.

In future, instead of of a <textarea> in the Settings screen, we can have a rich text code editor like Monaco, Codemirror etc.
