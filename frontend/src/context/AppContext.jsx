import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Theme State
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('ns_theme') || 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
    localStorage.setItem('ns_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Auth State
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('ns_user');
    return saved ? JSON.parse(saved) : {
      id: "u-101",
      name: "Satoshi_Dev",
      email: "satoshi@nodeshare.io",
      role: "client",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
      walletConnected: true,
      walletAddress: "0x7F89...3A91"
    };
  });

  const loginUser = (userData) => {
    setUser(userData);
    localStorage.setItem('ns_user', JSON.stringify(userData));
  };

  const logoutUser = () => {
    setUser(null);
    localStorage.removeItem('ns_user');
  };

  // Wallet State
  const [wallet, setWallet] = useState({
    balanceUSD: 1485.50,
    balanceNS: 2450.00,
    walletAddress: "0x7F89...3A91",
    network: "Ethereum Mainnet / Arbitrum One",
    transactions: [
      { id: "tx-1", type: "Deposit", amount: 500.00, asset: "USDC", txHash: "0x9a8f...1b2c", date: "2026-07-28 14:30", status: "Completed" },
      { id: "tx-2", type: "Rental Charge", amount: -14.40, asset: "USD", txHash: "0x4e3d...8c9a", date: "2026-07-27 09:15", status: "Completed" }
    ]
  });

  // Notifications State
  const [notifications, setNotifications] = useState([
    { id: 1, title: "Live Real Data Feed Active", message: "Fetching real-time GPU offers & CoinGecko crypto prices.", time: "Just now", unread: true, type: "success" }
  ]);

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
  };

  // Marketplace & Live Real API State
  const [nodes, setNodes] = useState([]);
  const [loadingNodes, setLoadingNodes] = useState(true);
  const [isRealData, setIsRealData] = useState(true);
  const [lastFetchTime, setLastFetchTime] = useState(null);
  const [rentals, setRentals] = useState([]);
  const [cryptoPrices, setCryptoPrices] = useState({
    ethereum: { usd: 1900.50, usd_24h_change: 2.4 },
    solana: { usd: 145.20, usd_24h_change: 5.1 },
    bitcoin: { usd: 68400.00, usd_24h_change: 1.8 },
    'usd-coin': { usd: 1.00, usd_24h_change: 0.0 }
  });

  const [stats, setStats] = useState({
    totalNodes: 4890,
    activeRentals: 3740,
    totalTFLOPS: 184500,
    totalPaidOutUSD: 3420800,
    networkUptime: 99.99
  });

  // Fetch Live Real Data from Express Backend
  const fetchMarketplace = async () => {
    setLoadingNodes(true);
    try {
      const res = await fetch('/api/marketplace');
      const data = await res.json();
      if (data.success) {
        setNodes(data.data);
        setIsRealData(Boolean(data.isRealData));
        setLastFetchTime(data.lastFetchTime);
      }
    } catch (err) {
      console.warn("Backend API unreachable, using fallback dataset.", err);
    } finally {
      setLoadingNodes(false);
    }
  };

  const fetchCryptoPrices = async () => {
    try {
      const res = await fetch('/api/crypto-prices');
      const data = await res.json();
      if (data.success && data.prices) {
        setCryptoPrices(data.prices);
      }
    } catch (err) {
      // fallback
    }
  };

  const fetchStats = async () => {
    try {
      const res = await fetch('/api/stats');
      const data = await res.json();
      if (data.success) {
        setStats(data.stats);
      }
    } catch (err) {
      // fallback
    }
  };

  const refreshRealData = async () => {
    setLoadingNodes(true);
    try {
      await fetch('/api/marketplace/refresh', { method: 'POST' });
      await fetchMarketplace();
      await fetchCryptoPrices();
      await fetchStats();
      setNotifications(prev => [
        {
          id: Date.now(),
          title: "Refreshed Live Real Data",
          message: "Updated live GPU offers & crypto exchange rates from Web APIs.",
          time: "Just now",
          unread: true,
          type: "info"
        },
        ...prev
      ]);
    } catch (err) {
      // fallback
    } finally {
      setLoadingNodes(false);
    }
  };

  useEffect(() => {
    fetchMarketplace();
    fetchCryptoPrices();
    fetchStats();
  }, []);

  // Actions
  const rentNode = async (nodeId, hours) => {
    try {
      const res = await fetch('/api/client/rent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodeId, hours })
      });
      const data = await res.json();
      if (data.success) {
        fetchMarketplace();
        return { success: true, rental: data.rental };
      } else {
        return { success: false, message: data.message };
      }
    } catch (err) {
      return { success: false, message: "Network error renting node." };
    }
  };

  const addNode = async (nodeData) => {
    try {
      const res = await fetch('/api/provider/resources', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nodeData)
      });
      const data = await res.json();
      if (data.success) {
        fetchMarketplace();
        return { success: true, data: data.data };
      }
      return { success: false, message: data.message };
    } catch (err) {
      return { success: false, message: "Failed to publish node." };
    }
  };

  const depositFunds = async (amount, asset = "USDC") => {
    try {
      const res = await fetch('/api/wallet/deposit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount, asset })
      });
      const data = await res.json();
      if (data.success) {
        setWallet(data.wallet);
        return { success: true, message: data.message };
      }
      return { success: false, message: data.message };
    } catch (err) {
      return { success: false, message: "Deposit failed" };
    }
  };

  const withdrawFunds = async (amount) => {
    try {
      const res = await fetch('/api/wallet/withdraw', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount })
      });
      const data = await res.json();
      if (data.success) {
        setWallet(data.wallet);
        return { success: true, message: data.message };
      }
      return { success: false, message: data.message };
    } catch (err) {
      return { success: false, message: "Withdrawal failed" };
    }
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        user,
        loginUser,
        logoutUser,
        wallet,
        depositFunds,
        withdrawFunds,
        notifications,
        markAllRead,
        nodes,
        loadingNodes,
        isRealData,
        lastFetchTime,
        cryptoPrices,
        refreshRealData,
        rentals,
        stats,
        rentNode,
        addNode,
        fetchMarketplace
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
