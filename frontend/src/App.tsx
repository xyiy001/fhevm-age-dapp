import { useState } from 'react';
import { usePrivy, useWallets } from '@privy-io/react-auth';
import { ethers } from 'ethers';
import AgeVerifierABI from './AgeVerifier.json';
import Providers from './providers/PrivyProvider';

const CONTRACT_ADDRESS = import.meta.env.VITE_CONTRACT_ADDRESS;

function AppContent() {
  const { authenticated, login } = usePrivy();
  const { wallets } = useWallets();
  const [age, setAge] = useState('');
  const [status, setStatus] = useState('');

  const handleVerifyMock = async () => {
    if (!authenticated || !wallets[0]) return setStatus('Connect wallet first');
    const provider = await wallets[0].getEthereumProvider();
    const ethersProvider = new ethers.BrowserProvider(provider);
    const signer = await ethersProvider.getSigner();
    const contract = new ethers.Contract(CONTRACT_ADDRESS, AgeVerifierABI, signer);
    const ageNum = Number(age);
    try {
      const tx = await contract.verifyAgeMock(ageNum);
      await tx.wait();
      setStatus(ageNum >= 18 ? '✅ Verified! You are eligible.' : '❌ Underage – Access denied.');
    } catch (error) {
      setStatus('Error: ' + (error as Error).message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-gray-800 rounded-lg p-8">
        <h1 className="text-3xl font-bold mb-6 text-center">FHEVM Age Verifier</h1>
        {!authenticated ? (
          <button onClick={login} className="w-full bg-blue-600 py-3 rounded hover:bg-blue-700">
            Connect Wallet
          </button>
        ) : (
          <>
            <input
              type="number"
              placeholder="Enter your age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="w-full px-4 py-3 bg-gray-700 rounded mb-4 text-white"
              min="1"
              max="120"
            />
            <button onClick={handleVerifyMock} className="w-full bg-green-600 py-3 rounded mb-4 hover:bg-green-700">
              Verify Age (Mock)
            </button>
            {status && <p className="text-center mt-4 text-sm">{status}</p>}
          </>
        )}
      </div>
    </div>
  );
}

export default function App() {
  return <Providers><AppContent /></Providers>;
}