# Frozen v5 reproducibility audit — 2026-12-01

## Archive identity
Recovered archive: `eudi_portugal_2024_final_v5.zip`.
SHA-256: `1f296b71771b62f1127e59e5ee1f3c66a8a6c880f5b6e29bd3847a60520dec6d`.

## Execution
Both notebooks were executed in order, from the extracted archive root, via nbclient using Python 3.13.5, pandas 2.2.3, NumPy 2.3.5, Matplotlib 3.10.8 and nbclient 0.10.4. No analytical input changes were made.

- Notebook 01 (regional pharmacy analysis): PASS.
- Notebook 02 (sensitivity scenarios): PASS.
- All 13 processed CSVs were read as pandas data frames before and after execution. Each matched using assert_frame_equal with check_exact=False, rtol=1e-10, atol=1e-10.
- All six archived central thresholds also matched the new browser model within absolute tolerance 1e-12.

Matched files:
- 2024_scenario_dictionary.csv
- sensitivity_design_points.csv
- 2024_institutional_adoption_vs_utilization.csv
- assumption_register.csv
- 2024_regional_break_even.csv
- 2024_region_eligibility_utilization_grid.csv
- sensitivity_tornado.csv
- 2024_legacy_stress_comparison.csv
- 2024_recurring_cost_analogue.csv
- sensitivity_rank_correlations.csv
- 2024_region_eligibility_utilization_grid_with_mainland.csv
- 2024_max_upfront_cost_targets.csv
- 2024_central_scenario_regional_sstar.csv

## Remaining verification
The raw exports and original notebooks are not yet in this public repository; no external source re-download or licensing review was performed. Source interpretations and geographic equivalence remain provisional. The full committed Python/JavaScript parity suite and browser rendering have not yet been executed. The baseline regression was executed independently before committing. A successful numerical rerun establishes reproducibility of the archive, not external validity of the assumptions.
