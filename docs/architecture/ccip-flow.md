# CCIP Flow

Use Diego leverages Chainlink Cross-Chain Interoperability Protocol (CCIP) for secure, reliable token transfers and instruction passing between L2 networks.

## Cross-Chain Transaction Sequence

The rebalancing flow uses CCIP's "Programmable Token Transfer" capability (Tokens + Data).

### 1. Source Chain (Withdrawal)
*   `VaultManager` withdraws USDC from Aave V3.
*   `VaultManager` approves the CCIP Router.
*   `VaultManager` calls `ccipSend()` with the target chain selector, token amount, and a payload specifying the deposit intent.

### 2. The Chainlink CCIP Network
*   CCIP nodes monitor the source chain event.
*   The Risk Management Network verifies the message validity.
*   The transaction is finalized on the target chain (estimated 2-5 minutes).

### 3. Target Chain (Landing)
*   The `CCIPReceiver` contract on the target chain receives the callback from the Router.
*   It validates the sender (must be the `VaultManager` from the source chain).
*   It receives the USDC and immediately calls `IAaveV3.supply()`.
*   The system updates local accounting to reflect the new allocation.

## Reliability Mechanisms

*   **Fixed Fee Payment:** Fees are paid in LINK from the `VaultManager` balance on the source chain.
*   **Retry Logic:** CCIP handles network-level retries.
*   **Status Tracking:** The `messageId` is emitted in events, allowing the dashboard to link directly to the CCIP Explorer.
