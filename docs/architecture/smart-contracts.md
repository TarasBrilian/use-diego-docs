# Smart Contracts

The execution layer of Use Diego comprises three main smart contracts deployed on every supported network (Arbitrum, Base, etc.).

## 1. VaultManager.sol

The core contract of the protocol. It handles:
*   **User Deposits/Withdrawals:** Accepts USDC from users and issues virtual shares.
*   **Yield Source Integration:** Managed interactions with Aave V3.
*   **Automation Compatibility:** Implements `AutomationCompatibleInterface` (`checkUpkeep` and `performUpkeep`).
*   **Rebalance Execution:** Coordinates withdrawal from local yield sources and initiates CCIP transfers to target chains.

## 2. CCIPReceiver.sol

A dedicated entry point for all incoming cross-chain messages.
*   **Message Validation:** Validates that incoming messages are from authorized `VaultManager` instances on other chains.
*   **Token Handling:** Receives USDC bridged via CCIP.
*   **Automatic Deployment:** Once tokens land, it immediately deposits them into the local yield source (Aave).
