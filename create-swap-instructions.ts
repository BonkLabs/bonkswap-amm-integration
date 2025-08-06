import { Connection, PublicKey, Keypair, Transaction } from "@solana/web3.js";
import { BN } from "@coral-xyz/anchor";
import { TOKEN_PROGRAM_ID, ASSOCIATED_TOKEN_PROGRAM_ID, getAssociatedTokenAddress } from "@solana/spl-token";
import BONKSwapAMM, { SwapParams } from "./amm";

// Example script demonstrating how to create swap instructions
async function createSwapInstructionsExample() {
    console.log("=== BONKSwap AMM Create Swap Instructions Example ===\n");

    // Initialize connection to Solana
    const connection = new Connection("https://api.mainnet-beta.solana.com", "confirmed");

    // Example pool address (BONK/SOL pool)
    const poolAddress = new PublicKey("GBmzQL7BTKwSV9Qg7h5iXQad1q61xwMSzMpdbBkCyo2p");
    
    try {
        // Fetch the pool account info
        const accountInfo = await connection.getAccountInfo(poolAddress);
        
        if (!accountInfo) {
            throw new Error("Pool account not found");
        }

        // Initialize the BONKSwap AMM instance
        const amm = new BONKSwapAMM(poolAddress, accountInfo);
        
        console.log("✅ AMM instance created successfully");
        console.log("Pool Address:", poolAddress.toString());
        console.log("Token X (BONK):", amm.pool.tokenX.toString());
        console.log("Token Y (SOL):", amm.pool.tokenY.toString());

        // Example user wallet (in real usage, this would be the actual user's wallet)
        const userWallet = Keypair.generate();
        console.log("User Wallet:", userWallet.publicKey.toString());

        // Example: Swap 1000 BONK tokens (with 5 decimals)
        const swapAmount = new BN(1000 * 1e5); // 1000 BONK tokens
        
        // Get user's token accounts (in real usage, these would be actual user accounts)
        const userBONKAccount = await getAssociatedTokenAddress(
            amm.pool.tokenX, // BONK mint
            userWallet.publicKey
        );
        
        const userSOLAccount = await getAssociatedTokenAddress(
            amm.pool.tokenY, // SOL mint (wrapped SOL)
            userWallet.publicKey
        );

        console.log("\n📋 User Token Accounts:");
        console.log("BONK Account:", userBONKAccount.toString());
        console.log("SOL Account:", userSOLAccount.toString());

        // Create swap parameters
        const swapParams: SwapParams = {
            sourceMint: amm.pool.tokenX, // BONK
            destinationMint: amm.pool.tokenY, // SOL
            userSourceTokenAccount: userBONKAccount,
            userDestinationTokenAccount: userSOLAccount,
            userTransferAuthority: userWallet.publicKey,
            inAmount: swapAmount
        };

        console.log("\n🔄 Swap Parameters:");
        console.log("Source Mint (BONK):", swapParams.sourceMint.toString());
        console.log("Destination Mint (SOL):", swapParams.destinationMint.toString());
        console.log("User Source Account:", swapParams.userSourceTokenAccount.toString());
        console.log("User Destination Account:", swapParams.userDestinationTokenAccount.toString());
        console.log("User Transfer Authority:", swapParams.userTransferAuthority.toString());
        console.log("Amount:", swapParams.inAmount.toString());

        // Create swap instructions
        const swapInstructions = amm.createSwapInstructions(swapParams);

        console.log("\n📝 Generated Swap Instructions:");
        console.log("Number of instructions:", swapInstructions.length);
        
        // Display instruction details
        swapInstructions.forEach((instruction, index) => {
            console.log(`\nInstruction ${index + 1}:`);
            console.log("- Program ID:", instruction.programId.toString());
            console.log("- Keys:", instruction.keys.length, "accounts");
            console.log("- Data length:", instruction.data.length, "bytes");
            
            // Show the accounts involved
            instruction.keys.forEach((key, keyIndex) => {
                console.log(`  Account ${keyIndex}: ${key.pubkey.toString()} (${key.isSigner ? 'Signer' : 'Non-signer'}, ${key.isWritable ? 'Writable' : 'Read-only'})`);
            });
        });

        // Example: Create a complete transaction
        console.log("\n🔧 Creating Complete Transaction:");
        
        const transaction = new Transaction();
        
        // Add all swap instructions to the transaction
        swapInstructions.forEach((instruction, index) => {
            transaction.add(instruction);
            console.log(`Added instruction ${index + 1} to transaction`);
        });

        console.log("Transaction created with", transaction.instructions.length, "instructions");
        console.log("Transaction size:", transaction.serialize({ requireAllSignatures: false }).length, "bytes");

        // Example: Simulate the transaction (would require actual accounts with funds)
        console.log("\n⚠️  Note: To actually execute this transaction, you would need:");
        console.log("1. User wallet with sufficient BONK tokens");
        console.log("2. Associated token accounts created");
        console.log("3. Proper transaction signing");
        console.log("4. Network fees (SOL)");

    } catch (error) {
        console.error("❌ Error:", error);
    }
}

// Example of creating swap instructions for different scenarios
async function createMultipleSwapScenarios() {
    console.log("\n=== Multiple Swap Scenarios ===\n");

    const connection = new Connection("https://api.mainnet-beta.solana.com", "confirmed");
    const poolAddress = new PublicKey("GBmzQL7BTKwSV9Qg7h5iXQad1q61xwMSzMpdbBkCyo2p");
    
    try {
        const accountInfo = await connection.getAccountInfo(poolAddress);
        if (!accountInfo) {
            throw new Error("Pool account not found");
        }

        const amm = new BONKSwapAMM(poolAddress, accountInfo);
        const userWallet = Keypair.generate();

        // Scenario 1: BONK to SOL swap
        console.log("📊 Scenario 1: BONK → SOL");
        const bonkToSolParams: SwapParams = {
            sourceMint: amm.pool.tokenX, // BONK
            destinationMint: amm.pool.tokenY, // SOL
            userSourceTokenAccount: await getAssociatedTokenAddress(amm.pool.tokenX, userWallet.publicKey),
            userDestinationTokenAccount: await getAssociatedTokenAddress(amm.pool.tokenY, userWallet.publicKey),
            userTransferAuthority: userWallet.publicKey,
            inAmount: new BN(1000 * 1e5) // 1000 BONK
        };

        const bonkToSolInstructions = amm.createSwapInstructions(bonkToSolParams);
        console.log("✅ Created", bonkToSolInstructions.length, "instructions for BONK → SOL");

        // Scenario 2: SOL to BONK swap
        console.log("\n📊 Scenario 2: SOL → BONK");
        const solToBonkParams: SwapParams = {
            sourceMint: amm.pool.tokenY, // SOL
            destinationMint: amm.pool.tokenX, // BONK
            userSourceTokenAccount: await getAssociatedTokenAddress(amm.pool.tokenY, userWallet.publicKey),
            userDestinationTokenAccount: await getAssociatedTokenAddress(amm.pool.tokenX, userWallet.publicKey),
            userTransferAuthority: userWallet.publicKey,
            inAmount: new BN(1 * 1e9) // 1 SOL (9 decimals)
        };

        const solToBonkInstructions = amm.createSwapInstructions(solToBonkParams);
        console.log("✅ Created", solToBonkInstructions.length, "instructions for SOL → BONK");

        // Scenario 3: Large amount swap
        console.log("\n📊 Scenario 3: Large BONK → SOL swap");
        const largeSwapParams: SwapParams = {
            sourceMint: amm.pool.tokenX, // BONK
            destinationMint: amm.pool.tokenY, // SOL
            userSourceTokenAccount: await getAssociatedTokenAddress(amm.pool.tokenX, userWallet.publicKey),
            userDestinationTokenAccount: await getAssociatedTokenAddress(amm.pool.tokenY, userWallet.publicKey),
            userTransferAuthority: userWallet.publicKey,
            inAmount: new BN(100000 * 1e5) // 100,000 BONK
        };

        const largeSwapInstructions = amm.createSwapInstructions(largeSwapParams);
        console.log("✅ Created", largeSwapInstructions.length, "instructions for large BONK → SOL");

        // Compare instruction sizes
        console.log("\n📏 Instruction Size Comparison:");
        if (bonkToSolInstructions.length > 0 && bonkToSolInstructions[0]) {
            console.log("BONK → SOL:", bonkToSolInstructions[0].data.length, "bytes");
        }
        if (solToBonkInstructions.length > 0 && solToBonkInstructions[0]) {
            console.log("SOL → BONK:", solToBonkInstructions[0].data.length, "bytes");
        }
        if (largeSwapInstructions.length > 0 && largeSwapInstructions[0]) {
            console.log("Large BONK → SOL:", largeSwapInstructions[0].data.length, "bytes");
        }

    } catch (error) {
        console.error("❌ Error in scenarios:", error);
    }
}

// Example of how to integrate with a real wallet
async function realWorldIntegrationExample() {
    console.log("\n=== Real-World Integration Example ===\n");

    // This shows how you would integrate with a real wallet and execute swaps
    async function executeSwapWithWallet(
        userWallet: Keypair,
        poolAddress: PublicKey,
        sourceMint: PublicKey,
        destinationMint: PublicKey,
        amount: BN
    ) {
        const connection = new Connection("https://api.mainnet-beta.solana.com", "confirmed");
        
        // 1. Get pool account info
        const accountInfo = await connection.getAccountInfo(poolAddress);
        if (!accountInfo) {
            throw new Error("Pool account not found");
        }

        // 2. Initialize AMM
        const amm = new BONKSwapAMM(poolAddress, accountInfo);

        // 3. Get user token accounts
        const userSourceAccount = await getAssociatedTokenAddress(sourceMint, userWallet.publicKey);
        const userDestinationAccount = await getAssociatedTokenAddress(destinationMint, userWallet.publicKey);

        // 4. Create swap parameters
        const swapParams: SwapParams = {
            sourceMint,
            destinationMint,
            userSourceTokenAccount: userSourceAccount,
            userDestinationTokenAccount: userDestinationAccount,
            userTransferAuthority: userWallet.publicKey,
            inAmount: amount
        };

        // 5. Create swap instructions
        const swapInstructions = amm.createSwapInstructions(swapParams);

        // 6. Create and sign transaction
        const transaction = new Transaction();
        swapInstructions.forEach(instruction => transaction.add(instruction));

        // 7. Get recent blockhash
        const { blockhash } = await connection.getLatestBlockhash();
        transaction.recentBlockhash = blockhash;
        transaction.feePayer = userWallet.publicKey;

        // 8. Sign transaction
        transaction.sign(userWallet);

        // 9. Send transaction (commented out for safety)
        // const signature = await connection.sendTransaction(transaction);
        // console.log("Transaction sent:", signature);

        return {
            transaction,
            instructions: swapInstructions,
            userSourceAccount,
            userDestinationAccount
        };
    }

    // Example usage
    const userWallet = Keypair.generate();
    const poolAddress = new PublicKey("GBmzQL7BTKwSV9Qg7h5iXQad1q61xwMSzMpdbBkCyo2p");
    const BONK_MINT = new PublicKey("DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263");
    const SOL_MINT = new PublicKey("So11111111111111111111111111111111111111112");

    try {
        const result = await executeSwapWithWallet(
            userWallet,
            poolAddress,
            BONK_MINT,
            SOL_MINT,
            new BN(1000 * 1e5) // 1000 BONK
        );

        console.log("✅ Swap transaction prepared successfully");
        console.log("User Source Account:", result.userSourceAccount.toString());
        console.log("User Destination Account:", result.userDestinationAccount.toString());
        console.log("Number of instructions:", result.instructions.length);
        console.log("Transaction size:", result.transaction.serialize({ requireAllSignatures: false }).length, "bytes");

    } catch (error) {
        console.error("❌ Error in real-world example:", error);
    }
}

// Run all examples
if (require.main === module) {
    console.log("Running BONKSwap AMM Create Swap Instructions Examples...\n");
    
    createSwapInstructionsExample()
        .then(() => createMultipleSwapScenarios())
        .then(() => realWorldIntegrationExample())
        .then(() => {
            console.log("\n🎉 All examples completed successfully!");
        })
        .catch(console.error);
}

export { createSwapInstructionsExample, createMultipleSwapScenarios, realWorldIntegrationExample }; 