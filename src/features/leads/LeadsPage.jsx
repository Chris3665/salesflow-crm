import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, Trash2, ArrowRight } from 'lucide-react';
import { useSales } from '../../context/SalesContext';
import { CHANNELS } from '../../data/seedData';
import StatusBadge from '../../components/StatusBadge';

const INITIAL_FORM = {
  name: '',
  company: '',
  channel: 'WhatsApp',
  contact: '',
  notes: '',
};

export default function LeadsPage() {
  const { leads, addLead, deleteLead, addOpportunity } = useSales();
  const navigate = useNavigate();

  const [form, setForm] = useState(INITIAL_FORM);
  const [search, setSearch] = useState('');
  const [channelFilter, setChannelFilter] = useState('Todos');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.contact.trim()) return;
    addLead(form);
    setForm(INITIAL_FORM);
  };

  const handleConvertToOpportunity = (lead) => {
    const defaultTitle = `Propuesta comercial - ${lead.company || lead.name}`;
    addOpportunity({
      leadId: lead.id,
      title: defaultTitle,
      value: 0,
      stage: 'Primer contacto',
      owner: 'Equipo Ventas',
    });
    navigate('/opportunities');
  };

  const filteredLeads = leads.filter((lead) => {
    const matchesChannel =
      channelFilter === 'Todos' || lead.channel === channelFilter;
    const term = search.toLowerCase();
    const matchesSearch =
      lead.name.toLowerCase().includes(term) ||
      lead.company.toLowerCase().includes(term) ||
      lead.contact.toLowerCase().includes(term);
    return matchesChannel && matchesSearch;
  });

  return (
    <section>
      <header className="page-header">
        <div>
          <h2 className="page-title">Clientes Potenciales (Leads)</h2>
          <p className="page-subtitle">
            Centraliza solicitudes recibidas por WhatsApp, teléfono, correo y redes sociales.
          </p>
        </div>
      </header>

      <form className="card form-card" onSubmit={handleSubmit}>
        <h3 className="card-title">Registrar nuevo contacto</h3>
        <div className="form-grid">
          <label className="form-field">
            <span>Nombre *</span>
            <input
              type="text"
              required
              placeholder="Ej. María Castillo"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </label>

          <label className="form-field">
            <span>Empresa</span>
            <input
              type="text"
              placeholder="Ej. Comercializadora Sur"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
            />
          </label>

          <label className="form-field">
            <span>Canal de origen</span>
            <select
              value={form.channel}
              onChange={(e) => setForm({ ...form, channel: e.target.value })}
            >
              {CHANNELS.map((ch) => (
                <option key={ch} value={ch}>
                  {ch}
                </option>
              ))}
            </select>
          </label>

          <label className="form-field">
            <span>Teléfono o correo *</span>
            <input
              type="text"
              required
              placeholder="+502 5555-0000 / correo@empresa.com"
              value={form.contact}
              onChange={(e) => setForm({ ...form, contact: e.target.value })}
            />
          </label>

          <label className="form-field form-field-wide">
            <span>Notas de la solicitud</span>
            <input
              type="text"
              placeholder="¿Qué producto o servicio está consultando?"
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
            />
          </label>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            <Plus size={16} />
            Guardar contacto
          </button>
        </div>
      </form>

      <div className="card">
        <div className="toolbar">
          <div className="search-box">
            <Search size={16} />
            <input
              type="text"
              placeholder="Buscar por nombre, empresa o contacto..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            className="filter-select"
            value={channelFilter}
            onChange={(e) => setChannelFilter(e.target.value)}
          >
            <option value="Todos">Todos los canales</option>
            {CHANNELS.map((ch) => (
              <option key={ch} value={ch}>
                {ch}
              </option>
            ))}
          </select>
        </div>

        {filteredLeads.length === 0 ? (
          <p className="empty-state">No se encontraron clientes con ese criterio.</p>
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Cliente / Empresa</th>
                  <th>Canal</th>
                  <th>Contacto</th>
                  <th>Notas</th>
                  <th>Fecha</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeads.map((lead) => (
                  <tr key={lead.id}>
                    <td>
                      <strong>{lead.name}</strong>
                      <div className="cell-sub">{lead.company || 'Particular'}</div>
                    </td>
                    <td>
                      <StatusBadge label={lead.channel} />
                    </td>
                    <td>{lead.contact}</td>
                    <td className="cell-notes">{lead.notes || '—'}</td>
                    <td>{lead.createdAt}</td>
                    <td>
                      <div className="action-group">
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          onClick={() => handleConvertToOpportunity(lead)}
                        >
                          Oportunidad <ArrowRight size={14} />
                        </button>
                        <button
                          type="button"
                          className="btn btn-icon-danger"
                          title="Eliminar contacto"
                          onClick={() => deleteLead(lead.id)}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}