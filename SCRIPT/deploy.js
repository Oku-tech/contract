const hre = require("hardhat");

async function main() {
  console.log("Compiling contracts & initiating Hardhat deployment...");

  const EyeSeaQuantStrategy = await hre.ethers.getContractFactory("EyeSeaQuantStrategy");
  const quoteToken = "0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2"; // WETH
  const maxDrawdownBps = 500; // 5%

  const strategy = await EyeSeaQuantStrategy.deploy(quoteToken, maxDrawdownBps);
  await strategy.waitForDeployment();

  console.log(`EyeSeaQuantStrategy deployed to: ${await strategy.getAddress()}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
