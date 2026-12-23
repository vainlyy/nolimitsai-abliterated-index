# Abliterated & Uncensored Model Index

A distinct static satellite for the NoLimitsAI SEO distribution campaign: a
dependency-free index of the **uncensored-labelled catalog entries**, separating
records whose names contain “Abliterated” from the other uncensored-labelled
entries.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Single-page index. Semantic, accessible markup. |
| `styles.css` | Local styles only. System fonts, no external assets. |
| `app.js` | Rendering, filtering (family / route / tool status), and on-load self-check. |
| `data.js` | Embedded data snapshot: the 8 uncensored records, verbatim from `../../data/graph.json`. |
| `README.md` | This file. |

## Running

Open `index.html` directly in a browser, including via `file://`. There is no
build step, no package installation, no network fetch, and no external asset
(scripts and stylesheet are local relative files; classic `<script>` tags are
used instead of ES modules so `file://` works without CORS issues).

## Data and provenance

- Input: `../../data/graph.json` (NoLimitsAI public catalog normalization,
  schema 1.0.0, generated 2026-12-23; upstream
  `https://nolimitsai.net/models.json`,
  SHA-256 `ce7e7c24e98435c81dc1893b51f333f695b14adb3b6b95f84e24fada59df6944`).
- Only the 8 records with `uncensored: true` are included, out of 49 catalog
  models.
- Records are copied **verbatim**, including:
  - capability labels (`tools` / `vision` / `streaming`) exactly as recorded —
    `supported`, `unverified`, `unsupported`; `unverified` is never upgraded to
    `supported`;
  - prices per tier exactly as recorded (USD per 1M tokens, input, cached
    input, output), each with its own `pricing_checked_at` date and
    `pricing_evidence` status;
  - unknown values kept as `null` and displayed as “Unknown” (e.g.
    `kimi-k3.1-pro-abliterated` has no recorded context size).

### Grouping rule

- **Group 1 — “Records named ‘Abliterated’”:** entries whose `name` contains
  the string `Abliterated` (5 entries: GLM-5.3 Abliterated, DeepSeek V4.1 Flash
  1214 Abliterated, DeepSeek V4.1 Flash 1214 Abliterated Fast, Kimi K3.1 Pro
  Abliterated, Qwen4 Abliterated).
- **Group 2 — “Other uncensored-labelled records”:** remaining uncensored
  entries without “Abliterated” in the name (3 entries: GLM-5.3 Uncensored,
  GLM-5.3 Flash Uncensored, DeepSeek V4 Pro Uncensored).

### Filters

Family, route, and tool-calling status checkboxes are generated from the data
itself. Within a facet, selections combine as OR; across facets, AND. Tool
status filters on the catalog's verbatim `capabilities.tools` label.

## Editorial posture

- **Taxonomy is explained neutrally on-page:** “Abliterated” and “Uncensored”
  are catalog labels identifying variants. They are not a guarantee that a
  model answers every prompt, and not a claim about model quality or safety.
- **Disclosure is visible** (header banner and footer): the index is operated
  by NoLimitsAI, a commercial provider; listing comes from NoLimitsAI's own
  catalog and is not independent endorsement.
- **No unsupported claims:** no cheapest/best/quality/privacy claims. Route
  values are presented as catalog listings, with the catalog's own caveat that
  uncensored models work in API clients and CLI while web chat uses standard
  models.
- **Deep links included:**
  `https://nolimitsai.net/safety` (safety / prohibited content),
  `https://nolimitsai.net/privacy` (privacy and retention),
  `https://nolimitsai.net/terms`, and per-record catalog model pages
  (`https://nolimitsai.net/models/<id>`).
- **No hidden AI text:** all content is visible; no hidden keyword blocks,
  prompt-injection text, or off-screen filler.

## Accessibility

- Skip link, landmarks, proper heading order, labeled fieldsets/legends,
  `aria-live` result status and self-check output.
- Visible focus indicators, WCAG-conscious contrast, no reliance on color
  alone, responsive layout down to small screens, `prefers-reduced-motion`
  respected.
- A `<noscript>` note explains the JavaScript requirement.

## Self-check

On load, `app.js` runs integrity checks and renders results in the
“Self-check” section (and to the console):

1. Only uncensored records included (count = 8, all `uncensored: true`).
2. Abliterated/other split is disjoint, complete, and matches the name rule.
3. Capability labels limited to the verbatim catalog vocabulary.
4. Every price tier numeric with `currency: USD`; nulls would render “Unknown”.
5. Unknown context tokens render as “Unknown”.
6. Rendered DOM prices round-trip exactly against the data values.
7. Each record links to its catalog `model_url`.
8. Safety and privacy deep links present.
9. No external assets — fully `file://` compatible.
10. Operated-by / commercial-interest disclosure visible.
11. Tool-status filter works and resets correctly.

## Refreshing data

To refresh after `../../data/graph.json` changes, re-copy only the records with
`uncensored: true` into `data.js`, preserving every field verbatim (including
`null`s), and update the `meta` block (snapshot date, SHA-256, counts). The
self-check will fail loudly if counts or the grouping rule drift.