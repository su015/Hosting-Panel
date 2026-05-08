"use client";

import { useState } from "react";
import styles from "./page.module.css";

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [servers, setServers] = useState([
    { id: 1, name: "play.deltaxtool.online", game: "Minecraft", ram: "4GB", status: "online", port: 25565, node: "Node-1" },
    { id: 2, name: "mod.deltaxtool.online", game: "Minecraft", ram: "8GB", status: "offline", port: 25566, node: "Node-1" }
  ]);

  const handleGoogleLogin = () => {
    // Simulate Google Login
    setIsAuthenticated(true);
  };

  const handleCreateServer = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newServer = {
      id: Date.now(),
      name: `${formData.get('subdomain')}.deltaxtool.online`,
      game: formData.get('game'),
      ram: formData.get('ram'),
      status: "online",
      port: Math.floor(Math.random() * (26000 - 25000) + 25000),
      node: "Auto Select"
    };
    setServers([newServer, ...servers]);
    setShowCreateModal(false);
  };

  if (!isAuthenticated) {
    return (
      <div className={styles.loginContainer}>
        <div className={`${styles.loginCard} glass-panel animate-fade-in`}>
          <div className={styles.loginContent}>
            <h1 className={styles.logo}>Delta<span className={styles.logoAccent}>X</span></h1>
            <p className={styles.subtitle}>Automated Hosting Panel</p>
            
            <button 
              onClick={handleGoogleLogin} 
              className={`glass-button ${styles.authButton} delay-200 animate-fade-in`}
            >
              <svg className={styles.googleIcon} viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Continue with Google
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <nav className={styles.nav}>
        <div className={styles.navBrand}>
          <span className={styles.logoAccent}>⚡</span> DeltaX
        </div>
        <div className={styles.userInfo}>
          <button className="glass-button" onClick={() => setIsAuthenticated(false)}>Logout</button>
          <img src="https://ui-avatars.com/api/?name=Admin+User&background=0a0c10&color=00f0ff" alt="User" className={styles.avatar} />
        </div>
      </nav>

      <div className={styles.dashboardContent}>
        <div className={`${styles.header} animate-fade-in`}>
          <div>
            <h1>Dashboard</h1>
            <p className={styles.subtitle}>Manage your game servers</p>
          </div>
          <button onClick={() => setShowCreateModal(true)} className="glass-button primary-button">
            + Create Server
          </button>
        </div>

        <div className={`${styles.grid} delay-100 animate-fade-in`}>
          <div className={`${styles.statCard} glass-panel`}>
            <span className={styles.statTitle}>Active Servers</span>
            <span className={styles.statValue}>{servers.filter(s => s.status === 'online').length}</span>
          </div>
          <div className={`${styles.statCard} glass-panel`}>
            <span className={styles.statTitle}>Total RAM Usage</span>
            <span className={styles.statValue}>12 GB</span>
          </div>
          <div className={`${styles.statCard} glass-panel`}>
            <span className={styles.statTitle}>Active Nodes</span>
            <span className={styles.statValue}>3</span>
          </div>
        </div>

        <div className={`${styles.serversList} delay-200 animate-fade-in`}>
          <h2>Your Servers</h2>
          {servers.map(server => (
            <div key={server.id} className={`${styles.serverCard} glass-panel`}>
              <div className={styles.serverInfo}>
                <div className={`${styles.statusIndicator} ${server.status === 'offline' ? styles.offline : ''}`}></div>
                <div className={styles.serverDetails}>
                  <h3>{server.name}</h3>
                  <p>{server.game} • {server.ram} • {server.node} • Port: {server.port}</p>
                </div>
              </div>
              <div className={styles.serverActions}>
                <button className="glass-button">Console</button>
                <button className="glass-button">Manage</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showCreateModal && (
        <div className={styles.createModal}>
          <div className={`${styles.modalContent} glass-panel animate-fade-in`}>
            <div className={styles.modalHeader}>
              <h2>Deploy New Server</h2>
              <button className={styles.closeBtn} onClick={() => setShowCreateModal(false)}>✕</button>
            </div>
            <form onSubmit={handleCreateServer}>
              <div className={styles.formGroup}>
                <label>Game Type</label>
                <select name="game" required>
                  <option value="Minecraft">Minecraft Java</option>
                  <option value="FiveM">FiveM</option>
                  <option value="Palworld">Palworld</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>RAM Allocation</label>
                <select name="ram" required>
                  <option value="2GB">2 GB</option>
                  <option value="4GB">4 GB</option>
                  <option value="8GB">8 GB</option>
                  <option value="16GB">16 GB</option>
                </select>
              </div>
              <div className={styles.formGroup}>
                <label>Subdomain Prefix</label>
                <input type="text" name="subdomain" placeholder="e.g. play" required />
                <small style={{color: 'var(--text-secondary)', marginTop: '8px', display: 'block'}}>Will create: [prefix].deltaxtool.online</small>
              </div>
              <button type="submit" className="glass-button primary-button" style={{width: '100%', marginTop: '20px'}}>
                Deploy Server
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
