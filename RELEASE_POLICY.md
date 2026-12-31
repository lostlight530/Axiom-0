# Release and Archival Policy

> **Current bilingual reading note / 当前双语阅读说明（2026-11-13）**  
> **中文**：Git main、特定 release、软件归档 DOI 与逐次执行接收凭据具有不同身份；本段是文档解释补充，不替代当前实现、具体测试或历史证据  
> **English**: Git main, a specific release, archive DOI, and run receipt have different identities. This is an interpretive guide, not a replacement for current code, individual tests, or dated evidence


This repository treats `main` as the current repository state and release tags as immutable point-in-time snapshots.

## Policy

- Create a release or tag only from a reviewed and merged `main` revision.
- A release records a historical snapshot; it does not override later repository state, governance, contracts, or evidence.
- Release identifiers may be repository-specific. Do not invent a semantic version where the repository has not established one.
- Add `version`, `date-released`, DOI, SWHID, or other archival identifiers to citation metadata only after those identifiers actually exist.
- Do not rewrite historical tags or releases to reflect later corrections; publish a new release or correction record instead.
- Archive externally only after the release snapshot and its metadata have been validated.

For current repository truth, follow the repository's native implementation, evidence, governance, and recovery surfaces rather than citation or archival metadata.

## Initial archived software publication — 2026-09-16

The repository has a public Zenodo software publication dated **2026-09-16**.

- Software-family concept DOI: [10.5281/zenodo.22791103](https://doi.org/10.5281/zenodo.22791103)
- Initial archived version DOI: [10.5281/zenodo.22791104](https://doi.org/10.5281/zenodo.22791104) (`v2026.09-open-research-baseline`)
- Code repository: `https://github.com/lostlight530/Axiom-0`

The concept DOI identifies the software family; the version DOI identifies the September 16 archived release. Neither identifies every later `main` revision. Later changes belong to a specific archive only when that archive explicitly includes them.

A future archived release should preserve this record as point-in-time publication history and use its own confirmed release metadata. DOI presence, citation metadata, or archival availability does not by itself establish runtime execution, scientific validity, or reproduction.

## Verified archived version lineage (2026-10-10)

The September 16 publication described above is the **initial archival snapshot**; it is not the only release now registered under this software concept. The citation/CodeMeta DOI `10.5281/zenodo.22791103` is the **concept DOI**, not the DOI for the latest specific release.

| Archived release | Published/release date | Immutable version DOI |
| --- | --- | --- |
| `v2026.09-open-research-baseline` | 2026-09-16 | [`10.5281/zenodo.22791104`](https://doi.org/10.5281/zenodo.22791104) |
| `v2026.09-natural-month-close` | 2026-09-30 | [`10.5281/zenodo.23068261`](https://doi.org/10.5281/zenodo.23068261) |
| `v2026.10-open-research-production-framework` | 2026-10-04 | [`10.5281/zenodo.23137205`](https://doi.org/10.5281/zenodo.23137205) |

The October GitHub release [`v2026.10-open-research-production-framework`](https://github.com/lostlight530/Axiom-0/releases/tag/v2026.10-open-research-production-framework) reports `published_at=2026-10-04T13:00:17Z`. These identifiers are confirmed public release/DOI records, **not a claim that present `main` was frozen in that snapshot**. The existing `CITATION.cff` September 16 date remains a recorded archival baseline; do not silently rewrite it into a present-day retrieval or publication date. This documentation note creates **no new software release, DOI, prospective observation, or evidence of external research adoption**. The [independent identity audit](https://github.com/lostlight530/research-software-identity-audit) observes ten fixed software objects and remains an external control repository, not an eleventh research sample.

## Archived checkpoint — 2026-10-14

The fourth archived version is [v2026.10-fourteen-day-evidence-checkpoint](https://github.com/lostlight530/Axiom-0/releases/tag/v2026.10-fourteen-day-evidence-checkpoint).

- Version DOI: [10.5281/zenodo.23365534](https://doi.org/10.5281/zenodo.23365534)
- GitHub `published_at`: `2026-10-14T11:15:30Z`
- Tagged source commit: [`af2ef98e26f56c323a08939ac6630d6d2d091256`](https://github.com/lostlight530/Axiom-0/tree/af2ef98e26f56c323a08939ac6630d6d2d091256)
- Software-family concept DOI: [10.5281/zenodo.22791103](https://doi.org/10.5281/zenodo.22791103)

Use the version DOI for this exact checkpoint and the concept DOI for the software family. `CITATION.cff` and CodeMeta retain the family identifier and recorded September 16 baseline date. Later changes to `main` belong to subsequent repository state; the checkpoint tag remains unchanged.

### Frozen publication and evolving source / 冻结版本与持续演进

**中文**：2026-11-10 GitHub 已发布 [`v2026.11-ten-day-evidence-checkpoint`](https://github.com/lostlight530/Axiom-0/releases/tag/v2026.11-ten-day-evidence-checkpoint)，对应 tag commit `a9d1fc282dfc407657e6eec10f743e3fe27d594b`；2026-11-20 已通过 [Zenodo](https://zenodo.org/records/24112463) 与 [DataCite](https://api.datacite.org/dois/10.5281/zenodo.24112463) 核实该标签的版本 DOI 为 [10.5281/zenodo.24112463](https://doi.org/10.5281/zenodo.24112463)；未对归档 ZIP 与 Git 内容做逐字节比对；现有 2026-10-30 的 DOI 仍然只指向当时的冻结版本；Concept DOI `10.5281/zenodo.22791103` 是软件家族身份，不代表当前 `main` 或历史科研运行均已归档

**English**: GitHub published [`v2026.11-ten-day-evidence-checkpoint`](https://github.com/lostlight530/Axiom-0/releases/tag/v2026.11-ten-day-evidence-checkpoint) on 2026-11-10 at tag commit `a9d1fc282dfc407657e6eec10f743e3fe27d594b`. On 2026-11-20, the [Zenodo](https://zenodo.org/records/24112463) and [DataCite](https://api.datacite.org/dois/10.5281/zenodo.24112463) records confirmed the exact version DOI [10.5281/zenodo.24112463](https://doi.org/10.5281/zenodo.24112463) and its link to this tag; the archive ZIP was not compared byte for byte with Git. The 2026-10-30 version DOI remains scoped to that archived release. Concept DOI `10.5281/zenodo.22791103` identifies the version family, not current `main` or every historical execution

## Open-science reuse and research records

- Cite the software family through [CITATION.cff](CITATION.cff) or [CodeMeta](codemeta.json); cite the version DOI above when a result depends on this checkpoint.
- Use the linked tagged source commit for code inspection and retrieval, and record the revision, environment, procedure and observed result when performing a rerun.
- Follow [OPEN_RESEARCH.md](OPEN_RESEARCH.md) and the repository-native research contracts; use [RESEARCH_TEMPLATE.md](RESEARCH_TEMPLATE.md) for a new bounded research record where a more specific native template does not apply.
- Reuse repository-owned material under [LICENSE](LICENSE), preserve [authorship attribution](AUTHORS), and submit changes through [CONTRIBUTING.md](CONTRIBUTING.md).
- Keep later findings and corrections in new dated records so the archived checkpoint remains recoverable.


## Archived October 30 version-DOI checkpoint — 2026-10-30

The October 30 archived repository snapshot is `v2026.10-30-evidence-snapshot`.

- GitHub Release: [v2026.10-30-evidence-snapshot](https://github.com/lostlight530/Axiom-0/releases/tag/v2026.10-30-evidence-snapshot)
- GitHub release published: `2026-10-30T15:44:35Z`
- Tagged source commit: [`a270c415ac6cf78088ec1e0fa09922ea091ae4d0`](https://github.com/lostlight530/Axiom-0/commit/a270c415ac6cf78088ec1e0fa09922ea091ae4d0)
- Zenodo exact-version record: [10.5281/zenodo.23811393](https://doi.org/10.5281/zenodo.23811393)
- Software-family concept DOI: [10.5281/zenodo.22791103](https://doi.org/10.5281/zenodo.22791103)

The Zenodo version record identifies the exact GitHub tag as its source reference. This is an immutable 2026-10-30 snapshot; subsequent changes on `main` are not part of this archive. The concept DOI remains the software-family identifier and is intentionally distinct from the version DOI.

## Additional verified release lineage — 2026-12-31 AS_OF

The [DataCite concept record](https://api.datacite.org/dois/10.5281/zenodo.22791103) returned ten `HasVersion` relations. All ten version records were retrieved individually and each returned the matching `IsVersionOf` family DOI, version tag and `IsSupplementTo` GitHub tag URL; all ten GitHub release publication times and tag commit refs were resolved. The 4 previously unlisted version records below complete the earlier dated lineage without replacing the original historical entries. The archive issue date comes from DataCite; the release timestamp and commit come from GitHub.

| Archived version tag | DataCite issued date | GitHub published UTC | Tagged commit | Exact version DOI |
| --- | --- | --- | --- | --- |
| [`v2026.11-twenty-day-evidence-checkpoint`](https://github.com/lostlight530/Axiom-0/releases/tag/v2026.11-twenty-day-evidence-checkpoint) | 2026-11-20 | `2026-11-20T04:55:33Z` | [`30bc90f030c77b5356a9d85d982684146584057d`](https://github.com/lostlight530/Axiom-0/commit/30bc90f030c77b5356a9d85d982684146584057d) | [10.5281/zenodo.24387213](https://doi.org/10.5281/zenodo.24387213) ([DataCite](https://api.datacite.org/dois/10.5281/zenodo.24387213)) |
| [`v2026.11-30-evidence-checkpoint`](https://github.com/lostlight530/Axiom-0/releases/tag/v2026.11-30-evidence-checkpoint) | 2026-11-30 | `2026-11-30T12:15:35Z` | [`ddcc35d18e82a1412cc0c1c9c69b13861efc4bea`](https://github.com/lostlight530/Axiom-0/commit/ddcc35d18e82a1412cc0c1c9c69b13861efc4bea) | [10.5281/zenodo.24683524](https://doi.org/10.5281/zenodo.24683524) ([DataCite](https://api.datacite.org/dois/10.5281/zenodo.24683524)) |
| [`v2026.12-10-d10-as-of-evidence-checkpoint`](https://github.com/lostlight530/Axiom-0/releases/tag/v2026.12-10-d10-as-of-evidence-checkpoint) | 2026-12-10 | `2026-12-10T07:51:26Z` | [`1734178bfd13b538c172ac2549b2c98d7b307265`](https://github.com/lostlight530/Axiom-0/commit/1734178bfd13b538c172ac2549b2c98d7b307265) | [10.5281/zenodo.25039122](https://doi.org/10.5281/zenodo.25039122) ([DataCite](https://api.datacite.org/dois/10.5281/zenodo.25039122)) |
| [`v2026.12-20-d20-as-of-evidence-checkpoint`](https://github.com/lostlight530/Axiom-0/releases/tag/v2026.12-20-d20-as-of-evidence-checkpoint) | 2026-12-20 | `2026-12-20T06:05:59Z` | [`97a0954bb44b2e7ae2f5f29e081011450be605a4`](https://github.com/lostlight530/Axiom-0/commit/97a0954bb44b2e7ae2f5f29e081011450be605a4) | [10.5281/zenodo.25440803](https://doi.org/10.5281/zenodo.25440803) ([DataCite](https://api.datacite.org/dois/10.5281/zenodo.25440803)) |

This readback identifies the published metadata and GitHub tag targets as of December 31; the archived ZIP contents were not compared byte for byte with Git. No new release, DOI, annual closure, independent scientific validation, runtime receipt or adoption claim is created. The family fields in `CITATION.cff` and `codemeta.json` retain their existing concept DOI and September 16 baseline date.

## Verified year-end release continuation — 2027-01-01

The December 31 archival snapshot is separately identified by its published Git tag and version DOI. The earlier dated lineage above retains its original inspection cutoff; the existing software-family concept DOI and release tags are unchanged.

| Version | GitHub publication (UTC) | Tagged commit | Version DOI |
| --- | --- | --- | --- |
| [`v2026.12-31-evidence-snapshot`](https://github.com/lostlight530/Axiom-0/releases/tag/v2026.12-31-evidence-snapshot) | `2026-12-31T08:16:03Z` | [`c66b123b831528d85a2eef2be2d46683beabf926`](https://github.com/lostlight530/Axiom-0/commit/c66b123b831528d85a2eef2be2d46683beabf926) | [10.5281/zenodo.25826953](https://doi.org/10.5281/zenodo.25826953) ([DataCite](https://api.datacite.org/dois/10.5281/zenodo.25826953)) |

The DataCite record declares the exact version tag, the repository-tag URL as `IsSupplementTo`, and the existing concept DOI as `IsVersionOf`; the concept record independently lists this version in `HasVersion`. The snapshot does not establish a closed natural week or month, or a new research task.
