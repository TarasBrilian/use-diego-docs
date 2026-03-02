# Introduction

Use Diego — CrossYield Vault is a cross-chain yield optimizer that automates stablecoin management across multiple L2 networks. By orchestrating Chainlink CCIP and Chainlink Automation, it ensures users always capture the highest available yield without manual intervention.

## Problem Statement

Current DeFi yield landscapes suffer from several inefficiencies:

*   **Yield Fragmentation:** High-yield opportunities are spread across isolated chains (e.g., Aave on Arbitrum vs. Base), making it difficult for users to track and exploit them.
*   **Manual Rebalancing Complexity:** Bridging funds manually involves multiple steps (approve, bridge, wait, deposit), high gas costs, and the risk of significant slippage.
*   **Opportunity Cost:** Because rebalancing is slow and manual, users often leave funds in low-yield environments, losing out on optimized returns.

## Value Proposition

Use Diego simplifies the yield farming experience to a "deposit once" model:

*   **Deposit Once:** Users deposit USDC on their preferred chain. The system handles all subsequent movements.
*   **Automatic Optimization:** The protocol continuously monitors yield differentials across Arbitrum, Base, and other supported chains.
*   **Net Yield Computation:** Unlike simple aggregators, Use Diego calculates **Net Yield** (Gross APY - Bridge fees - Gas costs - Slippage) before triggering any rebalance.
*   **Non-Custodial Automation:** Funds are held in audited smart contracts. Rebalancing is triggered trustlessly by Chainlink Automation based on signed data from the Intelligence Layer.
