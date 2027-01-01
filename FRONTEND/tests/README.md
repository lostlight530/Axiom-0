# Frontend validation

[final-snapshot.test.mjs](final-snapshot.test.mjs) checks frozen snapshot and rendering properties; [browser-chart-smoke.mjs](browser-chart-smoke.mjs) checks actual rendered geometry and browser exceptions in desktop/mobile preview.

Use the build and browser commands in [frontend guide](../README.md). Revise assertions only with a confirmed change to the owning presentation/contract; preserve original fixed data. A local build, SSR test, browser smoke result and Pages deployment are separate verification states.
