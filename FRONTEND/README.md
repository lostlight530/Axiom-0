# Axiom — final traffic snapshot

首页保留原有两个一级区域：**五仓历史流量展示**、**统计方法、时间窗口与证据限制**，并新增独立的 **2026 年度监测** 标签页；历史展品封存于 **2026-08-31**，不再追加后续数据；项目窗口 **2026-02-12 → 2026-08-31**，经过 **200 天**，首尾均计 **201 个自然日**；页面排版与术语区分历史展品与独立年度监测；Daily SOP 不受流量封存影响

## Calculation contract

**按不超过两周的统计区间汇总，各仓汇总后，再将 ≥10 的计数向下取整到十位，个位数保留**；clones、uniques、views 使用同一规则；不逐日取整，也不对五仓合计再取整

Sum each reporting interval (up to two weeks) per repository before rounding; floor counts ≥10 to tens and preserve single digits. Never round each day. Existing historical rows through 08/21 remain unchanged. Unique-count accumulation is not a count of globally distinct people.

## Final appended interval

| Repository | Clones | Uniques | Views |
| --- | ---: | ---: | ---: |
| welcome-to-github | 730 | 170 | 3 |
| zero-entropy-lab | 610 | 160 | 0 |
| Axiom-0 | 620 | 210 | 5 |
| reflective-continuum | 590 | 240 | 2 |
| agent-foundations | 320 | 190 | 10 |
| Total | **2,870** | **970** | **20** |

The `08/31` chart point covers 08/22–08/31, not a single day. Intervals have varying lengths; charted totals are not daily rates.

## Frozen cumulative display

- **50,750 clones**
- **13,810 accumulated unique counts**
- **11,481 repository views**
- **C/V 4.42 : 1**, calculated from combined clones / combined views, not an average of ratios.

Repository views are not GitHub Pages visits. C/V does not identify bots, humans, intent or adoption. Zero views yield an undefined C/V (`null`, a chart gap), never a fabricated finite ratio.

The historical traffic and method panels show only the final **2026-08-31** traffic snapshot and its methodology. The older Operations tab has been removed from this display, not relabelled as 200-day activity. Its original evidence remains in Git history; the 54 traffic interval records are unchanged. Pages deployment is not Python runtime validation.

## Implementation and verification

[Dashboard.tsx](src/pages/Dashboard.tsx) holds the static display values, and [TrafficCharts.tsx](src/components/TrafficCharts.tsx) draws explicit SVG interval charts and accessible five-repository bars. These charts rely on intrinsic SVG dimensions and rendered count labels, not Recharts `ResponsiveContainer` measurement or `ResizeObserver`. No additional historical reporting rows or changed historical calculations are introduced. Historical rows are inherited from main `fdc0f21f8cb3305e2f2322642fce357325b6d490`; final unique counts use the explicitly normalized interval sum. No polling or ingestion service runs in the page.

From `FRONTEND`, using existing locked dependencies:

```text
npm ci --ignore-scripts
npm run build -- --outDir <dedicated-empty-preview-directory-outside-the-repository>
npm run preview -- --host 127.0.0.1 --outDir <same-preview-directory>
```

Pages workflow validation runs the existing production build (`npm ci` followed by `npm run build`, which executes `tsc -b && vite build`). The existing locked-dependency CI additionally executes `node --test tests/final-snapshot.test.mjs`; it now checks the rendered bar representation, explicit SVG geometry and zero-view ratio gaps, in addition to all frozen count assertions. It also runs the built site in a localhost Vite preview and checks actual Chromium DOM geometry after changing repositories at desktop and 390px/mobile widths via `tests/browser-chart-smoke.mjs`; browser JS exceptions and zero-area charts fail the gate. Chinese frontend display text omits the ideographic full stop (`U+3002`); decimal points, URLs and file paths remain unchanged. Default build output is `../docs`; current main does not track that directory because deployment generates it. Override the output during local review to avoid generating or overwriting deployment artifacts in the checkout. The root ignore rule excludes local generated output; the existing deployment still explicitly uploads its build directory.

No dependency, lockfile, runtime or workflow changes are included. Dependency advisories are separate maintenance work. Do not claim deployment from a local build.

## Freeze and rollback

No later traffic rows appended to the historical exhibit or scheduled updater. Corrections to existing errors require review; they do not authorize extending the window. Revert this frontend commit to restore the previous page without affecting the separate Daily evidence PR.

## Old/new frontend maintenance and cleanup

- **Current source of truth:** `FRONTEND/src/pages/Dashboard.tsx` for the immutable 54 retained rows, the normalization formula and filter/aggregate behavior; `FRONTEND/src/components/TrafficCharts.tsx` for rendering; `FRONTEND/src/index.css` for presentation; `FRONTEND/tests/final-snapshot.test.mjs` for regression checks
- **Current deployment artifact:** the Vite build writes `docs/` as part of Pages deployment, which is generated output and not an authority for data editing; do not delete it during cleanup
- **Historical version:** retain the prior frontend in Git history, including the initial fixed snapshot (`fdc0f21f8cb3305e2f2322642fce357325b6d490`) and the pre-repair main commit (`083c99d7a12221596c2d61a537de7d1c2d71c813`). Recovery uses a reviewed revert or comparison, not a second competing live `index.html`
- **Removed only confirmed unused starter files:** `FRONTEND/src/App.css`, `FRONTEND/src/assets/hero.png`, `FRONTEND/src/assets/react.svg`, `FRONTEND/src/assets/vite.svg` (none were imported by the active source)
- **Forbidden cleanup:** frozen observations, original methodology, README, published `docs/` build target, repository history and unrelated daily evidence
- **Release gate:** lint, Vite production build, frozen SSR regression, visually readable five-repo bars and single-repo SVG/ratio gap, Chinese visible-text punctuation audit, and actual Pages deployment success

This maintenance note records source/artifact and current/historical boundaries. It does not alter the frozen 2026-08-31 reporting window.

## Independent 2026 annual monitoring / 独立年度监测

The annual Path B display is closed at **2026-12-25**, using the project window 2026-02-12 through 2026-12-25 (316 elapsed, 317 inclusive calendar days). It is not an extension of the 54-row 31 Aug exhibit. The retained display baseline as of 21 Aug (48,000 / 12,390 / 11,471 / 941) plus the two carried-forward local aggregate windows (22 Aug–4 Sep and 5–18 Sep) and seven axis-verified strict windows yield **130,200 / 32,500 / 11,996 / 1,293** (clones / unique-cloner observations / repository views / unique-visitor observations). C/V = 10.85 : 1. Early aggregates were not independently reconstructed; no annual per-repository totals are inferred.

年度口径仅展示 Path B 的保守归一化数值，原历史数据与方法保留不变；年度观测截止 2026-12-25，12 月 26–31 日未采集；早期展示基数与两个汇总窗口不等于完整原始逐仓记录

[Annual normalized data](src/data/annual-traffic-2026.ts) retains only 35 normalized repository-window records derived from the maintainer-retained screenshot header ledger, seven non-overlapping 14-day periods from 2026-09-19 to 2026-12-25, reconciled on 2026-12-27. Totals: **71,700 / 17,600 / 469 / 297**. Each metric is floored per repository per window only if >=10; single digits are preserved. Unique observations are sums, not globally distinct people. The underlying private screenshots and raw values are not published; the published derived record is reproducible from the displayed normalized values but not an independent raw-evidence reproduction. No polling, new dependencies or changes to the historical series.

年度页提供七期与五仓的 98 天子集对账，非全年分仓数据；顶部年度入口保持独立，指标和窗口可通过键盘或点击选中，条形图直接取用已归一化的七期合计并高亮对应表格行与指标列，不推断日均值或全年趋势；原始截图由维护者留存，年度汇总与历史展品独立，不能用于推断实际用户人数或采用

## On-demand dependency and asset review

The static frontend currently renders interval charts as explicit SVG. A source-readback at main `84e8c3a74f8d054f8e47c78de92c18ceb4c4c953` found no application-source import of the retained direct Recharts dependency; the snapshot test checks that a Recharts responsive-container marker is absent. The retained [social icon sprite](public/icons.svg) and [Badge component](src/components/ui/badge.tsx) also have no current internal frontend source or test reference. These are review candidates, not proof of absent external consumers or approval to delete public URLs or shared components. Keep the files and dependency/lock state until a separate scoped retirement verifies the consumption boundary and the production build, snapshot test and browser smoke check.

## Source subtree roles

- [public](public/) contains deployment assets (.nojekyll, favicon and retained icon sprite). Do not put Markdown here because Vite copies public files into site output
- [src](src/) is the application entry and style layer; [pages](src/pages/) owns Dashboard, [components](src/components/) renders traffic and annual panels, [components/ui](src/components/ui/) contains primitives, [lib](src/lib/) contains utilities, and [data](src/data/) owns frozen normalized records
- [tests](tests/) contains snapshot and browser smoke verification, not traffic inputs or published assets

The code/data/test subtrees have direct local navigation; Markdown is not imported as source code or included in the CSS content globs. The public directory alone stays asset-only because of deployment copying. Historical snapshot data is not extended by dependency maintenance, and public assets are not removed solely because no internal imports were found.
