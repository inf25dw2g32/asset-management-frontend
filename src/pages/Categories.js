import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../services/api';

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', description: '' });

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await api.get('/categories');
      setCategories(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post('/categories', form);
      setShowForm(false);
      setForm({ name: '', description: '' });
      fetchCategories();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Tens a certeza que queres eliminar esta categoria?')) {
      try {
        await api.delete(`/categories/${id}`);
        fetchCategories();
      } catch (err) {
        alert('Não é possível eliminar uma categoria com assets associados.');
      }
    }
  };

  return (
    <div>
      <Navbar />
      <div style={styles.container}>
        <div style={styles.header}>
          <h2 style={styles.title}>Categorias</h2>
          <button onClick={() => setShowForm(!showForm)} style={styles.btnPrimary}>
            {showForm ? 'Cancelar' : '+ Nova Categoria'}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleCreate} style={styles.form}>
            <h3 style={styles.formTitle}>Nova Categoria</h3>
            <div style={styles.field}>
              <label style={styles.label}>Nome *</label>
              <input style={styles.input} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Descrição</label>
              <textarea style={{ ...styles.input, height: '80px' }} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
            </div>
            <button type="submit" style={styles.btnPrimary}>Criar Categoria</button>
          </form>
        )}

        {loading ? (
          <p>A carregar...</p>
        ) : (
          <div style={styles.grid}>
            {categories.map(cat => (
              <div key={cat.id} style={styles.card}>
                <div style={styles.cardIcon}>📁</div>
                <div style={styles.cardName}>{cat.name}</div>
                <div style={styles.cardDesc}>{cat.description || 'Sem descrição'}</div>
                <button onClick={() => handleDelete(cat.id)} style={styles.btnDanger}>Eliminar</button>
              </div>
            ))}
          </div>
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
  btnDanger: { backgroundColor: '#e94560', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', marginTop: '12px' },
  form: { backgroundColor: 'white', padding: '24px', borderRadius: '8px', marginBottom: '24px', maxWidth: '500px' },
  formTitle: { color: '#1a1a2e', marginBottom: '16px' },
  field: { marginBottom: '12px' },
  label: { display: 'block', marginBottom: '4px', fontSize: '13px', fontWeight: 'bold', color: '#333' },
  input: { width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ddd', fontSize: '13px', boxSizing: 'border-box' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' },
  card: { backgroundColor: 'white', padding: '24px', borderRadius: '8px', textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' },
  cardIcon: { fontSize: '32px', marginBottom: '12px' },
  cardName: { fontWeight: 'bold', color: '#1a1a2e', marginBottom: '8px' },
  cardDesc: { fontSize: '12px', color: '#666', marginBottom: '12px' },
};

export default Categories;