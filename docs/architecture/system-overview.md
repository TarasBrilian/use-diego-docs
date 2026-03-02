# System Overview

Use Diego operates through a sophisticated three-layer architecture designed to separate intelligence, triggering, and execution. This separation ensures security, gas efficiency, and architectural clarity.

## The Pillars

| Layer | Component | Responsibility |
| :--- | :--- | :--- |
| **Trigger** | Chainlink Automation | Monitoring on-chain conditions via `checkUpkeep` and triggering rebalances via `performUpkeep`. |
| **Execution** | Smart Contracts | Holding user funds, executing deposits/withdrawals in underlying protocols (Aave), and bridging via CCIP. |

## Architectural Flow

1.  **Intelligence Layer (Off-Chain):** The CRE runs hourly cycles to fetch raw market data, compute potential returns across chains, and sign the latest state.
2.  **Trigger Layer (Hybrid):** Chainlink Automation nodes observe the `VaultManager`. When the signed data Indicates a profitable rebalance opportunity (delta > threshold), the nodes trigger the execution.
3.  **Execution Layer (On-Chain):** The `VaultManager` receives the trigger, validates it, and initiates the fund movement via Chainlink CCIP.
