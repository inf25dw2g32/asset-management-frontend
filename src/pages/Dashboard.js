import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../services/api';

const Dashboard = () => {
  const [stats, setStats] = useState({
    assets: 0,
    categories: 0,
    inspections: 0,
    failed: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [assets, categories, inspections] = await Promise.all([
          api.get('/assets'),
          api.get('/categories'),
          api.get('/inspections'),
        ]);
        const failed = inspections.data.filter(i => i.result === 'fail').length;
        setStats({
          assets: assets.data.length,
          categories: categories.data.length,
          inspections: inspections.data.length,
          failed,
        });
      } catch (err) {
        console.error(err);
      }
    };
    fetchStats();
  }, []);

  const cards = [
    { title: 'Total Assets', value: stats.assets, icon: '🖥️', color: '#0f3460' },
    { title: 'Categorias', value: stats.categories, icon: '📁', color: '#16213e' },
    { title: 'Inspeções', value: stats.inspections, icon: '🔍', color: '#1a1a2e' },
    { title: 'Inspeções Falhadas', value: stats.failed, icon: '⚠️', color: '#e94560' },
  ];

  return (
    <div>
      <Navbar />
      <div style={styles.container}>
        <h2 style={styles.title}>Dashboard</h2>
        <p style={styles.subtitle}>Visão geral do sistema de gestão de assets</p>
        <div style={styles.grid}>
          {cards.map((card, i) => (
            <div key={i} style={{ ...styles.card, backgroundColor: card.color }}>
              <div style={styles.icon}>{card.icon}</div>
              <div style={styles.value}>{card.value}</div>
              <div style={styles.cardTitle}>{card.title}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '32px',
    backgroundColor: '#f5f5f5',
    minHeight: 'calc(100vh - 60px)',
  },
  title: {
    color: '#1a1a2e',
    marginBottom: '8px',
  },
  subtitle: {
    color: '#666',
    marginBottom: '32px',
    fontSize: '14px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '24px',
  },
  card: {
    padding: '24px',
    borderRadius: '8px',
    color: 'white',
    textAlign: 'center',
  },
  icon: {
    fontSize: '32px',
    marginBottom: '12px',
  },
  value: {
    fontSize: '48px',
    fontWeight: 'bold',
    marginBottom: '8px',
  },
  cardTitle: {
    fontSize: '14px',
    opacity: 0.8,
  },
};

export default Dashboard;