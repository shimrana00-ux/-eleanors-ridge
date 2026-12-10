# -eleanors-ridge
# Eleanor's Ridge
A deterministic Python tool that audits Excel workbooks and catches dangerous changes between versions.

## What it catches
Financial models are often manipulated to "balance" by replacing formulas with hardcoded numbers (plugs). Eleanor's Ridge flags:
- `formula_to_value` plugs
- `range_extent_changed` (a SUM range that drops a row)
- `hardcoded_constants_changed` (e.g., changing a tax rate from 1.05 to 1.03)
- `pattern_break` (detects when a literal is surrounded by formulas)

## How to use
1. `pip install openpyxl`
2. Run the script:
```python
from analyzer import diff_workbooks, _verdict
findings = diff_workbooks("v1.xlsx", "v2.xlsx")
print(_verdict(findings))