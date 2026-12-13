# Plasma Daily — 2026-12-13 / Separating event custody from repeatable state

## ZECP Metadata
**Date (UTC):** 2026-12-13
Logical Date Basis: Asia/Shanghai; the legacy Date field identifies the record.
Actual execution UTC: 2026-12-13T12:24:15.714762+00:00
Source main at execution: [`3541b3fe39ff887d4dc32030ac3d7e80628ee80a`](https://github.com/lostlight530/Axiom-0/tree/3541b3fe39ff887d4dc32030ac3d7e80628ee80a)
Producer: Relay / HUMAN_AUTHORIZED_SUBSTITUTE; manual local operation, not a scheduler receipt.
Pipeline Status: PARTIAL
Environment: Python 3.12.16, Linux x86_64, single process, standard library only.

## A1 Digital Archaeology
- Question: on fixed inputs, does timestamp-bearing event custody vary while the non-time execution projection stays identical? Does the same finite divergence stop under a stricter limit?
- Evidence sources: [reference orchestrator](https://github.com/lostlight530/Axiom-0/blob/3541b3fe39ff887d4dc32030ac3d7e80628ee80a/CODE/nexus_core.py), [digest and KL contracts](https://github.com/lostlight530/Axiom-0/blob/3541b3fe39ff887d4dc32030ac3d7e80628ee80a/CODE/contracts.py), and the exact [December 12 manifest](2026-12-12-pipeline-manifest.md). Local input tree unpacked from the pinned Git archive, without checkout text conversion.
- Authored input: `{"distribution":[0.2,0.2,0.6],"label":"dec13-plasma-reference"}`; comparator `[0.1,0.2,0.7]`; canonical input SHA-256 `d5fadbb418a9037f7dd00bc129e4ce3989e8df3a785a320226c29d82da2048c9`.
- No external dataset or protocol was acquired. December 11's missing raw timing and complete output custody remain unchanged.

## A2 Algebraic Audit
- A2 Evidence State: CONSISTENCY_CHECK_PASS_WITHIN_SCOPE
- `python -B scan_kl_divergence.py` exit 0, independent from topology:
```text
KL contract: passed
KL_EVIDENCE={"contract": "kl_divergence", "failures": [], "observations": [{"case": "identity", "d_kl": 0.0, "expected": 0.0, "within_tolerance": true}, {"case": "renormalized_identity", "d_kl": 0.0, "expected": 0.0, "within_tolerance": true}], "status": "passed", "support_mismatch": "infinity"}
```
- `python -B scan_consistency.py` exit 0:
```text
AXIOM_CONSISTENCY_EVIDENCE={"adr_count": 16, "adr_index": "ADR/INDEX.md", "contract": "axiom_document_topology", "contract_version": "2026-08-28", "failures": [], "methodology_count": 15, "methodology_index": "METHODOLOGY/INDEX.md", "status": "passed"}
repository structural consistency: passed within documented scope
```
- D_KL = 0.04613902821563412 nats for the specified input and comparator. The 0.05-nat default accepts it. As a separate control, lowering only the limit to zero raised `RuntimeError`: `coherence divergence exceeded the configured limit`. The control is not counted among the 100 default-limit runs.

## A3 Sandbox Stress Test
Executions: 100
Successes: 100
Failures: 0

100 / 100 specified executions passed
A3_EXECUTION_EVIDENCE_RETAINED

Each result had exactly 10 ordered, completed events. One freshly constructed orchestrator per sequential run, same fixture and interpreter. Timings are local and include per-run orchestrator construction and exclude fixture preparation and scanners: mean 82051.13 ns, median 60226.5 ns, range 38386–978593 ns, measured with `perf_counter_ns`. No cross-environment performance comparison.

Method: run `await AxiomOrchestrator().run_continuum(P)` 100 times with the input above. Hash complete results using SHA-256 over UTF-8 `canonical_json(result)`. Separately hash the canonical object with keys `state` (the full result state) and `nodes` (ordered `[node,status]` pairs); this excludes event timestamps, run ID and limitations. The bounded projection was identical in 100/100 runs (`93cbf1f3affe0ed7ad57754d26a3eeeeecc150f23786cd8e48ce0053a4f70a42`), while the complete result digests had 100 distinct values. This supports neither universal determinism nor complete-byte equivalence. The list preserves digests rather than the complete raw objects.

Ordinal complete-result SHA-256:
- 00: `0888b26e505d54a14fd46780706e87e41e680b9d6c32c3dee5427286bdb15813`
- 01: `fe68567babf6a01e50ff476f9e234cb8266ec292cc6358e5724b4039dcfca7f5`
- 02: `71041d24df0fdfd834d65591cd4ffe7c9524ba4530c31c62f3ee33e2fc1788e6`
- 03: `5bf35d0d794db9abfbab68fc10ba8aa86138ddf146639a924a7633ba9ca7ff5c`
- 04: `56d4f042dff2eb58f174861bba9ab0d3d82b1b2a3810ed0fcd729b27281b2b13`
- 05: `aa67b8e7d6500d27819b7256d5906e2167ea90c8879d43200162826ffa9fd7e8`
- 06: `eec92574fea3dd2f3f471e9faedf292a2db94c9d138f6dd025653b03a610ae56`
- 07: `8a82dfe479f8d8ce4a164e9056e5c8bbe33e75256cc303b95ccfde721b606441`
- 08: `23e3a3290c1de6a6da4bfc0eeb93c3495955ff22ddf9571a73ad8ce8bec66f84`
- 09: `22e89a9d16088f53052bef965fb21ad4b78541b8aa3ebe7e1ef8cd1e0f640c21`
- 10: `20c8776264a08f919e7a9f7f274204f309d4427174a1f35c75aee08858f8209e`
- 11: `20ba817e571d7e00c091f748379db5eab8d9fea8a7ecfe23bfc152d875e9fdf2`
- 12: `f51c206d3051fb3effc035e285ba4755d4203e1164caf88ffb0f41513e14dc3f`
- 13: `10b93bd5d68370aadab974c73b7f02cda580b9f99aa8b73eaa24fc11d68bd82d`
- 14: `a896b53a1661e5fc81abc18e332410793314a4a82c274372650c505a320e31a5`
- 15: `3b592d4d231dfa408684a2ab3cf60e6761aca8236def8abfa1cd3554f9ededa1`
- 16: `4a1193f01a023d03a1832d68323d71fbae707dc5b189ab6c95d4c6ee60952f6c`
- 17: `74145faaa341e9a42322f39b98f2dd9d22400ce2a16e96cbd33ff1f6ef087149`
- 18: `ea181795167e1f10efdb9ed7370fd89b783b521a355df9f725202a0836676b68`
- 19: `49295df2cc63a881574767d715e02392f7000850ef548febc63ae7b85104fd47`
- 20: `db33f232a1f18527777f2277b7c277598beb0b412da50acf133cb5e7e17d6013`
- 21: `5c75b2a0fddfc19f62c1c0a90be1386a858e9dad582c9b03e42c68fe83b87ce9`
- 22: `2d138e10f4b0183a5aeb4ef2ade42404df981dcb2b05bb97e7958d846ee5e376`
- 23: `5a9fe0dac9e51ff5a6572b9001dfcb5de3eeb9d404d55372e422871df939368e`
- 24: `a39887c45ef4b35c04d8af33d9f46a809cc92feff4fb4686dbc6b1806b30cc37`
- 25: `c178ecbf470202c055663edbf0a2e48e89c91a8c58875afd3568dee6dd1adf66`
- 26: `6cc7fbc2d2028408bb92cde87e2a52cdb592da8a95a7bf1d4127d27791d66ee4`
- 27: `8efc15d7bdd771abad22b08deba93fe95fe93a6db0230d49836f49216058b78b`
- 28: `a259e3dcb57a93a65da966f708da8a68d55f25edde292a916036dd1b9e3c5c6f`
- 29: `0c8cd10bd6ee1eb2da5b0c5bf99d1d2af65557562ee05a13bbcf1697b00e1166`
- 30: `7763be06de960f8c93d8c332805c6017da072f7fc61f3d370e3e110bb1cc5aad`
- 31: `b948777792306b2d3c24a9fa96ac82c1dbe20b5847573efd1e8037cf9d0901a5`
- 32: `ce3d631e2866d07696bbded73fcd77f110a044c13078a72cde6b9550d980a930`
- 33: `44b887b14623f378ef59778aa118aec337c08be6e01fbedb6e1353cfa3c3a11e`
- 34: `e685e20a279b0118eab1ac982a13eee65f020489036f21f6eef12088c83332fb`
- 35: `a30ca517d9a2edec0efbb7704db768922e411e214b8982d9d1caf557ee365365`
- 36: `d4b2b1702182035caaddcba0757c58ed0a47621fd6687a06a8eb1bbc643ca744`
- 37: `0032a07fbeb560278ea8662332399ec485bcb8521db994e6db3f580fdaf401d4`
- 38: `ca69857495a4dba52e2e032bed49afef8418b760c7f7484ed02cb46944654971`
- 39: `ec02710470bc8214d620e3ed7e378244618a39a691795f7dc502626fa645fec5`
- 40: `f95a263da8748e52aa8c8d64b997ab22578f102c4d96be5b227ddaaad97e00df`
- 41: `3c8e354b888d40f53b7141c4b2ae1de4cdfd5a59c80409a057e68112be1c80e7`
- 42: `068ecb51f64bb46de48076bb813869149bcbe7522049fdf46813bead9b7fd548`
- 43: `7d697a8d0efb4111c2abb43c1125bf8f15f04b5a17e426499374c28e0ab5c2bf`
- 44: `c7d7ca7010bbfa188959adae903b7d680dc43b9085960902f30843e712fdbec4`
- 45: `40e3da7b64ef9cf6acd1f5b2d4f358fcf41442572829c08879359f893e8af250`
- 46: `f91e3cc895f3eaa200888f23626fa6f859fb7ebc2e70832b76a7a448cd37b5c7`
- 47: `327c044922bfb962c2d8459e09ca1ebbb2a59004c563c790c48fa40f10fe2b88`
- 48: `271e57236af4169a9486e5552fc8ff37ae9f39941e5b1b3dc8fb3aca9ac809ab`
- 49: `cfbf21b06432ab871758802b3626fc6027535e4818b58320fcd3197190431b64`
- 50: `44f4df332a664782ce006476a32e916da4e2b40acc86aae5fdac92ac48589035`
- 51: `d934ff9da17167a98e2b1ceb9efc03ee9686cf7d63f543ad51bc5072682e8b57`
- 52: `627cfda077bd3e56f0533ee1cc905408eb3a12ea8c2eb0e3c935509ab1ed95ce`
- 53: `770c634e3cb3d50dad3f39466964d5b5963be2308a18e3d9e7b97115416b576b`
- 54: `d6dabf039683f0babd87a9ab2f636698168a50a30fa275a07fd1aae87c6d82b3`
- 55: `1f78d5a07e06ffb98d99755079ddd2e43e1acaa880a492ddd643a27961696aa8`
- 56: `eb6bfbe0b8cdc5cc94d5ac0f07f22ce81a2648c5d520db190396e8ce9f4639b6`
- 57: `aabc4ba5a11950fa10a6cb55f66f3475e58a2811d7f1436fbc11de64a135143a`
- 58: `1597d6fc092a69a62e082f867bbc9bebe18643d360bc596232db1b19148e709d`
- 59: `2d9028c41772b65f57e994f124beab6f2e74882524947d103c0cc30812143d6e`
- 60: `e6c03a5e1bf91dc4ca19f0d8c8872f96bbe102cde90353ecd9b447bb8b5ef60c`
- 61: `5476e3185ba6c26896fe6deb2b1e44b368572b5df31efc09604397c652c80461`
- 62: `efffe2eef78e872e8732630f4ebafbafa38c3d2abb2725464013d9d3c18fda84`
- 63: `abae5369f5e049e2b53e0683138b0af522339b44c8ea59e573cdd139fdb1d4ad`
- 64: `9e3b57d116ea210da651553ed167ac8a2b61e9902d8f74747c5463bcc2f7b515`
- 65: `c56439ae986be003236b4e45ca23d9389f0b2661bb5d005f4e22d3f56fadaa78`
- 66: `ea1ad649f44c0dcb0da8d28d37832ffa3e09e07bd01b46911bc70ab06812f817`
- 67: `02188a70762cc8a3a2b467b93c7c667fca4038f432f6ca4c3d86baf85c693e47`
- 68: `04b0172cbcad4bc4fbb510b58de1bec644601c5beefeb83a7349e6c379040b1c`
- 69: `1b6736dc333593e678dc5a1e21358b2771859a39b8f4e51dd87cf16023ced2c9`
- 70: `d3cddd29672598302d37fb5f1007dc19a64ddd0371d79f684217210376b6b8f3`
- 71: `4bfabda90bcad07e24abd27960c53fbb49edc1c68efdee69c5a925e05f47aa3f`
- 72: `621c75316e385aa697e13408fce311d16f7fdf052ce55924198193cb59cfd3ab`
- 73: `407074f843e582c84cf5f951bf6291bd68290496490c79275d65c42418f56ddb`
- 74: `d88fe9ea4df81dfc482dc3f22b6df758fab5b38b7989a8d30cb7109398735822`
- 75: `6aa616ccea9287dc1f664ce4ffa01cc6639f40ec80cd16998d655ce59fb800e3`
- 76: `f73bdbc15bc5613351d58bee5bb30b812d5028ba334c0444ed42fb17d82f10b0`
- 77: `56356f7145f53a8ccc403039f327ce35cf32112a41e50731bca6cfc555b130a3`
- 78: `30e1843a90d3faf128ef331338c8d3b27bb6a1e3e5fc2a18964ac841bcf3de95`
- 79: `78da5d2f40ac2de1cf9af7b458a3edc93cbc28b9f938d70fa0669a56dd76ae9b`
- 80: `3361272340b08db179f11b7ab47d607a1527c8ee05040265495a9bdd7367636d`
- 81: `5611798419f32d42f0c44d10f040b3b2450ca37d2c7b71af0b0828381396b73c`
- 82: `59f1d88705e281bb08eddc34b6f16204a32ae00d5692ced826181b81bd7f47d4`
- 83: `d54e92df57fd8f9ea06697871b0756a8d9036ad5f888b96c1ae1ec76e53c6b75`
- 84: `fa3430677a9faeaedf2737c12743c8bc211052d977dcca10a7c67333b9cc6e85`
- 85: `ef7705ff0c423c6b9e8469294256a193edbcebd529080354852a92aaf40ea79d`
- 86: `e1e61f468edfb993077896fd601a9b7ef3d05cb297fdad1444c18b4c510ffde1`
- 87: `6e72edc7a007b0e7316d86eac901e7725c2a5dff0212d8b8fc6e9612d906e523`
- 88: `5a7c37052ef1eda599843eb8573014685b0cce2ed560c9ea0eef059ee76ca49b`
- 89: `0ef116aa1611db5ff036d0475dc2ee3486dab18e20f5b26bdf55269571d75801`
- 90: `69154b0dac2a693377531c189fa4b709e306a7a6c791795c2b98c3935c58ac5a`
- 91: `f29c0e51b42ea808013856a41dba3f115d2b79495e627e6fcbcf4be790226f2e`
- 92: `2450fee6005e34d5799467a96e7f5642cdfca366cd184b4053ffdb9a0c8e37d1`
- 93: `2c86a8c7af68f7a878286ff8ed7dff7ce142f45765cbad56f207e5e039e666a7`
- 94: `9c6daf1010ded4e9ef6941e899a4a90ae04fb45493dfbf4ffcf7a30a45c5f821`
- 95: `08acb3f3247a15cd933099fa7fd4a305a41cc7087adb310098d1dc3efc61643f`
- 96: `a8f786b70ef99c61b4942b44665bcdc47637c2e4fff5753de444b5c575dea396`
- 97: `14ba9c23cbb539a5194ffc45513504cc45a48fcc18b2e95ec364241531adb4de`
- 98: `bb3b8ff8cc748c26f72412ee6e6506cf678cccdb5f5627cd80b74f843326caaa`
- 99: `c6e77f704da379098f7e5cbe6a7ca8fe7e5a533bd43d206241b87072d41c82db`
- External validated scientific and production execution: NOT_EXECUTED.

## A4 Topology and Index Alignment
- Scope: the 16 ADR and 15 methodology entries named by the retained topology contract, the canonical dated manifest, and the link in the current root INDEX. No historical index, code, production artifact or workflow rewritten.
- `python -B -m unittest discover -s tests` exit 0, 39 tests. This is the local repository suite, not GitHub CI or scientific validation.
- Outcome: observed repeatability within the bounded projection only; controls preserve the distinction from complete-output equality and the independently evaluated coherence threshold.
- W50 and December remain open at this cutoff.
