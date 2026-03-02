# Emergency Mechanism

Use Diego includes a global "Emergency Pause" mechanism to protect user funds in the event of extreme market volatility or protocol anomalies.

## Triggering the Pause

The Intelligence Layer (CRE) monitors for anomalies such as:
*   A yield drop >50% within 1 hour on any chain.
*   Unexpectedly high bridge costs (> $200).
*   Detected flaws in underlying yield sources (Aave V3).

If an anomaly is detected, the CRE broadcasts a "Pause" signal to all `VaultManager` instances via a high-priority CCIP message.

## Effects of a Pause

When a vault is paused:
1.  **Deposits:** Disabled.
2.  **Rebalances:** Automation `checkUpkeep` will immediately return `false`.
3.  **Withdrawals:** Standard withdrawals are paused, but a specialized "Emergency Withdrawal" remains available for users to redeem their proportionate share of liquid assets.

## Recovery

Resuming the protocol requires a manual "Unpause" transaction signed by the protocol's Governance Multisig after the anomaly has been investigated and resolved.
