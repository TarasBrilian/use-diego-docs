# CCIPReceiver

The `CCIPReceiver` is a specialized contract that handles all incoming cross-chain traffic for the Use Diego protocol.

## Integration Details

*   **Inherits:** `CCIPReceiver` (Chainlink).
*   **Router:** Communicates only with the official CCIP Router for the respective network.

## Core Logic: `_ccipReceive`

When a message is received:
1.  **Sender Verification:** The contract checks `any2EVMMessage.sender` against the list of authorized `VaultManager` addresses on known chains.
2.  **Token Extraction:** It extracts the USDC sent along with the message.
3.  **Autonomous Supply:** It automatically calls `supply()` on the local Aave V3 instance.
4.  **Accounting:** It notifies the local `VaultManager` of the new balance to update global allocation state.
