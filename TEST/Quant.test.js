const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("EyeSeaQuantStrategy Unit Tests", function () {
  let strategy, owner, addr1;

  beforeEach(async function () {
    [owner, addr1] = await ethers.getSigners();
    const EyeSeaQuantStrategy = await ethers.getContractFactory("EyeSeaQuantStrategy");
    strategy = await EyeSeaQuantStrategy.deploy(owner.address, 500);
  });

  it("Should set the right owner", async function () {
    expect(await strategy.owner()).to.equal(owner.address);
  });

  it("Should allow owner to execute quant trade", async function () {
    await expect(strategy.executeQuantTrade(1000))
      .to.emit(strategy, "StrategyExecuted");
  });
});
