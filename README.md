# FHEVM Age Verifier dApp
<img width="860" height="254" alt="6acce2dc-e10c-4ef5-aad4-eeaa1acf87f6" src="https://github.com/user-attachments/assets/c384564c-0b0c-4e91-aa3d-cc1c2804edfd" />

<img width="2560" height="1295" alt="image" src="https://github.com/user-attachments/assets/ac4f064f-4a44-41dd-b74d-d85bef3c361e" />
## Demo Video
[Watch Demo]https://youtu.be/KlY1IxDdJPM

test:https://68ec79e803cfd90008c85ec0--fhevm-age-dapp.netlify.app/

## Description

FHEVM Age Verifier is a privacy-preserving decentralized application (dApp) built using Zama's Fully Homomorphic Encryption Virtual Machine (FHEVM). This dApp demonstrates a real-world use case for confidential computing on the blockchain: **age verification without revealing sensitive user data**. Users input their age, which is encrypted client-side using the FHEVM SDK. The smart contract performs homomorphic operations (e.g., comparison `age >= 18`) directly on the encrypted data, ensuring no plaintext age is exposed on-chain or to the relayer. Only the boolean result (eligible or not) is decrypted and returned.

This project was developed as part of the Zama Developer Program Builder Track, showcasing FHEVM's potential for secure, scalable privacy in DeFi, social apps, and compliance tools (e.g., KYC without data leaks). It's deployed on Sepolia testnet for demonstration.

### Key Contract Code
```solidity
ebool isOldEnough = FHE.ge(age, MINIMUM_AGE);  // Encrypted comparison
“Deployed on Sepolia: 0x3C6b15ffB4fd1d35DdB9E2f6fa00e42072C3C2F1”。

### Key Privacy Benefits
- **Zero-Knowledge Verification**: The contract never sees the actual age – computations happen on ciphertext.
- **Homomorphic Comparison**: Uses `euint32` and `ebool` for encrypted arithmetic and logic.
- **Relayer Decryption**: Only the result boolean is decrypted via Zama's secure relayer.
- **Mock Mode**: For testing without full encryption flow.

## Features
- **Client-Side Encryption**: Age input encrypted using `@fhevm/sdk`.
- **Smart Contract Verification**: Solidity contract with FHE operations for secure comparison.
- **Wallet Integration**: Privy.io for seamless MetaMask/Sepolia connection.
- **UI/UX**: Clean React interface with Tailwind CSS for input and result display.
- **Testing**: Hardhat tests for deployment and mock verification.
- **Deployment Ready**: Scripts for Sepolia testnet; ABI for frontend integration.

## Tech Stack
- **Blockchain**: Ethereum/Sepolia testnet, Solidity 0.8.27.
- **FHE**: Zama FHEVM (`@fhevm/solidity`, `@fhevm/sdk`).
- **Development**: Hardhat for contracts, Vite for frontend.
- **Frontend**: React + TypeScript, Ethers.js for contract interaction.
- **Styling**: Tailwind CSS.
- **Wallet**: Privy.io for embedded wallets.
- **RPC**: Alchemy for Sepolia.

## Setup

### Prerequisites
- Node.js ≥ 18 (download from [nodejs.org](https://nodejs.org)).
- MetaMask wallet with Sepolia test ETH (faucet: [sepoliafaucet.com](https://sepoliafaucet.com)).
- Alchemy API key (free: [alchemy.com](https://www.alchemy.com)).
- Privy App ID (free: [console.privy.io](https://console.privy.io)).

### Clone and Install
1. Clone the repository:
   ```
   git clone https://github.com/xyy001/fhevm-age-dapp.git
   cd fhevm-age-dapp
   ```
2. Install dependencies for contracts:
   ```
   cd contracts
   npm install
   ```
3. Install dependencies for frontend:
   ```
   cd ../frontend
   npm install
   ```

### Environment Variables
Create `.env` files (ignored in Git for security).

**contracts/.env**:
```
ALCHEMY_API_KEY=your_alchemy_key
MNEMONIC="your_12_word_mnemonic"
ETHERSCAN_API_KEY=your_etherscan_key  # Optional for verification
```

**frontend/.env**:
```
VITE_CONTRACT_ADDRESS=0xYourDeployedContractAddress
VITE_PRIVY_APP_ID=your_privy_app_id
```

## Running Locally

### Contracts (Hardhat)
1. Compile:
   ```
   cd contracts
   npx hardhat compile
   ```
2. Test:
   ```
   npx hardhat test
   ```
3. Deploy to Sepolia:
   ```
   npx hardhat run scripts/deploy.ts --network sepolia
   ```
   - Copy the deployed address to frontend/.env.

### Frontend (Vite)
1. Run dev server:
   ```
   cd frontend
   npm run dev
   ```
2. Open http://localhost:5173 in browser.
3. Connect wallet (MetaMask on Sepolia), input age, and verify.

## Deployment

### Contracts
- Use Hardhat script above for Sepolia.
- For mainnet: Update `hardhat.config.ts` network to mainnet and run deploy.
- Verify on Etherscan: `npx hardhat verify --network sepolia 0xYourAddress`.

### Frontend
- Build:
  ```
  npm run build
  ```
- Deploy to Vercel/Netlify (free):
  ```
  npm i -g vercel
  vercel
  ```
- Update Privy Dashboard (console.privy.io) with deployed URL for wallet support.

## Testing

### Unit Tests (Contracts)
Run `npx hardhat test` in contracts/ – covers deployment, mock verification (>=18 true, <18 false).

### E2E Test (Frontend)
1. Run dev server.
2. Connect wallet, input 25 – expect "✅ Verified!".
3. Input 16 – expect "❌ Underage".
4. Check Etherscan for tx hash and events (AgeVerified, VerificationResult).

## How FHEVM Works in This dApp

FHEVM enables computations on encrypted data without decryption, using homomorphic encryption. Here's the flow:

1. **Encryption**: Frontend uses `@fhevm/sdk` to encrypt age as `externalEuint32`.
2. **Submission**: Call `verifyAge(encryptedAge, proof)` – contract receives ciphertext.
3. **Homomorphic Computation**: Contract uses `FHE.ge(age, MINIMUM_AGE)` (encrypted comparison, age >= 18).
4. **Decryption Request**: Result `ebool` serialized, request decryption via relayer (only boolean decrypted).
5. **Callback**: Relayer calls `callbackDecryption(requestId, cleartexts, proof)` – verify signatures, store result.
6. **Frontend Display**: Listen for `VerificationResult` event, show eligible/denied.

This ensures privacy: age never decrypted on-chain. For full encryption, implement `handleVerifyEncrypted` in App.tsx (SDK initFhevm + encrypt).

See Zama docs: [docs.zama.ai/fhevm](https://docs.zama.ai/fhevm).

## Contributing

1. Fork the repo.
2. Create branch: `git checkout -b feature/xyz`.
3. Commit changes: `git commit -m 'Add feature'`.
4. Push: `git push origin feature/xyz`.
5. Open Pull Request.

Issues/PRs welcome! Contact: xyy001 on X (Twitter).

## License

MIT License – see [LICENSE](LICENSE) file.

---

## 中文译本

# FHEVM 年龄验证 dApp

## 描述

FHEVM Age Verifier 是一个隐私保护的去中心化应用 (dApp)，使用 Zama 的全同态加密虚拟机 (FHEVM) 构建。该 dApp 演示了区块链上机密计算的实际用例：**不泄露敏感用户数据的年龄验证**。用户输入年龄，在客户端使用 FHEVM SDK 加密。智能合约直接在加密数据上执行同态操作（例如，比较 `age >= 18`），确保明文年龄不暴露在链上或中继器中。只有布尔结果（合格或不合格）被解密并返回。

此项目作为 Zama 开发者程序 Builder Track 的一部分开发，展示了 FHEVM 在 DeFi、社会应用和合规工具（例如，无数据泄露的 KYC）中的潜力。它部署在 Sepolia 测试网用于演示。

### 关键隐私优势
- **零知识验证**：合约从未看到实际年龄 – 计算在密文上发生。
- **同态比较**：使用 `euint32` 和 `ebool` 进行加密算术和逻辑。
- **中继器解密**：仅布尔结果通过 Zama 安全中继器解密。
- **模拟模式**：用于测试，无需完整加密流程。

## 功能
- **客户端加密**：年龄输入使用 `@fhevm/sdk` 加密。
- **智能合约验证**：Solidity 合约使用 FHE 操作进行安全比较。
- **钱包集成**：Privy.io 用于无缝 MetaMask/Sepolia 连接。
- **UI/UX**：使用 Tailwind CSS 的干净 React 界面，用于输入和结果显示。
- **测试**：Hardhat 测试部署和模拟验证。
- **部署就绪**：Sepolia 测试网脚本；前端 ABI 集成。

## 技术栈
- **区块链**：Ethereum/Sepolia 测试网，Solidity 0.8.27。
- **FHE**：Zama FHEVM (`@fhevm/solidity`, `@fhevm/sdk`)。
- **开发**：Hardhat 用于合约，Vite 用于前端。
- **前端**：React + TypeScript，Ethers.js 用于合约交互。
- **样式**：Tailwind CSS。
- **钱包**：Privy.io 用于嵌入式钱包。
- **RPC**：Alchemy 用于 Sepolia。

## 设置

### 先决条件
- Node.js ≥ 18 (从 [nodejs.org](https://nodejs.org) 下载)。
- MetaMask 钱包带 Sepolia 测试 ETH (水龙头: [sepoliafaucet.com](https://sepoliafaucet.com))。
- Alchemy API key (免费: [alchemy.com](https://www.alchemy.com))。
- Privy App ID (免费: [console.privy.io](https://console.privy.io))。

### 克隆和安装
1. 克隆仓库：
   ```
   git clone https://github.com/xyy001/fhevm-age-dapp.git
   cd fhevm-age-dapp
   ```
2. 安装合约依赖：
   ```
   cd contracts
   npm install
   ```
3. 安装前端依赖：
   ```
   cd ../frontend
   npm install
   ```

### 环境变量
创建 `.env` 文件（Git 忽略以确保安全）。

**contracts/.env**：
```
ALCHEMY_API_KEY=your_alchemy_key
MNEMONIC="your_12_word_mnemonic"
ETHERSCAN_API_KEY=your_etherscan_key  # 可选，用于验证
```

**frontend/.env**：
```
VITE_CONTRACT_ADDRESS=0xYourDeployedContractAddress
VITE_PRIVY_APP_ID=your_privy_app_id
```

## 本地运行

### 合约 (Hardhat)
1. 编译：
   ```
   cd contracts
   npx hardhat compile
   ```
2. 测试：
   ```
   npx hardhat test
   ```
3. 部署到 Sepolia：
   ```
   npx hardhat run scripts/deploy.ts --network sepolia
   ```
   - 复制部署地址到 frontend/.env。

### 前端 (Vite)
1. 运行开发服务器：
   ```
   cd frontend
   npm run dev
   ```
2. 在浏览器打开 http://localhost:5173。
3. 连接钱包 (MetaMask on Sepolia)，输入年龄，并验证。

## 部署

### 合约
- 使用上面的 Hardhat 脚本部署到 Sepolia。
- 对于主网：更新 `hardhat.config.ts` 网络为主网并运行 deploy。
- 在 Etherscan 验证：`npx hardhat verify --network sepolia 0xYourAddress`。

### 前端
- 构建：
  ```
  npm run build
  ```
- 部署到 Vercel/Netlify (免费)：
  ```
  npm i -g vercel
  vercel
  ```
- 更新 Privy Dashboard (console.privy.io) 以支持部署 URL 的钱包。

## 测试

### 单元测试 (合约)
在 contracts/ 运行 `npx hardhat test` – 覆盖部署和模拟验证 (>=18 true, <18 false)。

### E2E 测试 (前端)
1. 运行开发服务器。
2. 连接钱包，输入 25 – 期望 “✅ Verified!”。
3. 输入 16 – 期望 “❌ Underage”。
4. 检查 Etherscan 的 tx hash 和事件 (AgeVerified, VerificationResult)。

## 这个 dApp 中 FHEVM 的工作原理

FHEVM 允许在加密数据上进行计算，而无需解密，使用同态加密。流程如下：

1. **加密**：前端使用 `@fhevm/sdk` 将年龄加密为 `externalEuint32`。
2. **提交**：调用 `verifyAge(encryptedAge, proof)` – 合约接收密文。
3. **同态计算**：合约使用 `FHE.ge(age, MINIMUM_AGE)` (加密比较, age >= 18)。
4. **解密请求**：结果 `ebool` 序列化，通过中继器请求解密（仅布尔解密）。
5. **回调**：中继器调用 `callbackDecryption(requestId, cleartexts, proof)` – 验证签名，存储结果。
6. **前端显示**：监听 `VerificationResult` 事件，显示合格/拒绝。

这确保隐私：年龄从未在链上解密。完整加密实现 App.tsx 中的 `handleVerifyEncrypted` (SDK initFhevm + encrypt)。

查看 Zama 文档： [docs.zama.ai/fhevm](https://docs.zama.ai/fhevm)。

## 贡献

1. Fork 仓库。
2. 创建分支： `git checkout -b feature/xyz`。
3. 提交变化： `git commit -m 'Add feature'`。
4. 推送： `git push origin feature/xyz`。
5. 打开 Pull Request。

欢迎 Issues/PRs！联系：X (Twitter) xyy001。

## 许可证

MIT 许可证 – 查看 [LICENSE](LICENSE) 文件。








