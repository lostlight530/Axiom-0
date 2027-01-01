# Compatibility checks and historical entrypoints

This directory retains [datetime](datetime_test.py), [parallel](parallel_test.py), [string](str_e_test.py), [complexity](test_complexity.py), [entropy spike](test_entropy_spike.py), [JSON serialization](test_json_dumps.py) and [metrics JSON](test_metrics_json.py) checks. They are legacy invocation surfaces, separate from the [canonical unittest suite](../README.md).

Maintain only when a demonstrated compatibility requirement changes; preserve the historical entrypoint and document actual invocation/result separately. File presence is not proof any check ran. [Reproducibility](../../REPRODUCIBILITY.md).
