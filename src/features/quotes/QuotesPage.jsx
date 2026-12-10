import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useSales } from '../../context/SalesContext';
import { QUOTE_STATUSES, formatCurrency } from '../../data/seedData';
import StatusBadge from '../../components/StatusBadge';

export default function QuotesPage() {
  const {
    leads,
    opportunities,
    quotes,
    addQuote,
    updateQuoteStatus,
    deleteQuote,
  } = useSales();

  const [form, setForm] = useState({
    opportunityId: opportunities[0]?.id || '',
    description: '',
    amount: '',
    status: 'Borrador',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const targetOppId = form.opportunityId || opportunities[0]?.id;
    if (!targetOppId || !form.description.trim()) return;

    addQuote({
      ...form,
      opportunityId: targetOppId,
      amount: Number(form.amount) || 0,
    });

    setForm((prev) => ({ ...prev, description: '', amount: '' }));
  };

  const getOpportunityInfo = (oppId) => {
    const opp = opportunities.find((o) => o.id === oppId);
    if (!opp) return { title: 'Oportunidad eliminada', client: '—' };
    const lead = leads.find((l) => l.id === opp.leadId);
    return {
      title: opp.title,
      client: lead ? lead.name : '—',
    };
  };

  return (
    <section>
      <header className="page-header">
        <div>
          <h2 className="page-title">Cotizaciones</h2>
          <p className="page-subtitle">
            Administra propuestas económicas vinculadas a cada oportunidad y controla respuestas.
          </p>
        </div>
      </header>

      <form className="card form-card" onSubmit={handleSubmit}>
        <h3 className="card-title">Nueva cotización</h3>
        {opportunities.length === 0 ? (
          <p className="empty-state">
            Crea al menos una oportunidad antes de emitir cotizaciones.
          </p>
        ) : (
          <>
            <div className="form-grid">
              <label className="form-field">
                <span>Oportunidad asociada *</span>
                <select
                  value={form.opportunityId || opportunities[0]?.id || ''}
                  onChange={(e) =>
                    setForm({ ...form, opportunityId: e.target.value })
                  }
                >
                  {opportunities.map((opp) => (
                    <option key={opp.id} value={opp.id}>
                      {opp.title}
                    </option>
                  ))}
                </select>
              </label>

              <label className="form-field">
                <span>Monto total (Q) *</span>
                <input
                  type="number"
                  required
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  value={form.amount}
                  onChange={(e) => setForm({ ...form, amount: e.target.value })}
                />
              </label>

              <label className="form-field">
                <span>Estado</span>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                >
                  {QUOTE_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </label>

              <label className="form-field form-field-wide">
                <span>Descripción / detalle *</span>
                <input
                  type="text"
                  required
                  placeholder="Ej. Licencia anual + instalación + soporte remoto"
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                />
              </label>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                <Plus size={16} />
                Registrar cotización
              </button>
            </div>
          </>
        )}
      </form>

      <div className="card">
        {quotes.length === 0 ? (
          <p className="empty-state">Aún no hay cotizaciones registradas.</p>
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Folio</th>
                  <th>Oportunidad / Cliente</th>
                  <th>Detalle</th>
                  <th>Monto</th>
                  <th>Estado</th>
                  <th>Fecha</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {quotes.map((quote) => {
                  const info = getOpportunityInfo(quote.opportunityId);
                  return (
                    <tr key={quote.id}>
                      <td>
                        <strong>{quote.folio}</strong>
                      </td>
                      <td>
                        <strong>{info.title}</strong>
                        <div className="cell-sub">{info.client}</div>
                      </td>
                      <td>{quote.description}</td>
                      <td>
                        <strong>{formatCurrency(quote.amount)}</strong>
                      </td>
                      <td>
                        <div className="status-cell">
                          <StatusBadge label={quote.status} />
                          <select
                            aria-label="Cambiar estado de cotización"
                            className="compact-select"
                            value={quote.status}
                            onChange={(e) =>
                              updateQuoteStatus(quote.id, e.target.value)
                            }
                          >
                            {QUOTE_STATUSES.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </div>
                      </td>
                      <td>{quote.createdAt}</td>
                      <td>
                        <button
                          type="button"
                          className="btn btn-icon-danger"
                          title="Eliminar cotización"
                          onClick={() => deleteQuote(quote.id)}
                        >
                          <Trash2 size={15} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}