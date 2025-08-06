# BONKSwap AMM Integration

This package provides integration with the BONKSwap AMM (Automated Market Maker) for getting quotes and creating swap instructions.

## Installation

```bash
npm install
```

## Usage Examples

### Basic Quote Example

The `simple-quote-example.ts` file demonstrates how to use the `getQuote` method:

```typescript
import { BN } from "@coral-xyz/anchor";
import { PublicKey } from "@solana/web3.js";
import BONKSwapAMM, { QuoteParams } from "./amm";

// Initialize AMM instance
const poolAddress = new PublicKey("YOUR_POOL_ADDRESS");
const accountInfo = await connection.getAccountInfo(poolAddress);
const amm = new BONKSwapAMM(poolAddress, accountInfo);

// Create quote parameters
const quoteParams: QuoteParams = {
    sourceMint: amm.pool.tokenX,
    destinationMint: amm.pool.tokenY,
    amount: new BN(1000 * 1e6), // 1000 tokens with 6 decimals
    swapMode: "ExactIn"
};

// Get quote
const quote = amm.getQuote(quoteParams);

console.log("Output Amount:", quote.outAmount.toString());
console.log("Fee Amount:", quote.feeAmount.toString());
console.log("Price Impact:", quote.priceImpactPct + "%");
```

### Running the Examples

1. **Quote Examples**:
   ```bash
   # Get quotes for swaps
   npx ts-node example-get-quote.ts
   ```

2. **Swap Instructions Examples**:
   ```bash
   # Create swap transaction instructions
   npx ts-node create-swap-instructions.ts
   
   # Simple swap instructions example
   npx ts-node simple-swap-instructions.ts
   ```

3. **Using npm scripts**:
   ```bash
   npm run start          # Run quote example
   npm run swap-instructions  # Run full swap instructions example
   npm run simple-swap   # Run simple swap instructions example
   ```

## API Reference

### QuoteParams Interface

```typescript
interface QuoteParams {
    sourceMint: PublicKey;      // Token mint address you're swapping from
    destinationMint: PublicKey;  // Token mint address you're swapping to
    amount: BN;                 // Amount to swap (in smallest units)
    swapMode: SwapMode;         // "ExactIn" or "ExactOut"
}
```

### Quote Interface

```typescript
interface Quote {
    notEnoughLiquidity: boolean; // True if pool doesn't have enough liquidity
    inAmount: BN;               // Input amount
    outAmount: BN;              // Output amount after fees
    feeAmount: BN;              // Total fees charged
    feeMint: TokenMintAddress;  // Token mint for fees
    feePct: number;             // Fee percentage (0-1)
    priceImpactPct: number;     // Price impact percentage
}
```

### Key Methods

#### `getQuote(quoteParams: QuoteParams): Quote`

Gets a quote for a potential swap without executing it.

**Parameters:**
- `quoteParams`: Quote parameters including source/destination mints and amount

**Returns:**
- `Quote` object with swap details including output amount, fees, and price impact

#### `createSwapInstructions(swapParams: SwapParams): TransactionInstruction[]`

Creates transaction instructions for executing a swap.

**Parameters:**
- `swapParams`: Swap parameters including user accounts and amounts

**Returns:**
- Array of transaction instructions to execute the swap

### Swap Instructions Examples

The `createSwapInstructions` method generates transaction instructions that can be used to execute swaps on BONKSwap:

```typescript
// Create swap parameters
const swapParams: SwapParams = {
    sourceMint: amm.pool.tokenX, // BONK
    destinationMint: amm.pool.tokenY, // SOL
    userSourceTokenAccount: userBONKAccount,
    userDestinationTokenAccount: userSOLAccount,
    userTransferAuthority: userWallet.publicKey,
    inAmount: new BN(1000 * 1e5) // 1000 BONK tokens
};

// Generate swap instructions
const instructions = amm.createSwapInstructions(swapParams);

// Add to transaction
const transaction = new Transaction();
instructions.forEach(instruction => transaction.add(instruction));
```

## Real-World Usage

### 1. Get Quote for User Input

```typescript
async function getUserQuote(
    poolAddress: PublicKey,
    sourceMint: PublicKey,
    destinationMint: PublicKey,
    userAmount: string,
    decimals: number
) {
    const connection = new Connection("https://api.mainnet-beta.solana.com");
    const accountInfo = await connection.getAccountInfo(poolAddress);
    const amm = new BONKSwapAMM(poolAddress, accountInfo);
    
    const amount = new BN(parseFloat(userAmount) * Math.pow(10, decimals));
    
    const quoteParams: QuoteParams = {
        sourceMint,
        destinationMint,
        amount,
        swapMode: "ExactIn"
    };
    
    return amm.getQuote(quoteParams);
}
```

### 2. Check Liquidity Before Swap

```typescript
function checkSwapViability(quote: Quote) {
    if (quote.notEnoughLiquidity) {
        throw new Error("Insufficient liquidity for this swap");
    }
    
    if (quote.priceImpactPct > 5) {
        console.warn("High price impact:", quote.priceImpactPct + "%");
    }
    
    return {
        canSwap: true,
        outputAmount: quote.outAmount,
        fees: quote.feeAmount,
        priceImpact: quote.priceImpactPct
    };
}
```

### 3. Compare Multiple Pools

```typescript
async function findBestQuote(
    pools: PublicKey[],
    sourceMint: PublicKey,
    destinationMint: PublicKey,
    amount: BN
) {
    const quotes = await Promise.all(
        pools.map(async (poolAddress) => {
            const accountInfo = await connection.getAccountInfo(poolAddress);
            const amm = new BONKSwapAMM(poolAddress, accountInfo);
            
            const quote = amm.getQuote({
                sourceMint,
                destinationMint,
                amount,
                swapMode: "ExactIn"
            });
            
            return {
                poolAddress,
                quote,
                effectiveRate: quote.outAmount.mul(new BN(1e6)).div(amount)
            };
        })
    );
    
    return quotes
        .filter(q => !q.quote.notEnoughLiquidity)
        .sort((a, b) => b.effectiveRate.cmp(a.effectiveRate))[0];
}
```

## Error Handling

The AMM integration includes several error checks:

- **Insufficient Liquidity**: `quote.notEnoughLiquidity` will be `true`
- **Fee Exceeds Output**: Throws error if fees would exceed the output amount
- **Invalid Pool Data**: Throws error if pool account data is invalid

## Notes

- All amounts should be provided in the smallest units (e.g., lamports for SOL, smallest token units for SPL tokens)
- The `swapMode` parameter currently accepts any value but should be "ExactIn" or "ExactOut" for clarity
- Price impact is calculated as a percentage and can be used to warn users about large trades
- Fees are automatically calculated and include LP fees, buyback fees, project fees, and referrer fees 