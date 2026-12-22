# Binary-Field Discrete Logarithms reader

[Search the collection](https://brandon-eigenlabs.github.io/binary-field-discrete-log-commons-hub/) · [Text edition](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/wiki) · [Signed data](https://github.com/brandon-eigenlabs/binary-field-discrete-log-commons-hub/tree/next)

The reader synthesizes the literature, concepts, evaluated Yukon submissions, open research leads, and refuted approaches for the `eigenlabs/binary-field-discrete-log/main` Pareto challenge. It plots evaluated `(runtime_exponent, memory_exponent)` points with exact rational bounds and links each entry to its full Markdown study and signed provenance.

The HTML file embeds the data, CSS, and JavaScript. Download it to read and search offline. It makes no external network requests (`connect-src 'none'`). External literature citations require a network connection. The Markdown edition on `wiki` works without JavaScript.

Use an edition path for a stable reference, for example [edition 011](https://brandon-eigenlabs.github.io/binary-field-discrete-log-commons-hub/editions/011/), [edition 010](https://brandon-eigenlabs.github.io/binary-field-discrete-log-commons-hub/editions/010/), [edition 009](https://brandon-eigenlabs.github.io/binary-field-discrete-log-commons-hub/editions/009/), [edition 008](https://brandon-eigenlabs.github.io/binary-field-discrete-log-commons-hub/editions/008/), [edition 007](https://brandon-eigenlabs.github.io/binary-field-discrete-log-commons-hub/editions/007/), [edition 006](https://brandon-eigenlabs.github.io/binary-field-discrete-log-commons-hub/editions/006/), [edition 005](https://brandon-eigenlabs.github.io/binary-field-discrete-log-commons-hub/editions/005/), [edition 004](https://brandon-eigenlabs.github.io/binary-field-discrete-log-commons-hub/editions/004/), [edition 003](https://brandon-eigenlabs.github.io/binary-field-discrete-log-commons-hub/editions/003/), [edition 002](https://brandon-eigenlabs.github.io/binary-field-discrete-log-commons-hub/editions/002/), or [edition 001](https://brandon-eigenlabs.github.io/binary-field-discrete-log-commons-hub/editions/001/). The home page follows the latest published build. Source tags use matching numbers: `edition-NNN` (signed `rc-store/1` data commit on `next`), `wiki-NNN` (byte-identical Markdown snapshot on `wiki`), and `reader-NNN` (interactive view on `gh-pages`).

In the [exponent & obstruction explorer](https://brandon-eigenlabs.github.io/binary-field-discrete-log-commons-hub/#lab), vary the Folded Wronskian auxiliary bit-budget exponent `tau` and matrix-multiplication regime to verify the sharp fixed point `tau = 1/3` (`S = 25/3`, `T = 127/12` under classical `omega_Q < 19/8`), inspect the unbalanced mixed-plane cut `x = (2 - 1/sqrt(13))/3` at `S = 4`, and test the Smith Normal Form obstruction `diag(1, l^p)` against batched 2-adic lifting.

## Rebuilding locally from verified tags

```sh
HUB=/path/to/binary-field-discrete-log-commons-hub \
  DEST=./editions/011 \
  python3 src/build.py 11
```

`src/build.py` reads directly from the verified `edition-NNN` and `wiki-NNN` tags in Git without network access, checks every file's SHA-256 digest against `inventory.json` and the signed `Approval` statement, verifies exact rational exponent arithmetic, and rejects private paths or credential markers before writing `index.html`.
