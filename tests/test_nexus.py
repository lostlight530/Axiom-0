import unittest
import math
from CODE.liquid_morphing import SystemMetrics
from CODE.nexus_core import AxiomOrchestrator


class NexusTests(unittest.IsolatedAsyncioTestCase):
    async def test_run_has_ten_ordered_events(self):
        result = await AxiomOrchestrator(metrics_provider=lambda: SystemMetrics()).run_continuum({"b": 2, "a": 1})
        self.assertEqual([event["node"] for event in result["events"]], [f"T-{i:02d}" for i in range(1, 11)])
        self.assertEqual(result["state"]["morph"]["state"], "SOLID")
        self.assertIn("limitations", result)

    async def test_bad_metrics_provider_is_rejected(self):
        with self.assertRaises(TypeError):
            await AxiomOrchestrator(metrics_provider=lambda: {}).run_continuum("input")

    async def test_explicit_distribution_changes_coherence(self):
        result = await AxiomOrchestrator(divergence_limit=10).run_continuum({"distribution": [1, 0, 0]})
        self.assertAlmostEqual(result["state"]["coherence"]["kl_nats"], math.log(10))

    async def test_divergent_input_fails_instead_of_returning_success(self):
        with self.assertRaisesRegex(RuntimeError, "divergence"):
            await AxiomOrchestrator().run_continuum({"distribution": [1, 0, 0]})

    async def test_invalid_distribution_is_rejected_before_metrics(self):
        calls = []
        def metrics():
            calls.append(True)
            return SystemMetrics()
        for values in ([0, 0, 0], [-1, 1, 1], [True, 0, 1], [1, 0], "bad", None):
            with self.subTest(values=values):
                with self.assertRaises((ValueError, TypeError)):
                    await AxiomOrchestrator(metrics_provider=metrics).run_continuum({"distribution": values})
        self.assertEqual(calls, [])

    def test_nonfinite_or_boolean_divergence_limit_is_rejected(self):
        for limit in (float("inf"), float("nan"), True, "0.05"):
            with self.subTest(limit=limit):
                with self.assertRaises((ValueError, TypeError)):
                    AxiomOrchestrator(divergence_limit=limit)
