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


---

### Repo 3: `quant-backtester`

1. Go to GitHub and click **New Repository**.
2. Name it: `quant-backtester`
3. Set it to **Public**.
4. Check the box to **Add a README file**.
5. Click **Create repository**.

**What to upload:**
Create these files and paste the code we wrote earlier:
*   `bsm.py` (Black-Scholes pricing and Greeks)
*   `collar.py` (The Collar strategy logic)
*   `backtest.py` (The engine that runs the loop)

**What to put in the README:**
Edit the `README.md` and paste this:
```markdown
# Quant Collar Backtester
A lightweight Python engine to backtest systematic Covered Collar strategies.

## Features
- Black-Scholes-Merton pricing with full Greeks (Delta, Gamma, Theta, Vega).
- Systematic roll logic (e.g., buy 10% OTM put, sell 10% OTM call, roll every 30 days).
- Computes Sharpe ratio, Max Drawdown, and CAGR.

## Why it matters
Systematic collars harvest the Variance Risk Premium (VRP) while hedging tail risk. This engine simulates that exact workflow using deterministic math.