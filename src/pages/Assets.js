import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../services/api';

const Assets = () => {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({
    name: '', category_id: '', brand: '', model: '',
    serial_number: '', location: '', status: 'active',
    criticality: 'medium', purchase_date: '', notes: ''
  });

  useEffect(() => {
    fetchAssets();
    fetchCategories();
  }, []);

  const fetchAssets = async () => {
    try {
      const res = await api.get('/assets');
      setAssets(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await api.get('/categories');
      setCategories(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post('/assets', form);
      setShowForm(false);
      setForm({ name: '', category_id: '', brand: '', model: '', serial_number: '', location: '', status: 'active', criticality: 'medium', purchase_date: '', notes: '' });
      fetchAssets();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Tens a certeza que queres eliminar este asset?')) {
      try {
        await api.delete(`/assets/${id}`);
        fetchAssets();
      } catch (err) {
        alert('Sem permissão para eliminar este asset.');
      }
    }
  };

  const criticalityColor = (c) => ({
    low: '#28a745', medium: '#ffc107', high: '#fd7e14', critical: '#e94560'
  }[c] || '#666');

  return (
    <div>
      <Navbar />
      <div style={styles.container}>
        <div style={styles.header}>
          <h2 style={styles.title}>Assets</h2>
          <button onClick={() => setShowForm(!showForm)} style={styles.btnPrimary}>
            {showForm ? 'Cancelar' : '+ Novo Asset'}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleCreate} style={styles.form}>
            <h3 style={styles.formTitle}>Novo Asset</h3>
            <div style={styles.formGrid}>
              <div style={styles.field}>
                <label style={styles.label}>Nome *</label>
                <input style={styles.input} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div style={styles.field}>
                <label style={styles.label}>Categoria *</label>
                <select style={styles.input} value={form.category_id} onChange={e => setForm({ ...form, category_id: e.target.value })} required>
                  <option value="">Selecionar...</option>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div style={styles.field}>
                <label style={styles.label}>Marca</label>
                <input style={styles.input} value={form.brand} onChange={e => setForm({ ...form, brand: e.target.value })} />
              </div>
              <div style={styles.field}>
                <label style={styles.label}>Modelo</label>
                <input style={styles.input} value={form.model} onChange={e => setForm({ ...form, model: e.target.value })} />
              </div>
              <div style={styles.field}>
                <label style={styles.label}>Número de Série</label>
                <input style={styles.input} value={form.serial_number} onChange={e => setForm({ ...form, serial_number: e.target.value })} />
              </div>
              <div style={styles.field}>
                <label style={styles.label}>Localização</label>
                <input style={styles.input} value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} />
              </div>
              <div style={styles.field}>
                <label style={styles.label}>Estado</label>
                <select style={styles.input} value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
                  <option value="active">Ativo</option>
                  <option value="inactive">Inativo</option>
                  <option value="maintenance">Manutenção</option>
                  <option value="disposed">Abatido</option>
                </select>
              </div>
              <div style={styles.field}>
                <label style={styles.label}>Criticidade</label>
                <select style={styles.input} value={form.criticality} onChange={e => setForm({ ...form, criticality: e.target.value })}>
                  <option value="low">Baixa</option>
                  <option value="medium">Média</option>
                  <option value="high">Alta</option>
                  <option value="critical">Crítica</option>
                </select>
              </div>
              <div style={styles.field}>
                <label style={styles.label}>Data de Compra</label>
                <input type="date" style={styles.input} value={form.purchase_date} onChange={e => setForm({ ...form, purchase_date: e.target.value })} />
              </div>
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Notas</label>
              <textarea style={{ ...styles.input, height: '80px' }} value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
            </div>
            <button type="submit" style={styles.btnPrimary}>Criar Asset</button>
          </form>
        )}

        {loading ? (
          <p>A carregar...</p>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr style={styles.thead}>
                <th style={styles.th}>Nome</th>
                <th style={styles.th}>Categoria</th>
                <th style={styles.th}>Marca / Modelo</th>
                <th style={styles.th}>Localização</th>
                <th style={styles.th}>Estado</th>
                <th style={styles.th}>Criticidade</th>
                <th style={styles.th}>Ações</th>
              </tr>
            </thead>
            <tbody>
              {assets.map(asset => (
                <tr key={asset.id} style={styles.tr}>
                  <td style={styles.td}>{asset.name}</td>
                  <td style={styles.td}>{asset.category_name}</td>
                  <td style={styles.td}>{asset.brand} {asset.model}</td>
                  <td style={styles.td}>{asset.location}</td>
                  <td style={styles.td}>{asset.status}</td>
                  <td style={styles.td}>
                    <span style={{ ...styles.badge, backgroundColor: criticalityColor(asset.criticality) }}>
                      {asset.criticality}
                    </span>
                  </td>
                  <td style={styles.td}>
                    <button onClick={() => handleDelete(asset.id)} style={styles.btnDanger}>Eliminar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: { padding: '32px', backgroundColor: '#f5f5f5', minHeight: 'calc(100vh - 60px)' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' },
  title: { color: '#1a1a2e', margin: 0 },
  btnPrimary: { backgroundColor: '#0f3460', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '4px', cursor: 'pointer', fontSize: '14px' },
  btnDanger: { backgroundColor: '#e94560', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' },
  form: { backgroundColor: 'white', padding: '24px', borderRadius: '8px', marginBottom: '24px' },
  formTitle: { color: '#1a1a2e', marginBottom: '16px' },
  formGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '16px' },
  field: { marginBottom: '12px' },
  label: { display: 'block', marginBottom: '4px', fontSize: '13px', fontWeight: 'bold', color: '#333' },
  input: { width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd', fontSize: '13px', boxSizing: 'border-box' },
  table: { width: '100%', borderCollapse: 'collapse', backgroundColor: 'white', borderRadius: '8px', overflow: 'hidden' },
  thead: { backgroundColor: '#1a1a2e' },
  th: { padding: '12px 16px', textAlign: 'left', color: 'white', fontSize: '13px' },
  tr: { borderBottom: '1px solid #eee' },
  td: { padding: '12px 16px', fontSize: '13px', color: '#333' },
  badge: { padding: '3px 8px', borderRadius: '12px', color: 'white', fontSize: '11px' },
};

export default Assets;