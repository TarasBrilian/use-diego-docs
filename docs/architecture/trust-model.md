# Trust Model

Use Diego implements a "Layered Trust" model. We prioritize non-custodial safety while acknowledging the centralization tradeoffs necessary for efficiency in a hackathon context.

## Security Guarantees

*   **Non-Custodial:** User funds are always held in audited smart contracts (`VaultManager`) or established DeFi protocols (Aave V3). Neither the CRE nor the protocol team can withdraw user funds to private wallets.
*   **Automation-Triggered:** Execution rights for rebalancing are delegated to Chainlink Automation nodes. The CRE cannot trigger a rebalance directly.

## Trust Assumptions (Centralization Tradeoffs)

*   **Emergency Pause:** The CRE has the authority to broadcast a "Pause" signal across all chains via CCIP if it detects extreme market anomalies (e.g., >50% yield crash in 1 hour).
*   **Contract Upgradability:** During the early phase, contracts may be governed by a team-controlled Multisig to allow for rapid bug fixes.

## Risk Mitigation Summary

| Risk | Mitigation |
| :--- | :--- |
| **Private Key Exposure** | Not applicable; no private keys manage funds after deposit. |
| **Automation Failure** | Fail-safe: Funds remain in the last high-yield vault. |
| **Bridge Exploits** | Use of Chainlink CCIP and its built-in Risk Management Network. |
