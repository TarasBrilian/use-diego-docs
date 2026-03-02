# Deposit Flow

The deposit process is designed to be a one-time setup for the user. Once deposited, the protocol takes over the yield optimization.

## Sequence Diagram (Simplified)

1.  **Approval:** User approves `VaultManager` to spend their native USDC.
2.  **Deposit Call:** User calls `VaultManager.deposit(amount)`.
3.  **Share Issuance:** `VaultManager` computes and mints virtual shares based on the current exchange rate.
4.  **Yield Route:** `VaultManager` immediately pushes the USDC into the local Aave V3 market.
5.  **Confirmation:** The user now holds shares that represent a claim on the underlying assets + accrued yield across all chains.

## Technical Details

*   **Asset:** USDC
*   **Shares:** ERC20-compatible virtual units.
*   **Gas:** Single transaction on the user's chosen source chain.
