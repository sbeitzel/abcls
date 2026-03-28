# abcls

A language server for [ABC music notation](http://abcnotation.com/wiki/abc:standard:v2.1),
written in [Swift 6](https://www.swift.org), plus a [Prism.js](https://prismjs.com)
syntax highlighting grammar for web use.

> **Status:** Early development. No releases yet.

---

## What this is

ABC notation is a plain-text format for music with a rich ecosystem of
rendering tools — but almost no editor tooling. There is no existing language
server for ABC, and no [Prism.js](https://prismjs.com) syntax highlighting
grammar.

This project provides two things:

**`abcls`** — a native binary implementing the
[Language Server Protocol](https://microsoft.github.io/language-server-protocol/).
It gives editors semantic understanding of ABC while you write: diagnostics,
hover information, document navigation across multi-tune files, and more.

**`prism-abc.js`** — a [Prism.js](https://prismjs.com) language grammar for
syntax highlighting ABC notation in web pages and documentation. It is a
standalone JavaScript file with no dependency on the language server.

---

## Scope

This project targets editors on your own device. It deliberately does not
provide a WebAssembly build or browser-based semantic analysis.
Correctness-sensitive operations — transposition, key changes, part
extraction — belong in a dedicated application, not a web page. The Prism
grammar covers the web use case: reading and displaying ABC notation with
syntax highlighting.

---

## Editor support

| Editor | Mechanism | Status |
|---|---|---|
| [BBEdit](https://www.barebones.com/products/bbedit/) 14+ | LSP (manual config) + Codeless Language Module | Planned |
| [VS Code](https://code.visualstudio.com) | Extension (auto-installs server) | Planned |
| [Neovim](https://neovim.io) | `nvim-lspconfig` entry | Planned |
| [Helix](https://helix-editor.com) | TOML config | Planned |
| [Emacs](https://www.gnu.org/software/emacs/) | `eglot` / `lsp-mode` snippet | Planned |
| Web ([Prism.js](https://prismjs.com)) | `prism-abc.js` grammar | Planned |

---

## Installation

No releases yet. When they arrive:

### BBEdit

1. Download the latest `abcls` binary for macOS from [Releases](../../releases)
2. Place it somewhere on your `$PATH` (e.g. `/usr/local/bin/abcls`)
3. Download `ABCNotation.bblm` and place it in
   `~/Library/Application Support/BBEdit/Language Modules/`
4. In BBEdit → Settings → Language Servers, add `abcls` for the file
   type `ABC Notation`

### VS Code

Install the **ABC Notation** extension from the
[VS Code Marketplace](https://marketplace.visualstudio.com).
It will download and manage the server binary automatically.

### Neovim

Install `abcls` via your preferred method, then add to your
[`nvim-lspconfig`](https://github.com/neovim/nvim-lspconfig) configuration:

```lua
require('lspconfig').abcls.setup {}
```

A full configuration entry will be submitted to the `nvim-lspconfig`
community registry.

### Prism.js

```html
<script src="prism-abc.js"></script>
```

Or via [npm](https://www.npmjs.com):

```bash
npm install prism-abc
```

Then use `class="language-abc"` on your code blocks.

---

## Building from source

Requirements: [Swift](https://www.swift.org) 6.0 or later.

```bash
git clone https://github.com/YOUR_USERNAME/abcls.git
cd abcls
swift build -c release
```

The built binary will be at `.build/release/abcls`.

---

## Features

### Language server (`abcls`)

- **Diagnostics** — structural errors, missing required header fields
- **Hover** — key signature, meter, pitch information; scale degree on hover
- **Document symbols** — navigate tunes by title in multi-tune files
- **Multi-tune files** — `.abc` files containing hundreds of tunes are
  handled incrementally
- **Dialect awareness** — configurable for [abcjs](https://www.abcjs.net),
  abc2ps, EasyABC variants

Planned post-MVP:
- Semantic highlighting (by scale degree or beat position)
- Code actions (transpose, normalize durations, relative minor conversion)
- Music-theory diagnostics

### Prism grammar (`prism-abc.js`)

Highlights header fields, notes, accidentals, bar lines, decorations, grace
notes, chords, tuplets, and comments — in **[Prism.js](https://prismjs.com)
web contexts**.

#### Where it works

- Static sites using Prism.js ([Hugo](https://gohugo.io),
  [Gatsby](https://www.gatsbyjs.com), [Jekyll](https://jekyllrb.com),
  [Docusaurus](https://docusaurus.io), etc.)
- Documentation platforms that ship Prism
- Any web page that loads Prism.js and includes this grammar

#### Where it does not work

`prism-abc.js` has no effect in desktop Markdown editors
([MacDown](https://macdown.uranusjr.com), [Typora](https://typora.io),
[Obsidian](https://obsidian.md), [iA Writer](https://ia.net/writer)),
[VS Code](https://code.visualstudio.com)'s Markdown preview, or
[GitHub](https://github.com)'s web renderer. These tools use their own
highlighters, not Prism.

If you want ABC highlighting in a [Highlight.js](https://highlightjs.org)
context, see [`highlightjs-abc`](https://github.com/NriotHrreion/highlightjs-abc)
by [NriotHrreion](https://github.com/NriotHrreion), which already exists
and covers that use case.

---

## Project structure

```
abcls/
├── Sources/
│   ├── ABCParser/           # Core parser, no LSP dependency
│   ├── ABCLanguageServer/   # LSP implementation
│   └── abcls/               # Executable entry point
├── Tests/
│   ├── ABCParserTests/
│   └── ABCLanguageServerTests/
├── Editors/
│   ├── vscode/              # VS Code extension
│   ├── neovim/              # Lua configuration
│   ├── bbedit/              # Codeless Language Module
│   └── prism/               # prism-abc.js
└── Documentation/
```

`ABCParser` is a standalone Swift library with no LSP dependency. It can
be used independently — as a dependency in your own Swift tools — via the
[Swift Package Index](https://swiftpackageindex.com).

---

## Honesty and attribution

This project was designed and built with substantial assistance from
[Claude](https://claude.ai) ([Anthropic](https://www.anthropic.com)).
Design decisions, architecture, and implementation details were developed
collaboratively with an AI assistant from the very first conversation. We
state this plainly because it is true.

The project also draws on prior art from the ABC notation community, the
LSP ecosystem, and [`highlightjs-abc`](https://github.com/NriotHrreion/highlightjs-abc).
Full attribution is in [ATTRIBUTIONS.md](ATTRIBUTIONS.md).

We do not claim to have invented anything we got from somewhere else.

---

## License

MIT. See [LICENSE](LICENSE).

Copyright © (c) 2026 Stephen Beitzel and ABCLS Contributors.

---

## Reference

- [ABC notation standard 2.1](http://abcnotation.com/wiki/abc:standard:v2.1)
  by [Chris Walshaw](http://www.walshaw.plus.com/)
- [Language Server Protocol](https://microsoft.github.io/language-server-protocol/)
  by [Microsoft](https://github.com/microsoft)
- [`highlightjs-abc`](https://github.com/NriotHrreion/highlightjs-abc)
  by [NriotHrreion](https://github.com/NriotHrreion) — Highlight.js grammar (prior art)
- [Swift Package Index](https://swiftpackageindex.com)
- [sourcekit-lsp](https://github.com/swiftlang/sourcekit-lsp) — Apple's Swift LSP
