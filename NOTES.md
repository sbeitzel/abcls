# ABCLS — Working Notes

## What this project is

A language server for the ABC music notation format, written in Swift 6,
plus a [Prism.js](https://prismjs.com) syntax highlighting grammar for web use.

The project has two deliverables:

1. **`abcls`** — a compiled native binary implementing the
   [Language Server Protocol](https://microsoft.github.io/language-server-protocol/),
   for use with editors on a user's own device
2. **`prism-abc.js`** — a [Prism.js](https://prismjs.com) language grammar
   for syntax highlighting in web pages and documentation

These two deliverables share a conceptual model of the ABC language but
have no technical dependency on each other. The Prism grammar is a static
regex-based JavaScript file. The language server is a native Swift binary.

---

## Core principles

### Honesty in attribution

This project was built with substantial AI assistance
([Claude](https://claude.ai)) from inception, and draws on a broad ecosystem
of prior art. We never claim to have invented something we got from someone
else.

In practice this means:

- **[ATTRIBUTIONS.md](ATTRIBUTIONS.md)** names all significant sources: the
  ABC standard, highlightjs-abc, the LSP specification, sourcekit-lsp, and
  Claude itself
- **Source file comments** name specific sources when a pattern, regex, or
  algorithm comes from an identifiable place — with a URL, not just a vague
  "inspired by"
- **The README** carries a prominent acknowledgments section, not a footnote
- **The AI involvement is stated plainly**: design, architecture, and code
  were developed collaboratively with Claude. This is not hidden or minimized.

See [ATTRIBUTIONS.md](ATTRIBUTIONS.md) for the full record.

---

## Scope and philosophy

### What this project does

- Gives [BBEdit](https://www.barebones.com/products/bbedit/) and
  [VS Code](https://code.visualstudio.com) semantic understanding of ABC
  notation while editing
- Gives web pages and documentation syntax highlighting for ABC code blocks

### What this project deliberately does not do

- Web-based semantic analysis (diagnostics, transposition, etc.)
- A WASM build of the parser for browser use

**Rationale:** Correctness-sensitive operations — transposition, key
changes, part extraction — belong on a user's own device with a dedicated
tool. A person doing serious work with ABC notation will have an
application for it. The web case is about *reading* ABC (highlighted in
documentation, tutorials, tune books) not *authoring* it with full
tooling. The Prism grammar serves that reading use case completely.

This keeps the project focused and avoids the maintenance burden of a
second parser implementation in JavaScript or a complex WASM build pipeline.

---

## Scope of prism-abc.js: web contexts only

`prism-abc.js` is a [Prism.js](https://prismjs.com) grammar. This means it
only does anything useful in contexts where Prism.js is actually running.
This is a deliberate and important scoping distinction.

### Where prism-abc.js works

- Static sites that use Prism.js for code highlighting
  ([Hugo](https://gohugo.io), [Gatsby](https://www.gatsbyjs.com),
  [Jekyll](https://jekyllrb.com) with Prism configured,
  [Docusaurus](https://docusaurus.io), and many others)
- Documentation platforms that ship Prism.js
- Any web page that loads Prism and includes `prism-abc.js`

### Where prism-abc.js does NOT work

- **[GitHub](https://github.com)** — GitHub's web interface uses
  [Linguist](https://github.com/github-linguist/linguist), not Prism. ABC
  fenced code blocks in a GitHub README will not be highlighted, regardless
  of whether `prism-abc.js` exists. This is a GitHub limitation, not a flaw
  in the grammar.
- **Desktop Markdown editors** ([MacDown](https://macdown.uranusjr.com),
  [Typora](https://typora.io), [Obsidian](https://obsidian.md),
  [iA Writer](https://ia.net/writer), etc.) — these use their own built-in
  highlighters, most commonly [Highlight.js](https://highlightjs.org) or
  [CodeMirror](https://codemirror.net), not Prism. `prism-abc.js` has no
  effect in these environments.
- **VS Code Markdown preview** — uses its own highlighter, not Prism.

### The Highlight.js alternative

For desktop Markdown editors and other Highlight.js contexts, the relevant
prior art is [`highlightjs-abc`](https://github.com/NriotHrreion/highlightjs-abc)
by [NriotHrreion](https://github.com/NriotHrreion), which already exists.

This project does not plan to produce a Highlight.js grammar — that work
has been done. If a user wants ABC highlighting in MacDown or Obsidian,
they should look at [`highlightjs-abc`](https://github.com/NriotHrreion/highlightjs-abc)
and the plugin/extension mechanisms of their specific editor.

### Documentation implication

The README and any future documentation should be clear that `prism-abc.js`
is for web use (Prism.js contexts). It should not be presented as a
universal syntax highlighting solution for ABC. Users asking "will this
work in my Markdown editor?" need a direct answer: probably not, and here
is what to look at instead.

---

## License: MIT

This project is distributed under the MIT License. See [LICENSE](LICENSE)
in the project root.

### Rationale

This project was designed and built with substantial AI assistance
([Claude](https://claude.ai)) from inception. This involvement makes a
clean-room implementation claim implausible and undesirable. The
architecture, design decisions, and code are all informed by broad knowledge
of prior art in the language server and syntax highlighting ecosystems.

This does not create a legal copyleft obligation — none of the prior art
drawn upon is GPL-licensed in a way that would require license inheritance.
But it does make a permissive license the honest and appropriate choice.

MIT was chosen over Apache 2.0 or a dual license for these reasons:

- **Ecosystem fit**: [Prism.js](https://prismjs.com) is MIT.
  [`highlightjs-abc`](https://github.com/NriotHrreion/highlightjs-abc)
  (the closest prior art for ABC tokenization) is MIT. VS Code extension
  infrastructure is MIT-compatible. Zero friction for integrators.
- **Project goals**: This project exists to be used broadly, by musicians,
  educators, and developers. Copyleft would complicate embedding
  `prism-abc.js` in commercial documentation tools or proprietary editor
  extensions — exactly the integrations we want to encourage.
- **Honesty**: MIT makes no claims about implementation purity. It simply
  offers the software for use with attribution.
- **Simplicity**: Apache 2.0's patent grant clause matters more for large
  corporate contributors than for a project of this scope. The dual
  MIT/Apache convention is a Rust ecosystem artifact without relevance here.

### Prior art licenses consulted

| Project | License |
|---|---|
| [sourcekit-lsp](https://github.com/swiftlang/sourcekit-lsp) | Apache 2.0 |
| [rust-analyzer](https://github.com/rust-lang/rust-analyzer) | MIT + Apache 2.0 (dual) |
| [Prism.js](https://prismjs.com) | MIT |
| [Highlight.js](https://highlightjs.org) | BSD |
| [highlightjs-abc](https://github.com/NriotHrreion/highlightjs-abc) | MIT |

The [ABC 2.1 standard](http://abcnotation.com/wiki/abc:standard:v2.1) is
an open specification with no license restrictions on implementation.

---

## Background and motivation

ABC notation is a plain-text music format with a rich rendering ecosystem
([abcjs](https://www.abcjs.net), abc2midi, LilyPond conversion) but almost
no editor tooling. There is no existing Prism.js grammar for ABC (though one
exists for [Highlight.js](https://highlightjs.org):
[`highlightjs-abc`](https://github.com/NriotHrreion/highlightjs-abc) by
[NriotHrreion](https://github.com/NriotHrreion)). There is no existing
language server.

The goal is to fill that gap: a proper LSP server that gives editors
semantic understanding of ABC while writing it, and a Prism grammar that
serves the web highlighting use case.

---

## Language choice: Swift 6

[Swift 6](https://www.swift.org) compiles natively for macOS, Linux,
Windows, iOS, and (via recent toolchain work) Android. This cross-platform
reach, combined with Swift's strong type system and modern concurrency
model, makes it a good fit for a language server that needs to run wherever
editors run.

Practical notes:
- Static linking on Linux is supported but should be verified per platform
- Swift runtime is always present on macOS; on other platforms a static
  binary is preferred for distribution
- Windows Swift support has improved significantly but the distribution
  story is less mature than [Rust](https://www.rust-lang.org) or
  [Go](https://go.dev) — worth monitoring

---

## Architecture

### Source structure

```
ABCLS/
├── Package.swift
├── LICENSE
├── ATTRIBUTIONS.md
├── Sources/
│   ├── ABCParser/           # Core parser — no LSP dependency
│   ├── ABCLanguageServer/   # LSP implementation, depends on ABCParser
│   └── abcls/               # Executable entry point
├── Tests/
│   ├── ABCParserTests/
│   └── ABCLanguageServerTests/
├── Editors/
│   ├── vscode/              # TypeScript extension
│   ├── neovim/              # Lua config / plugin
│   ├── bbedit/              # CLM file + docs
│   └── prism/               # prism-abc.js
├── Documentation/
└── NOTES.md
```

Key architectural decisions: `ABCParser` is a standalone library with no
LSP dependency; it is backed by a
[Tree-sitter](https://tree-sitter.github.io/tree-sitter/) grammar. It can be used independently by other tools (linters,
formatters, renderers) and published separately to the
[Swift Package Index](https://swiftpackageindex.com).

### ABCParser responsibilities
- Incremental, error-tolerant parsing of ABC files, backed by a
  [Tree-sitter](https://tree-sitter.github.io/tree-sitter/) grammar
- Multi-tune file support (`.abc` files commonly contain hundreds of tunes)
- Key-signature state propagation through the note stream (`K:` field
  retroactively determines accidentals in the body)
- Dialect configuration (abcjs, abc2ps, EasyABC each accept different
  supersets of the 2011 standard)

The Tree-sitter grammar for ABC does not yet exist and must be written as
part of this project. It lives alongside `ABCParser` in the source tree.
As a side benefit, the grammar also serves
[Neovim](https://neovim.io)'s native tree-sitter highlighting once
published to the [nvim-treesitter](https://github.com/nvim-treesitter/nvim-treesitter)
grammar registry.

### ABCLanguageServer responsibilities
- LSP protocol implementation (stdin/stdout, JSON-RPC)
- Diagnostics (structural errors, music-theory warnings)
- Hover (key/meter/pitch information; scale degree on hover)
- Document symbols (tune title listing for multi-tune navigation)
- Code actions (transpose, normalize durations, convert to relative minor)
- Semantic highlighting (by scale degree or beat position)

### prism-abc.js
- Static [Prism.js](https://prismjs.com) language grammar
- Regex-based tokenization of ABC header fields, notes, bar lines,
  decorations, grace notes, chords, tuplets, and comments
- Lives in `Editors/prism/` in the source tree
- Distributed as a standalone JS file (no build step required)
- Published to [npm](https://www.npmjs.com) as an optional convenience
- **Works in Prism.js web contexts only** — see "Scope of prism-abc.js"
  section above

---

## Editor integrations

### VS Code
- Language: TypeScript
- Package: uses [`vscode-languageclient`](https://www.npmjs.com/package/vscode-languageclient) npm package
- Distribution: [VS Code Marketplace](https://marketplace.visualstudio.com)
- The extension downloads the correct server binary from GitHub Releases
  on activation

### Neovim
- Language: Lua
- Mechanism: [`nvim-lspconfig`](https://github.com/neovim/nvim-lspconfig) entry (small Lua table)
- Distribution: PR to nvim-lspconfig community registry; optionally
  [`mason.nvim`](https://github.com/williamboman/mason.nvim) support

### BBEdit
- [BBEdit](https://www.barebones.com/products/bbedit/) speaks LSP natively
  since version 14 (2021), but integration is more manual than VS Code —
  users point BBEdit's LSP preferences pane at the server binary
- A Codeless Language Module (CLM, XML) handles syntax coloring, code
  folding, and the function/navigation popup (tune titles from `T:` fields)
- The CLM is the primary BBEdit artifact; LSP is an optional layer on top
- CLM distribution: single file dropped into
  `~/Library/Application Support/BBEdit/Language Modules/`

### Helix
- No glue code needed; configured via TOML

### Emacs
- Short [`eglot`](https://github.com/joaotavora/eglot) or
  [`lsp-mode`](https://emacs-lsp.github.io/lsp-mode/) configuration snippet

### Prism.js (web)
- A single `prism-abc.js` file
- Works with any [Prism.js](https://prismjs.com) installation — no language
  server involved
- Covers the web syntax highlighting use case entirely
- Does NOT work in desktop Markdown editors or GitHub's web renderer

---

## Distribution

### Channels

| Artifact | Channel |
|---|---|
| `abcls` server binaries | [GitHub Releases](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases) |
| `ABCParser` library | [Swift Package Index](https://swiftpackageindex.com) |
| VS Code extension | [VS Code Marketplace](https://marketplace.visualstudio.com) |
| `prism-abc.js` | [npm](https://www.npmjs.com) + GitHub Releases |
| Documentation | [GitHub Pages](https://pages.github.com) (custom domain TBD) |

No Maven Central equivalent needed. SPI, npm, and GitHub Releases cover
all distribution needs without separate registry credentials.

### Build matrix (GitHub Actions)
- macOS/arm64
- macOS/x86_64
- Linux/x86_64
- Linux/arm64
- Windows/x86_64

### Release automation
One `git tag && git push --tags` triggers:
1. Cross-compilation across the build matrix
2. Binary attachment to GitHub Release
3. VS Code extension publish to Marketplace
4. `prism-abc.js` publish to npm
5. Documentation deploy to GitHub Pages

[Swift Package Index](https://swiftpackageindex.com) picks up the new tag
automatically by watching the GitHub repo.

---

## Features (priority order)

### MVP
1. ~~`prism-abc.js` — Prism grammar for syntax highlighting~~ ✓ done (`Editors/prism/`)
2. Incremental, error-tolerant ABC parser (Swift)
3. Diagnostics for structural errors
4. Hover with key/meter/pitch information
5. Document symbols for multi-tune navigation
6. BBEdit CLM

### Post-MVP
- Semantic highlighting (scale degree, beat position)
- Code actions (transpose, normalize, relative minor conversion)
- Music-theory diagnostics (parallel fifths, instrument range warnings)
- [Neovim](https://neovim.io) / [Helix](https://helix-editor.com) /
  [Emacs](https://www.gnu.org/software/emacs/) configurations

---

## Open questions

- Which LSP Swift library to use? Options include:
  - Community implementations (to be evaluated)
  - Rolling a minimal JSON-RPC layer by hand (LSP over stdio is not
    complex and avoids a heavy dependency)
- Dialect support strategy — configuration file per project, or inferred
  from the renderer the user specifies?
- Custom domain for documentation site (TBD)

---

## Implementation notes

### prism-abc.js — Prism reserved key collision

In [Prism.js](https://prismjs.com), the key `rest` is reserved in every
grammar object. When Prism encounters `grammar.rest`, it copies all
properties of that object directly onto the grammar and deletes the key —
a mechanism for composing grammars. Any language grammar that names a token
`rest` will silently break at tokenisation time.

The ABC rest-note token (`z`, `Z`, `x`) is therefore named `'abc-rest'` in
`prism-abc.js`. This is a non-obvious constraint; keep it in mind if the
grammar is refactored or ported.

---

## Reference

- [ABC notation standard 2.1](http://abcnotation.com/wiki/abc:standard:v2.1)
- [`highlightjs-abc`](https://github.com/NriotHrreion/highlightjs-abc) by
  [NriotHrreion](https://github.com/NriotHrreion) — prior art for ABC tokenization
- [Language Server Protocol specification](https://microsoft.github.io/language-server-protocol/)
- [Swift Package Index](https://swiftpackageindex.com)
- [sourcekit-lsp](https://github.com/swiftlang/sourcekit-lsp) — Apple's
  Swift LSP, useful reference implementation
