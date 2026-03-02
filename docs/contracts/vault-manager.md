# VaultManager

The `VaultManager` is the primary interface for users and the central hub for the protocol's liquidity.

## Key Functions

### `deposit(uint256 amount)`
*   **Purpose:** Allows users to deposit USDC.
*   **Mechanism:** Transfers USDC from the user, mints virtual shares, and immediately supplies the USDC to the local Aave V3 market.

### `withdraw(uint256 shares)`
*   **Purpose:** Allows users to redeem shares for USDC.
*   **Mechanism:** Withdraws USDC from Aave V3. If local liquidity is insufficient, it triggers a CCIP request to pull funds from other chains (cross-chain withdrawal).

### `rebalance(uint256 targetChain, uint256 amount)`
*   **Access:** Internal (called by `performUpkeep`).
*   **Mechanism:** Withdraws the specified amount from Aave, approves the CCIP Router, and calls `ccipSend`.

## State Variables

*   **`totalShares`:** The total virtual supply issued by the vault.
*   **`localAllocation`:** Tracks the amount of USDC currently held in the local Aave pool.
*   **`lastRebalance`:** Timestamp of the last successful rebalance (used for cooldowns).
