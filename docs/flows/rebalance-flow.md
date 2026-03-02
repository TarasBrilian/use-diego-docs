# Rebalance Flow

Rebalancing is the core value proposition of Use Diego. It moves funds from lower-yield environments to higher ones autonomously.

## The On-Chain Sequence

| Step | Actor | Action |
| :--- | :--- | :--- |
| 1 | **Chainlink Automation** | Calls `checkUpkeep()` on `VaultManager`. |
| 2 | **VaultManager** | Reads and, confirms `delta > threshold`, returns `true`. |
| 3 | **Chainlink Automation** | Calls `performUpkeep()` with `performData` (target chain + amount). |
| 4 | **VaultManager** | Withdraws USDC from the local Aave V3 market. |
| 5 | **VaultManager** | Approves CCIP Router and calls `ccipSend()`. |
| 6 | **Chainlink CCIP** | Bridges USDC and the rebalance signal to the target chain (2-5 min). |
| 7 | **CCIPReceiver** | Validates message, receives USDC, and deposits into target chain Aave. |
| 8 | **VaultManager** | Updates accounting and sets a cooldown timestamp. |

## Why it's Efficient

The rebalancing logic is executed only when the **Net Yield** covers the costs, meaning the protocol never rebalances for a loss.
