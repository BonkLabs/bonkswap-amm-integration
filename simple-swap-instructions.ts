import { Connection, PublicKey, Keypair } from "@solana/web3.js";
import { BN } from "@coral-xyz/anchor";
import { getAssociatedTokenAddress } from "@solana/spl-token";
import BONKSwapAMM, { SwapParams } from "./amm";

// Simple example demonstrating createSwapInstructions
async function simpleSwapInstructionsExample() {
    console.log("=== Simple BONKSwap AMM Swap Instructions Example ===\n");

    // Initialize connection and pool
    const connection = new Connection("https://api.mainnet-beta.solana.com", "confirmed");
    const poolAddress = new PublicKey("GBmzQL7BTKwSV9Qg7h5iXQad1q61xwMSzMpdbBkCyo2p");
    
    try {
        // Get pool account info
        const accountInfo = await connection.getAccountInfo(poolAddress);
        if (!accountInfo) {
            throw new Error("Pool account not found");
        }

        // Initialize AMM
        const amm = new BONKSwapAMM(poolAddress, accountInfo);
        console.log("✅ AMM initialized for pool:", poolAddress.toString());

        // Create example user wallet
        const userWallet = Keypair.generate();
        console.log("User wallet:", userWallet.publicKey.toString());

        // Get user token accounts
        const userBONKAccount = await getAssociatedTokenAddress(amm.pool.tokenX, userWallet.publicKey);
        const userSOLAccount = await getAssociatedTokenAddress(amm.pool.tokenY, userWallet.publicKey);

        // Create swap parameters for BONK → SOL
        const swapParams: SwapParams = {
            sourceMint: amm.pool.tokenX, // BONK
            destinationMint: amm.pool.tokenY, // SOL
            userSourceTokenAccount: userBONKAccount,
            userDestinationTokenAccount: userSOLAccount,
            userTransferAuthority: userWallet.publicKey,
            inAmount: new BN(1000 * 1e5) // 1000 BONK tokens
        };

        console.log("\n🔄 Creating swap instructions for 1000 BONK → SOL");
        console.log("Source:", swapParams.sourceMint.toString());
        console.log("Destination:", swapParams.destinationMint.toString());
        console.log("Amount:", swapParams.inAmount.toString());

        // Create the swap instructions
        const instructions = amm.createSwapInstructions(swapParams);

        console.log("\n✅ Successfully created swap instructions!");
        console.log("Number of instructions:", instructions.length);
        console.log("Instruction program ID:", instructions[0]?.programId.toString());
        console.log("Instruction data size:", instructions[0]?.data.length, "bytes");
        console.log("Number of accounts:", instructions[0]?.keys.length);

        // Show the accounts involved
        console.log("\n📋 Accounts involved in the swap:");
        instructions[0]?.keys.forEach((key, index) => {
            const role = key.isSigner ? "Signer" : "Non-signer";
            const access = key.isWritable ? "Writable" : "Read-only";
            console.log(`${index + 1}. ${key.pubkey.toString()} (${role}, ${access})`);
        });

        console.log("\n🎯 Ready to execute swap!");
        console.log("To complete the swap, you would need to:");
        console.log("1. Add a recent blockhash to the transaction");
        console.log("2. Sign the transaction with the user wallet");
        console.log("3. Send the transaction to the network");
        console.log("4. Ensure the user has sufficient BONK tokens and SOL for fees");

    } catch (error) {
        console.error("❌ Error:", error);
    }
}

// Example of creating instructions for different amounts
async function differentAmountsExample() {
    console.log("\n=== Different Amount Examples ===\n");

    const connection = new Connection("https://api.mainnet-beta.solana.com", "confirmed");
    const poolAddress = new PublicKey("GBmzQL7BTKwSV9Qg7h5iXQad1q61xwMSzMpdbBkCyo2p");
    
    try {
        const accountInfo = await connection.getAccountInfo(poolAddress);
        if (!accountInfo) {
            throw new Error("Pool account not found");
        }

        const amm = new BONKSwapAMM(poolAddress, accountInfo);
        const userWallet = Keypair.generate();
        const userBONKAccount = await getAssociatedTokenAddress(amm.pool.tokenX, userWallet.publicKey);
        const userSOLAccount = await getAssociatedTokenAddress(amm.pool.tokenY, userWallet.publicKey);

        // Test different amounts
        const amounts = [
            { name: "Small", amount: new BN(100 * 1e5), description: "100 BONK" },
            { name: "Medium", amount: new BN(10000 * 1e5), description: "10,000 BONK" },
            { name: "Large", amount: new BN(100000 * 1e5), description: "100,000 BONK" }
        ];

        for (const { name, amount, description } of amounts) {
            const swapParams: SwapParams = {
                sourceMint: amm.pool.tokenX,
                destinationMint: amm.pool.tokenY,
                userSourceTokenAccount: userBONKAccount,
                userDestinationTokenAccount: userSOLAccount,
                userTransferAuthority: userWallet.publicKey,
                inAmount: amount
            };

            const instructions = amm.createSwapInstructions(swapParams);
            console.log(`${name} swap (${description}):`);
            console.log(`  - Instructions: ${instructions.length}`);
            console.log(`  - Data size: ${instructions[0]?.data.length} bytes`);
            console.log(`  - Accounts: ${instructions[0]?.keys.length}`);
            console.log("");
        }

    } catch (error) {
        console.error("❌ Error:", error);
    }
}

// Run the examples
if (require.main === module) {
    console.log("Running Simple BONKSwap AMM Swap Instructions Examples...\n");
    
    simpleSwapInstructionsExample()
        .then(() => differentAmountsExample())
        .then(() => {
            console.log("🎉 Simple examples completed successfully!");
        })
        .catch(console.error);
}

export { simpleSwapInstructionsExample, differentAmountsExample }; 