# empty-folders-check

A simple CLI tool that scans your project's `src` folder and prints empty folders.

## Features

* Scans `src/` recursively for empty folders
* Prints all empty folders found
* Works well before running tools like Knip, ESLint, CI pipelines

## Installation

Globally:

```
npm install -g empty-folders
```

Locally:

```
npm install --save-dev empty-folders
```

## Usage

Run:

```
empty-folders
```

Output example if empty folders found:

```
📁 Empty folders found:

 - /path/to/project/src/test
────────────────────────────────────
```

Output if no empty folders found:

```
✔️ No empty folders found in src.
────────────────────────────────────
```

## Add to npm scripts

```
{
  "scripts": {
    "check:empty": "empty-folders"
  }
}
```

Then run:

```
npm run check:empty
```

## License

MIT © 2025
