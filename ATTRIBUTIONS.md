# Attributions and Acknowledgments

This project is committed to honest attribution. If something came from
somewhere else — an idea, a pattern, a design decision, a code structure —
that source is named here and in the relevant source files.

---

## Project author

**[Stephen Beitzel](https://github.com/sbeitzel)** ([mechadarwin.com](https://mechadarwin.com))
is the author and project lead of abcls. The project's scope, principles,
architecture, and direction are his. He defined what this project is and —
equally importantly — what it is not. He established the honesty policy that
governs how all contributions, including AI-assisted ones, are attributed.
Steering a project is authorship.

---

## The ABC notation standard

The ABC music notation standard was created by [Chris Walshaw](http://www.walshaw.plus.com/)
in the early 1990s and has been developed and maintained by the ABC community
ever since. The current standard is ABC 2.1, released December 2011.

This project implements that standard. We did not invent ABC notation.

- [Standard document](http://abcnotation.com/wiki/abc:standard:v2.1)
- [Chris Walshaw's ABC pages](http://www.walshaw.plus.com/abc/)

---

## highlightjs-abc

The tokenization approach in `prism-abc.js` draws on prior art from
[highlightjs-abc](https://github.com/NriotHrreion/highlightjs-abc), a
[Highlight.js](https://highlightjs.org) grammar for ABC notation written by
[NriotHrreion](https://github.com/NriotHrreion). It is the only existing
syntax highlighting grammar for ABC in a major JavaScript highlighting
library and was consulted when designing our token categories and regex
patterns.

- [Repository](https://github.com/NriotHrreion/highlightjs-abc)
- [npm package](https://www.npmjs.com/package/highlightjs-abc)
- License: MIT

---

## Language Server Protocol

The [LSP specification](https://microsoft.github.io/language-server-protocol/)
is developed and maintained by [Microsoft](https://github.com/microsoft).
This project implements that protocol. We did not invent LSP.

---

## sourcekit-lsp

[Apple](https://github.com/apple)'s
[sourcekit-lsp](https://github.com/swiftlang/sourcekit-lsp) is an
open-source Swift language server and a reference point for how a
Swift-based LSP server can be structured, distributed, and tested.

- [Repository](https://github.com/swiftlang/sourcekit-lsp)
- License: Apache 2.0

---

## rust-analyzer

[rust-analyzer](https://github.com/rust-lang/rust-analyzer) is a reference
point for binary distribution strategy and cross-platform release automation
via [GitHub Releases](https://github.com/rust-lang/rust-analyzer/releases).

- [Repository](https://github.com/rust-lang/rust-analyzer)
- [Website](https://rust-analyzer.github.io)
- License: MIT + Apache 2.0

---

## Claude (Anthropic)

This project was designed and built with substantial assistance from
[Claude](https://claude.ai), an AI assistant made by
[Anthropic](https://www.anthropic.com). Claude was involved from the very
first design conversation. The project architecture, source structure,
feature prioritization, licensing rationale, and implementation approach
were all developed collaboratively with Claude.

We state this plainly because it is true. A clean-room implementation claim
would be dishonest. The code and design in this project reflect knowledge
of the broader ecosystem — knowledge that Claude brought to the conversation
— and that lineage should be acknowledged, not obscured.

This does not diminish the work. It describes it accurately.

---

## A note on ongoing attribution

As this project develops, specific attributions for code patterns,
algorithms, and design decisions will appear as comments in the relevant
source files. If a regex came from a Stack Overflow answer, that URL goes
in the comment. If a parsing approach came from a paper or another project,
that source is named. If Claude suggested a specific implementation, that
is noted.

This file will be updated as the project grows.
