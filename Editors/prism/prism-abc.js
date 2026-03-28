/**
 * prism-abc.js — Prism.js grammar for ABC music notation
 *
 * Part of the abcls project — https://github.com/sbeitzel/abcls
 * Author: Stephen Beitzel — https://mechadarwin.com
 * Developed with Claude (Anthropic) — https://claude.ai
 * License: MIT — see LICENSE in the project root
 *
 * ABC notation standard:
 *   http://abcnotation.com/wiki/abc:standard:v2.1
 *   Chris Walshaw — http://www.walshaw.plus.com/
 *
 * Prior art consulted for ABC tokenization:
 *   highlightjs-abc by NriotHrreion — https://github.com/NriotHrreion/highlightjs-abc
 *
 * Token type → CSS class mapping (Prism aliases):
 *   version pragma   → .token.important        (bold)
 *   %% directives    → .token.keyword
 *   % comments       → .token.comment
 *   header fields    → .token.property         (whole line, including label)
 *   inline fields    → .token.property
 *   chord symbols    → .token.string
 *   grace groups     → .token.regex
 *   decorations      → .token.builtin
 *   bar lines        → .token.punctuation
 *   volta brackets   → .token.number
 *   accidentals      → .token.operator
 *   notes            → (unstyled — pitch letter + octave + duration)
 *   rests            → .token.keyword
 *   tuplets          → .token.number
 *   broken rhythms   → .token.operator
 *   ties             → .token.operator
 *   slurs            → .token.punctuation
 *
 * Design note: this grammar uses only flat (non-nested) patterns — no
 * 'inside' sub-grammars — for maximum compatibility across Prism builds.
 * Token ordering is therefore critical: more specific / longer patterns
 * must appear before shorter ones that could match a prefix of the same
 * text.
 */

(function (Prism) {

  Prism.languages.abc = {

    // ── %abc-2.1 / %abc-2.2 version pragma ─────────────────────────────────
    // Must come before the generic comment rule.
    'version': {
      pattern: /^%abc[-\d.]+/m,
      alias: 'important'
    },

    // ── %% formatter directives ─────────────────────────────────────────────
    // Lines beginning with %% are processed by the ABC formatter (abcm2ps,
    // abcjs, EasyABC, etc.) rather than being comments.
    // Must come before the generic comment rule.
    'directive': {
      pattern: /^%%[^\r\n]*/m,
      alias: 'keyword'
    },

    // ── % comments ──────────────────────────────────────────────────────────
    // Lines beginning with a single % (not %% and not %abc-) are comments.
    'comment': {
      pattern: /^%(?!%|abc-).*$/m
    },

    // ── Inline fields [X:value] ─────────────────────────────────────────────
    // A letter + colon pair enclosed in square brackets, embedded in the
    // tune body to change state mid-measure: [M:6/4], [K:Ador], [Q:1/4=120].
    // Matched before bar-line and volta rules to claim the leading '['.
    'inline-field': {
      pattern: /\[[A-Za-z]:[^\]\r\n]*\]/,
      alias: 'property'
    },

    // ── Header fields ────────────────────────────────────────────────────────
    // A letter + colon at the start of a line introduces a header field.
    // Consuming the whole line prevents body tokens (notes, accidentals,
    // etc.) from matching within header values.
    //
    //   X: tune index      T: title        C: composer
    //   K: key signature   M: metre        L: default note length
    //   Q: tempo           R: rhythm       Z: transcriber
    //   I: include / directive             (and others)
    'header-field': {
      pattern: /^[A-Za-z]:[^\r\n]*/m,
      alias: 'property'
    },

    // ── Chord symbols and annotations ───────────────────────────────────────
    // A double-quoted string in the tune body is a guitar/ukulele chord
    // symbol ("Am", "G7") or a text annotation ("+some text above").
    // Marked greedy so the string interior is not re-tokenized.
    'chord-symbol': {
      pattern: /"[^"\r\n]*"/,
      alias: 'string',
      greedy: true
    },

    // ── Grace note groups ────────────────────────────────────────────────────
    // {notes} is a grace-note group; {/notes} is an acciaccatura.
    // Examples: {g}, {Gdc}, {/abc}.
    'grace': {
      pattern: /\{[^}\r\n]*\}/,
      alias: 'regex'
    },

    // ── Named decorations ────────────────────────────────────────────────────
    // Exclamation-mark-delimited decoration names: !trill!, !fermata!, !p!
    'decoration-named': {
      pattern: /![^!\s\r\n]+!/,
      alias: 'builtin'
    },

    // ── Bar lines ────────────────────────────────────────────────────────────
    // Alternatives are ordered longest-first to prevent partial matches.
    //
    //   [|:   thick-thin start-repeat
    //   :|]   thin-thick end-repeat
    //   :||:  double repeat (end + start)
    //   ::    double repeat (shorthand)
    //   ||    double bar line
    //   |:    start repeat
    //   :|    end repeat
    //   [|    thick-thin (section start)
    //   |]    thin-thick (section end)
    //   |     plain bar line
    'bar': {
      pattern: /\[?\|+:?\]?|:\|+\]?|::/,
      alias: 'punctuation'
    },

    // ── Volta brackets (repeat endings) ─────────────────────────────────────
    // [1, [2, [3 … mark first/second/nth endings.
    'volta': {
      pattern: /\[\d+/,
      alias: 'number'
    },

    // ── Accidentals ──────────────────────────────────────────────────────────
    // Must come before the note rule so the leading ^ / _ / = is consumed
    // as its own token rather than swallowed into the note match.
    //   ^^   double sharp
    //   ^    sharp
    //   __   double flat
    //   _    flat
    //   =    natural
    'accidental': {
      pattern: /\^{1,2}|_{1,2}|=/,
      alias: 'operator'
    },

    // ── Notes ────────────────────────────────────────────────────────────────
    // Pitch letter (A–G lower octave, a–g upper octave), followed by
    // optional octave modifiers (' up, , down) and optional duration
    // (integer, fraction, or repeated slashes: 2  /2  3/2  //).
    // Accidentals are already consumed by the rule above.
    'note': {
      pattern: /[A-Ga-g][',]*(?:\d+(?:\/\d*)*|(?:\/\d*)+)?/
    },

    // ── Rests ────────────────────────────────────────────────────────────────
    //   z   normal rest
    //   Z   whole-bar rest
    //   x   spacer / invisible rest (multi-voice scores)
    //
    // NOTE: this key is intentionally NOT named 'rest' — that is a reserved
    // Prism grammar key that triggers a special token-merging mechanism.
    'abc-rest': {
      pattern: /[zZx](?:\d+(?:\/\d*)*|(?:\/\d*)+)?/,
      alias: 'keyword'
    },

    // ── Tuplet markers ───────────────────────────────────────────────────────
    // (p[:q[:r]] — p notes played in the time of q notes (r to replace).
    // Examples: (3  (3:2  (3:2:2
    'tuplet': {
      pattern: /\(\d+(?::\d*){0,2}/,
      alias: 'number'
    },

    // ── Single-character decorations ─────────────────────────────────────────
    // Short-hand decorations in the note stream:
    //   .  staccato    ~  Irish roll    H  fermata
    //   L  accent      M  lower mordent  O  coda
    //   P  upper mordent  S  segno     T  trill
    //   u  up-bow      v  down-bow
    //
    // None of these are valid pitch letters (A–G, a–g), so there is no
    // ambiguity with the note rule.
    'decoration-char': {
      pattern: /[.~HLMOPSTuv]/,
      alias: 'builtin'
    },

    // ── Broken-rhythm operators ──────────────────────────────────────────────
    // > lengthens the preceding note and shortens the following one.
    // < does the opposite. Multiples (>>>, <<<) compound the effect.
    'broken-rhythm': {
      pattern: /[><]+/,
      alias: 'operator'
    },

    // ── Tie ─────────────────────────────────────────────────────────────────
    // A hyphen '-' connects two notes of the same pitch (not a slur).
    'tie': {
      pattern: /-/,
      alias: 'operator'
    },

    // ── Slur parentheses ─────────────────────────────────────────────────────
    // '(' opens a slur; ')' closes it.  Tuplet markers (p…) are consumed
    // earlier, so a bare '(' here is unambiguously a slur.
    'slur': {
      pattern: /[()]/,
      alias: 'punctuation'
    }

  };

  // Register a common alias so fences tagged 'abcnotation' also activate
  // this grammar.
  Prism.languages.abcnotation = Prism.languages.abc;

}(Prism));
