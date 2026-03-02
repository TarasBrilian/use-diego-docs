# CRE Workflow

The Custom Runtime Engine (CRE) is the "brain" of Use Diego. It runs a continuous cycle every 60 minutes to ensure the protocol is always operating with the most recent market data.

## The Cycle

### Step 1: OnChainRead
The CRE fetches `liquidityRate` and `utilizationRate` from the Aave V3 DataProvider across all supported L2s (Arbitrum, Base, etc.) and Ethereum Mainnet (for reference).

### Step 2: Net Yield Computation
The CRE transforms raw APY into "Net Yield" by applying a cost model:

```text
NetYield = GrossAPY - BridgeCost - GasCost - Slippage
```
*   **BridgeCost:** Real-time fees from `ccipRouter.getFee()`.
*   **GasCost:** Estimated execution cost on target chains.
*   **Slippage:** Estimated impact of moving large liquidity blocks.

### Step 3: Decision Logic
A rebalance is flagged **only if**:
1.  **Yield Delta > 2%:** The net improvement in yield must be significant.
2.  **Bridge Cost < $50:** (Configurable) Protection against high volatility in L1/L2 gas prices during congestion.

### Step 4: Automation Pickup
Chainlink Automation nodes detect the state change and trigger the on-chain rebalancing process.
