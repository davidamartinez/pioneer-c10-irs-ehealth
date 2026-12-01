# Data provenance
Derived aggregate table copied from `eudi_portugal_2024_final_v5.zip`, `data/processed/2024_regional_break_even.csv` (frozen November 2026). Mainland: 2,803 licensed pharmacies, 92,111,168 electronic and 1,460,947 manual dispensations. Mobile posts excluded from the denominator. The mainland benchmark is calculated by summation, not averaging regional ratios.

- INE 2024 pharmacy counts: https://www.ine.pt/xurl/indx/0013201/PT
- SNS regional dispensing activity: https://transparencia.sns.gov.pt/explore/assets/evolucao-da-dispensa-de-medicamentos/
- F public-entity API analogy: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52021SC0124
- Separate historical eIDAS architecture: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52021SC0130
- E proxy (separate wallet uptake assessment) and 15% maintenance analogy: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52026SC0982

The v5 NUTS2-to-SNS crosswalk is 11→Norte; 19→Centro; 1D,1A,1B→Lisboa e Vale do Tejo; 1C→Alentejo; 15→Algarve. Geographic equivalence with SNS billing regions is not independently established. The national paperless series is not used in the regional numerator. Source links are inherited from v5, not independently verified in this dashboard development pass.

The dashboard expands slider bounds beyond v5 reference ranges for exploration and includes a zero incremental provider-cost scenario. The tornado retains v5 endpoint ranges, holding other parameters at the user's current settings. The affordability panel adds an explicitly conditional annual shortfall, distinguishes recurring infeasibility from upfront subsidy, and uses the original v5 F_max equation. Spearman coefficients are rounded frozen results, not recomputed on slider changes.

Open tasks: publish source notebooks and raw exports after permission review; verify original source citations and geographic crosswalk.
 
The original pipeline has now been rerun successfully; see [audit](../AUDIT.md). The frozen tornado and rank-correlation CSVs are transcribed verbatim from the regenerated/archived outputs.
