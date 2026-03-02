# Withdrawal Flow

Users have the freedom to withdraw their funds at any time from any supported chain.

## Scenarios

### 1. Local Withdrawal (Fast)
If the user requests a withdrawal and the `VaultManager` has sufficient USDC in the local Aave pool, the funds are redeemed and returned to the user instantly in a single transaction.

### 2. Cross-Chain Withdrawal (Slow)
If the majority of the vault's assets are parked on a different chain:
1.  User initiates withdrawal.
2.  `VaultManager` detects insufficient local liquidity.
3.  A CCIP message is sent to the chain holding the most liquidity.
4.  Funds are withdrawn from Aave on the remote chain and bridged back to the user's chain.
5.  User receives funds (estimated 2-5 min delay).

## User Expectation

Developers should always communicate the potential cross-chain delay to users during the withdrawal process if local liquidity is low.
