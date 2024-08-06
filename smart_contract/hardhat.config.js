require("@nomicfoundation/hardhat-toolbox");

module.exports = {
  solidity: "0.8.11",
  networks: {
    sepolia: {
      url: "https://eth-sepolia.g.alchemy.com/v2/REDACTED_ALCHEMY_KEY",
      accounts: [
        "//Enter the private address of the wallet you want to provide GAS from to deploy the contract",
      ],
    },
  },
};
