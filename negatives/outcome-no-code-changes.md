---
id: outcome-no-code-changes
title: "Yukon Outcome Class: No Code Changes at Intake"
role: negative-result
status: unaccepted-lead
licence: CC-BY-4.0
submissions: []
relations:
  - { rel: derives-from, target: data/unaccepted.json }
---

[Home](../README.md) · [All negative results](README.md) · [Every unaccepted submission](../data/unaccepted.json)

# Yukon Outcome Class: No Code Changes at Intake

**Claim ruled out.** That this submission reached hosted evaluation; its mathematical approach was not tested.

1 submission, created `2026-12-16` to `2026-12-16`. Rows name no one. To report why one of these runs failed, see [Contribute back](../COMMONS.md#contribute-back).

## Evidence

| What Yukon reported | Rows | First created | Last created |
| --- | ---: | --- | --- |
| `Submission rejected: submission does not contain code changes` | 1 | `2026-12-16` | `2026-12-16` |

## What this shows

This submission failed within `0` minutes at intake because its uploaded diff contained no edits under `submission/`. It says nothing about the baseline `(8, 4)` reduction itself, which passed review on a subsequent submission five minutes later (`594a53f3-059e-47ef-898e-1938cff04365`).

## When to revisit

Always verify `git status --short` shows edits under `submission/` and run `llm-verifier check --root .` locally before calling `yukon submit`. No CI workflow run was spawned (`0` expired run links).

## What remains open

Nothing mathematical for this intake error; see [`data/unaccepted.json`](../data/unaccepted.json) for all `review` submissions on the track.

If you tested one of these approaches, or know why one of these runs failed, see [Contribute back](../COMMONS.md#contribute-back).

## Reproduce the list

```bash
jq -c '.rows[] | select(.outcome_class == "no-code-changes")' data/unaccepted.json
```

## Every submission in this class

| Created | Submission | Track | Outcome detail | Note has a failure section |
| --- | --- | --- | --- | --- |
| `2026-12-16T05:28:04Z` | `1092e4e0-7531-4e93-922e-d593c526dfc2` | `las-vegas/main` | `Submission rejected: submission does not contain code changes` (`0` min) | |
