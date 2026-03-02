# Chainlink Automation

Chainlink Automation serves as the trustless trigger layer, bridging the gap between off-chain intelligence (CRE) and on-chain execution.

## Logic Implementation

The `VaultManager.sol` implements the `checkUpkeep` and `performUpkeep` functions to integrate with the Chainlink Automation network.

### checkUpkeep Logic (Off-Chain Execution)
Automation nodes call `checkUpkeep` continuously in a view-only context. This prevents gas waste while maintaining high responsiveness.

```solidity
    function checkUpkeep(
        bytes calldata
    )
        external
        view
        override
        returns (bool upkeepNeeded, bytes memory performData)
    {
        if (paused) return (false, "");
        if (
            lastRebalanceTimestamp != 0 &&
            block.timestamp < lastRebalanceTimestamp + REBALANCE_COOLDOWN
        ) return (false, "");

        RebalanceOpportunity memory opp = _findBestOpportunity();
        if (!opp.exists) return (false, "");

        performData = abi.encode(
            opp.targetChain,
            opp.transferAmount,
            opp.delta
        );
        upkeepNeeded = true;
    }
```

### performUpkeep Logic (On-Chain Execution)
When `upkeepNeeded` returns true, the node submits a transaction to `performUpkeep`.

```solidity
    function performUpkeep(
        bytes calldata performData
    ) external override onlyAutomation nonReentrant whenNotPaused {
        (uint64 targetChain, uint256 transferAmount, ) = abi.decode(
            performData,
            (uint64, uint256, uint256)
        );

        if (
            lastRebalanceTimestamp != 0 &&
            block.timestamp < lastRebalanceTimestamp + REBALANCE_COOLDOWN
        ) revert CooldownActive(lastRebalanceTimestamp + REBALANCE_COOLDOWN);

        uint256 currentLocalRate = aave.getSupplyAPY();
        ChainYieldData memory targetData = chainYieldData[targetChain];

        if (targetData.supplyRate <= currentLocalRate + YIELD_DELTA_THRESHOLD)
            revert YieldDeltaTooLow(
                targetData.supplyRate > currentLocalRate
                    ? targetData.supplyRate - currentLocalRate
                    : 0,
                YIELD_DELTA_THRESHOLD
            );

        _syncTotalAssets();
        uint256 currentBalance = aave.getUserSupplyBalance(address(this));
        if (transferAmount > currentBalance) transferAmount = currentBalance;
        if (transferAmount < MIN_TRANSFER_AMOUNT) revert TransferAmountTooLow();

        lastRebalanceTimestamp = block.timestamp;
        totalAssets -= transferAmount;

        aave.withdrawByAmount(transferAmount);

        bytes32 messageId = _sendCCIP(targetChain, transferAmount);

        emit RebalanceTriggered(targetChain, transferAmount, messageId);
    }
```

## Operational Safety

*   **Idempotency:** Once a rebalance starts, the `lastRebalance` timestamp is updated, causing `checkUpkeep` to immediately return `false` for the next 1 hour (cooldown).
*   **Forwarder Security:** The `performUpkeep` function is locked to the specific Automation Forwarder address to prevent external actors from triggering rebalances.
*   **LINK Funding:** The `VaultManager` must maintain a balance of LINK to pay for execution fees.
