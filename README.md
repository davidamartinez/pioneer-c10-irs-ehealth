# PIONEER Cohort 10 · IRS eHealth
## EUDI Wallet and regional pharmacy economics in Portugal

Working research dashboard using the frozen November 2026 v5 analytical model. [Open the dashboard (once Pages is enabled)](https://davidamartinez.github.io/pioneer-c10-irs-ehealth/).

### Scope
2024 mainland Portugal, five SNS reporting regions. The benchmark is total electronic dispensations / total licensed pharmacies. The model calculates required incremental value per EUDI-mediated event, not realized savings.

`S* = (F/n + R) / (T × E × U)`

Central scenario: F=€22,500; n=5 years; R=€3,000/year; E=75%; U=7.5%. F and E are external analogues; R, U and n are scenario assumptions. Institutional adoption is not conditional transaction utilization.

### Reproduce this dashboard
- `data/regional_2024.csv`: exact five-region aggregate counts transcribed from v5 `2024_regional_break_even.csv`.
- `src/eudi_model.py`: original v5 core threshold function.
- `docs/model.js`: browser implementation with aggregate inputs.
- `tests/model.test.cjs`: six archived baseline regressions plus Python/JS parity over 8,100 cases.
- `docs/`: static dashboard, no server or external JS libraries required.

From repository root, run `node tests/model.test.cjs` (Node.js and Python 3 required) and `python3 -m http.server 8000 --directory docs` for local preview.

### Deployment
Settings → Pages → Deploy from a branch → main → /docs → Save.

### Source provenance and limitations
The 2024 INE/SNS counts are transcribed from frozen v5 output, not independently re-downloaded. Original source URLs, evidentiary qualifications and open verification tasks: [data provenance](data/README.md).
The original archive contains both Jupyter notebooks, raw data exports and processed outputs; it has been recovered but is not yet committed here. This repository reproduces the threshold calculations from the aggregate data, not the full original raw-data pipeline. Review redistribution rights and group approval before publishing raw exports or unpublished drafts. No license has been assigned pending group agreement.

Historical node architecture is separate from the modern API analogy. Regional boundaries are provisionally reconciled; averages do not describe individual pharmacies. Scenario distributions are not forecasts. Zero wallet utilization has no finite cost-recovery threshold for positive costs and is excluded from the slider domain.

### Reproducibility audit (1 December 2026)
Both recovered v5 notebooks were executed successfully and all 13 regenerated processed CSVs matched the archived tables within numerical tolerance. See [audit report](AUDIT.md) and the frozen [Spearman coefficients](data/sensitivity_rank_correlations.csv) and [tornado endpoints](data/sensitivity_tornado.csv). Browser and full cross-language suite validation remain open.
