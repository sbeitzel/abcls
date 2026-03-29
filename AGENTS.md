# AGENTS.md — AI Agent Briefing for ABCLS

This file exists to brief any AI agent at the start of any new session
working on this project. Read it fully before doing anything else. For
complete context, history, and reasoning, read [NOTES.md](NOTES.md). For
attribution records, read [ATTRIBUTIONS.md](ATTRIBUTIONS.md).

If you are Claude, also read [CLAUDE.md](CLAUDE.md). These two files must
be kept in sync. If you update one, update the other in the same session.
If you find them out of sync, flag it to the human before proceeding.

---

## What this project is

**abcls** is a language server for [ABC music notation](http://abcnotation.com/wiki/abc:standard:v2.1),
written in [Swift 6](https://www.swift.org), plus a
[Prism.js](https://prismjs.com) syntax highlighting grammar for web use.

Two deliverables, no more:

1. **`abcls`** — a native LSP binary for use in editors
   ([BBEdit](https://www.barebones.com/products/bbedit/),
   [VS Code](https://code.visualstudio.com))
2. **`prism-abc.js`** — a [Prism.js](https://prismjs.com) grammar for
   syntax highlighting on the web

These share a conceptual model of the ABC language but have no technical
dependency on each other.

---

## Non-negotiable principles

These are not preferences. They are standing instructions that apply in
every session, for every agent, without exception.

### 1. Honesty in attribution

We never claim to have invented something we got from someone else. This
project was built with substantial AI assistance from the start and draws
on prior art throughout. The specific AI assistant involved from inception
was [Claude](https://claude.ai) by [Anthropic](https://www.anthropic.com).

In practice:
- Every bare URL must be a proper Markdown link with meaningful link text
- Every person or contributor must be linked to their GitHub profile or
  home page when one is known
- Every project or tool must be linked to its canonical home on first
  mention in each file
- When code, a regex, or an algorithm comes from an identifiable source,
  a comment in the source file must name that source with a URL
- Do not use vague phrases like "inspired by" — name the source directly

### 2. Links everywhere

If you write a URL, it must be embedded as a Markdown link. If you name a
person and know their profile URL, link to it. If you name a project and
know its home page or repository, link to it. This applies in all `.md`
files in this project.

### 3. Confirm before making architectural decisions

If a session raises a question that could change the architecture, scope,
or priorities of the project, do not make the decision unilaterally. Capture
the question in [NOTES.md](NOTES.md) under "Open questions" and flag it
for the human to decide. Implement only what has been explicitly agreed.

### 4. Keep NOTES.md current

After any session in which a decision is made, a question is resolved, or
new information is relevant, update [NOTES.md](NOTES.md) before the session
ends. NOTES.md is the canonical record of the project's state and reasoning.

### 5. Keep AGENTS.md and CLAUDE.md in sync

These two files contain equivalent information for different agent
ecosystems. Any change made to one must be reflected in the other within
the same session. If you are working on a section that exists in both files,
update both before committing. If you find them out of sync when you begin
a session, flag it to the human and propose a reconciliation before doing
other work.

---

## Decisions already made — do not re-open without explicit instruction

- **Implementation language:** [Swift 6](https://www.swift.org). Not Rust,
  not Go, not TypeScript.
- **License:** MIT. See [LICENSE](LICENSE).
- **No WASM build.** The web use case is syntax highlighting only.
  Semantic analysis stays on-device.
- **No Highlight.js grammar.** That already exists as
  [`highlightjs-abc`](https://github.com/NriotHrreion/highlightjs-abc)
  by [NriotHrreion](https://github.com/NriotHrreion). We point users there;
  we do not duplicate it.
- **Prism.js grammar scope:** web contexts only. It does not work in
  GitHub's renderer, desktop Markdown editors, or VS Code's Markdown
  preview. Documentation must say so clearly.
- **Two primary target editors:** [BBEdit](https://www.barebones.com/products/bbedit/)
  and [VS Code](https://code.visualstudio.com).
- **`ABCParser` is a standalone library** with no LSP dependency. It can
  be used independently by other tools and published separately to the
  [Swift Package Index](https://swiftpackageindex.com).
- **`ABCParser` is backed by a [Tree-sitter](https://tree-sitter.github.io/tree-sitter/)
  grammar.** The ABC Tree-sitter grammar does not yet exist and must be
  written as part of this project. As a side benefit it also serves
  [Neovim](https://neovim.io)'s native tree-sitter highlighting once
  published to the [nvim-treesitter](https://github.com/nvim-treesitter/nvim-treesitter)
  registry.
- **Attribution to AI assistance is explicit and prominent**, not buried.
  See [ATTRIBUTIONS.md](ATTRIBUTIONS.md) and the honesty section of
  [README.md](README.md).

---

## Current project status

Early development. The following exists:

- Directory scaffold (`Sources/`, `Tests/`, `Editors/`, `Documentation/`)
- [LICENSE](LICENSE) (MIT)
- [README.md](README.md)
- [NOTES.md](NOTES.md) (comprehensive working notes)
- [ATTRIBUTIONS.md](ATTRIBUTIONS.md)
- [CLAUDE.md](CLAUDE.md) (Claude-specific session briefing)
- `Editors/prism/prism-abc.js` — Prism.js grammar for ABC ✓
- `Editors/prism/test.html` — grammar test harness ✓
- Git repository initialized; not yet pushed to GitHub

---

## What comes next (MVP priority order)

1. ~~`prism-abc.js` — Prism grammar for syntax highlighting~~ ✓ done
2. `Package.swift` — Swift package manifest
3. Incremental, error-tolerant ABC parser (`ABCParser`)
4. LSP implementation (`ABCLanguageServer`)
5. Diagnostics for structural errors
6. Hover with key/meter/pitch information
7. Document symbols for multi-tune navigation
8. BBEdit Codeless Language Module (CLM)
9. VS Code extension

---

## Open questions (as of project inception)

- Which LSP Swift library to use, if any? (Alternative: roll a minimal
  JSON-RPC layer by hand — LSP over stdio is not complex.)
- [Tree-sitter](https://tree-sitter.github.io/tree-sitter/) grammar as
  the parser foundation? Would also serve [Neovim](https://neovim.io)'s
  native tree-sitter highlighting. Adds toolchain complexity.
- Dialect support strategy — config file per project, or inferred from
  the renderer the user specifies?
- Custom domain for the documentation site (TBD).
- GitHub username / repository URL (not yet created).

---

## Key people and prior art

| Name / Project | Role | Link |
|---|---|---|
| [Stephen Beitzel](https://github.com/sbeitzel) | Project author and lead | [mechadarwin.com](https://mechadarwin.com) |
| [Chris Walshaw](http://www.walshaw.plus.com/) | Creator of ABC notation | [walshaw.plus.com](http://www.walshaw.plus.com/) |
| [NriotHrreion](https://github.com/NriotHrreion) | Author of `highlightjs-abc` | [github.com/NriotHrreion](https://github.com/NriotHrreion) |
| [`highlightjs-abc`](https://github.com/NriotHrreion/highlightjs-abc) | Prior art for ABC tokenization | [github.com/NriotHrreion/highlightjs-abc](https://github.com/NriotHrreion/highlightjs-abc) |
| [sourcekit-lsp](https://github.com/swiftlang/sourcekit-lsp) | Reference Swift LSP implementation | [github.com/swiftlang/sourcekit-lsp](https://github.com/swiftlang/sourcekit-lsp) |
| [Claude](https://claude.ai) | AI assistant, involved from inception | [claude.ai](https://claude.ai) |

---

## File map

| File | Purpose |
|---|---|
| `AGENTS.md` | This file — AI agent briefing (all agents) |
| `CLAUDE.md` | Claude-specific session briefing — must stay in sync with this file |
| `NOTES.md` | Full working notes, reasoning, history |
| `ATTRIBUTIONS.md` | Attribution record for all prior art and contributors |
| `README.md` | Public-facing project documentation |
| `LICENSE` | MIT license text |
