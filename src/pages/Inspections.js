import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../services/api';

const Inspections = () => {
  const [inspections, setInspections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [assets, setAssets] = useState([]);
  const [form, setForm] = useState({
    asset_id: '', type: 'audit', result: 'pending',
    score: '', findings: '', recommendations: '', next_review: ''
  });

  useEffect(() => {
    fetchInspections();
    fetchAssets();
  }, []);

  const fetchInspections = async () => {
    try {
      const res = await api.get('/inspections');
      setInspections(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchAssets = async () => {
    try {
      const res = await api.get('/assets');
      setAssets(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post('/inspections', form);
      setShowForm(false);
      setForm({ asset_id: '', type: 'audit', result: 'pending', score: '', findings: '', recommendations: '', next_review: '' });
      fetchInspections();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Tens a certeza que queres eliminar esta inspeção?')) {
      try {
        await api.delete(`/inspections/${id}`);
        fetchInspections();
      } catch (err) {
        alert('Sem permissão para eliminar esta inspeção.');
      }
    }
  };

  const resultColor = (r) => ({
    pass: '#28a745', fail: '#e94560', pending: '#ffc107', not_applicable: '#666'
  }[r] || '#666');

  return (
    <div>
      <Navbar />
      <div style={styles.container}>
        <div style={styles.header}>
          <h2 style={styles.title}>Inspeções</h2>
          <button onClick={() => setShowForm(!showForm)} style={styles.btnPrimary}>
            {showForm ? 'Cancelar' : '+ Nova Inspeção'}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleCreate} style={styles.form}>
            <h3 style={styles.formTitle}>Nova Inspeção</h3>
            <div style={styles.formGrid}>
              <div style={styles.field}>
                <label style={styles.label}>Asset *</label>
                <select style={styles.input} value={form.asset_id} onChange={e => setForm({ ...form, asset_id: e.target.value })} required>
                  <option value="">Selecionar...</option>
                  {assets.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
                </select>
              </div>
              <div style={styles.field}>
                <label style={styles.label}>Tipo</label>
                <select style={styles.input} value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                  <option value="audit">Auditoria</option>
                  <option value="maintenance">Manutenção</option>
                  <option value="security_check">Verificação de Segurança</option>
                  <option value="inventory">Inventário</option>
                </select>
              </div>
              <div style={styles.field}>
                <label style={styles.label}>Resultado</label>
                <select style={styles.input} value={form.result} onChange={e => setForm({ ...form, result: e.target.value })}>
                  <option value="pending">Pendente</option>
                  <option value="pass">Aprovado</option>
                  <option value="fail">Reprovado</option>
                  <option value="not_applicable">Não Aplicável</option>
                </select>
              </div>
              <div style={styles.field}>
                <label style={styles.label}>Score (0-100)</label>
                <input type="number" min="0" max="100" style={styles.input} value={form.score} onChange={e => setForm({ ...form, score: e.target.value })} />
              </div>
              <div style={styles.field}>
                <label style={styles.label}>Próxima Revisão</label>
                <input type="date" style={styles.input} value={form.next_review} onChange={e => setForm({ ...form, next_review: e.target.value })} />
              </div>
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Findings</label>
              <textarea style={{ ...styles.input, height: '80px' }} value={form.findings} onChange={e => setForm({ ...form, findings: e.target.value })} />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Recomendações</label>
              <textarea style={{ ...styles.input, height: '80px' }} value={form.recommendations} onChange={e => setForm({ ...form, recommendations: e.target.value })} />
            </div>
            <button type="submit" style={styles.btnPrimary}>Criar Inspeção</button>
          </form>
        )}

        {loading ? (
          <p>A carregar...</p>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr style={styles.thead}>
                <th style={styles.th}>Asset</th>
                <th style={styles.th}>Inspetor</th>
                <th style={styles.th}>Tipo</th>
                <th style={styles.th}>Resultado</th>
                <th style={styles.th}>Score</th>
                <th style={styles.th}>Data</th>
                <th style={styles.th}>Próxima Revisão</th>
                <th style={styles.th}>Ações</th>
              </tr>
            </thead>
            <tbody>
              {inspections.map(insp => (
                <tr key={insp.id} style={styles.tr}>
                  <td style={styles.td}>{insp.asset_name}</td>
                  <td style={styles.td}>{insp.inspector_name}</td>
                  <td style={styles.td}>{insp.type}</td>
                  <td style={styles.td}>
                    <span style={{ ...styles.badge, backgroundColor: resultColor(insp.result) }}>
                      {insp.result}
                    </span>
                  </td>
                  <td style={styles.td}>{insp.score ?? '-'}</td>
                  <td style={styles.td}>{new Date(insp.inspected_at).toLocaleDateString('pt-PT')}</td>
                  <td style={styles.td}>{insp.next_review ? new Date(insp.next_review).toLocaleDateString('pt-PT') : '-'}</td>
                  <td style={styles.td}>
                    <button onClick={() => handleDelete(insp.id)} style={styles.btnDanger}>Eliminar</button>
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

export default Inspections;