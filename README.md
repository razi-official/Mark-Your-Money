# Mark Your Money

Mark Your Money is a financial literacy budgeting game for students and workshop groups. Players make lifestyle choices, spend a limited number of budget units, and compare how their decisions affect savings, commitments, and daily spending.

The experience is designed around guided reflection rather than scoring alone. Each round asks players to adjust their plan after a change in income or an unexpected event, then review the tradeoffs behind their choices.

## Experience

- Start a hosted or self-paced session.
- Allocate budget units across savings, commitments, and spending.
- Rebalance after income is reduced.
- Respond to an insurance event.
- Use a small income bonus and decide where it belongs.
- Review participant summaries and group patterns.
- Revisit saved local session history.
- Host a browser session and let participants join from other devices on the same running web server.

## Game Structure

Round 1 starts with 30 budget units. Players choose options across the three buckets while staying within the recommended bucket limits.

Round 2 reduces the available budget to 20 units. Players must review earlier choices and decide what to reduce.

The insurance event checks whether the player selected coverage. A missing insurance choice creates a one-unit penalty.

The final bonus adds two units. Players decide whether the extra room belongs in savings, commitments, or spending.

## Current Scope

The Flutter app contains the local session flow, simulation, comparison views, and saved history. The web app contains a standalone browser version of the budgeting game plus hosted browser sessions with join codes, a polling lobby, and participant result submission.

Flutter session and history data are stored locally. Web hosted sessions are kept by the running web server process, so they work for live facilitation while that process is active.
