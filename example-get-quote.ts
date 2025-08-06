import { Connection, PublicKey } from "@solana/web3.js";
import { BN } from "@coral-xyz/anchor";
import BONKSwapAMM, { QuoteParams } from "./amm";

// Example script demonstrating how to use getQuote
async function exampleGetQuote() {
    // Initialize connection to Solana
    const connection = new Connection("https://api.mainnet-beta.solana.com", "confirmed");

    // Example pool address BONK/SOL (you would replace this with an actual BONKSwap pool address)
    const poolAddress = new PublicKey("GBmzQL7BTKwSV9Qg7h5iXQad1q61xwMSzMpdbBkCyo2p");
    
    try {
        // Fetch the pool account info
        const accountInfo = await connection.getAccountInfo(poolAddress);
        
        if (!accountInfo) {
            throw new Error("Pool account not found");
        }

        // Initialize the BONKSwap AMM instance
        const amm = new BONKSwapAMM(poolAddress, accountInfo);
        
        console.log("Pool initialized successfully");
        console.log("Token X:", amm.pool.tokenX.toString());
        console.log("Token Y:", amm.pool.tokenY.toString());
        console.log("Token X Reserve:", amm.pool.tokenXReserve.v.toString());
        console.log("Token Y Reserve:", amm.pool.tokenYReserve.v.toString());

        // Example 1: Get quote for swapping 1000 tokens (assuming 6 decimals)
        const swapAmount = new BN(1000 * 1e6); // 1000 tokens with 6 decimals
        
        const quoteParams: QuoteParams = {
            sourceMint: amm.pool.tokenX, // Swapping from token X
            destinationMint: amm.pool.tokenY, // To token Y
            amount: swapAmount,
            swapMode: "ExactIn" // or "ExactOut" depending on your needs
        };

        console.log("\n=== Quote Request ===");
        console.log("Source Mint:", quoteParams.sourceMint.toString());
        console.log("Destination Mint:", quoteParams.destinationMint.toString());
        console.log("Amount:", swapAmount.toString());

        // Get the quote
        const quote = amm.getQuote(quoteParams);

        console.log("\n=== Quote Result ===");
        console.log("Not Enough Liquidity:", quote.notEnoughLiquidity);
        console.log("Input Amount:", quote.inAmount.toString());
        console.log("Output Amount:", quote.outAmount.toString());
        console.log("Fee Amount:", quote.feeAmount.toString());
        console.log("Fee Mint:", quote.feeMint.toString());
        console.log("Fee Percentage:", (quote.feePct * 100).toFixed(4) + "%");
        console.log("Price Impact:", quote.priceImpactPct.toFixed(4) + "%");

        // Example 2: Get quote for the reverse swap (Y to X)
        const reverseQuoteParams: QuoteParams = {
            sourceMint: amm.pool.tokenY,
            destinationMint: amm.pool.tokenX,
            amount: swapAmount,
            swapMode: "ExactIn"
        };

        console.log("\n=== Reverse Quote Request ===");
        console.log("Source Mint:", reverseQuoteParams.sourceMint.toString());
        console.log("Destination Mint:", reverseQuoteParams.destinationMint.toString());
        console.log("Amount:", swapAmount.toString());

        const reverseQuote = amm.getQuote(reverseQuoteParams);

        console.log("\n=== Reverse Quote Result ===");
        console.log("Not Enough Liquidity:", reverseQuote.notEnoughLiquidity);
        console.log("Input Amount:", reverseQuote.inAmount.toString());
        console.log("Output Amount:", reverseQuote.outAmount.toString());
        console.log("Fee Amount:", reverseQuote.feeAmount.toString());
        console.log("Fee Percentage:", (reverseQuote.feePct * 100).toFixed(4) + "%");
        console.log("Price Impact:", reverseQuote.priceImpactPct.toFixed(4) + "%");

        // Example 3: Test with a very large amount to see liquidity check
        const largeAmount = new BN(1000000 * 1e6); // 1M tokens
        
        const largeQuoteParams: QuoteParams = {
            sourceMint: amm.pool.tokenX,
            destinationMint: amm.pool.tokenY,
            amount: largeAmount,
            swapMode: "ExactIn"
        };

        console.log("\n=== Large Amount Quote Request ===");
        console.log("Amount:", largeAmount.toString());

        const largeQuote = amm.getQuote(largeQuoteParams);

        console.log("\n=== Large Amount Quote Result ===");
        console.log("Not Enough Liquidity:", largeQuote.notEnoughLiquidity);
        if (largeQuote.notEnoughLiquidity) {
            console.log("❌ Insufficient liquidity for this swap");
        } else {
            console.log("✅ Sufficient liquidity available");
            console.log("Output Amount:", largeQuote.outAmount.toString());
            console.log("Price Impact:", largeQuote.priceImpactPct.toFixed(4) + "%");
        }

    } catch (error) {
        console.error("Error in example:", error);
    }
}

// Example of how to use with real token addresses
async function exampleWithRealTokens() {
    const connection = new Connection("https://api.mainnet-beta.solana.com", "confirmed");
    
    // Example: BONK token mint address (replace with actual)
    const BONK_MINT = new PublicKey("DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263");
    
    // Example: USDC token mint address
    const USDC_MINT = new PublicKey("EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v");
    
    // Example pool address (you would need to find an actual BONKSwap pool for BONK/USDC)
    const poolAddress = new PublicKey("YOUR_BONK_USDC_POOL_ADDRESS");
    
    try {
        const accountInfo = await connection.getAccountInfo(poolAddress);
        if (!accountInfo) {
            throw new Error("Pool account not found");
        }

        const amm = new BONKSwapAMM(poolAddress, accountInfo);
        
        // Swap 1000 BONK tokens
        const bonkAmount = new BN(1000 * 1e5); // BONK has 5 decimals
        
        const quoteParams: QuoteParams = {
            sourceMint: BONK_MINT,
            destinationMint: USDC_MINT,
            amount: bonkAmount,
            swapMode: "ExactIn"
        };

        const quote = amm.getQuote(quoteParams);
        
        console.log("BONK -> USDC Quote:");
        console.log("Input:", (bonkAmount.toNumber() / 1e5) + " BONK");
        console.log("Output:", (quote.outAmount.toNumber() / 1e6) + " USDC");
        console.log("Fee:", (quote.feeAmount.toNumber() / 1e6) + " USDC");
        console.log("Price Impact:", quote.priceImpactPct.toFixed(4) + "%");
        
    } catch (error) {
        console.error("Error:", error);
    }
}

// Run the examples
if (require.main === module) {
    console.log("Running BONKSwap AMM Quote Examples...\n");
    
    // Note: You'll need to replace "YOUR_POOL_ADDRESS_HERE" with an actual pool address
    // to run this example successfully
    exampleGetQuote().then(() => {
        console.log("\nExample completed!");
    }).catch(console.error);
}

export { exampleGetQuote, exampleWithRealTokens }; 