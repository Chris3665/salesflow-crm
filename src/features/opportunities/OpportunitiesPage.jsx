import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useSales } from '../../context/SalesContext';
import { OPPORTUNITY_STAGES, formatCurrency } from '../../data/seedData';
import StatusBadge from '../../components/StatusBadge';

export default function OpportunitiesPage() {
  const {
    leads,
    opportunities,
    addOpportunity,
    updateOpportunityStage,
    deleteOpportunity,
  } = useSales();

  const [form, setForm] = useState({
    leadId: leads[0]?.id || '',
    title: '',
    value: '',
    stage: 'Primer contacto',
    owner: 'Equipo Ventas',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const targetLeadId = form.leadId || leads[0]?.id;
    if (!targetLeadId || !form.title.trim()) return;

    addOpportunity({
      ...form,
      leadId: targetLeadId,
      value: Number(form.value) || 0,
    });

    setForm((prev) => ({ ...prev, title: '', value: '' }));
  };

  const getLead = (leadId) => leads.find((l) => l.id === leadId);

  return (
    <section>
      <header className="page-header">
        <div>
          <h2 className="page-title">Oportunidades de Negocio</h2>
          <p className="page-subtitle">
            Controla cada negociación desde el primer contacto hasta ganada o perdida.
          </p>
        </div>
      </header>

      <form className="card form-card" onSubmit={handleSubmit}>
        <h3 className="card-title">Nueva oportunidad</h3>
        {leads.length === 0 ? (
          <p className="empty-state">
            Registra primero al menos un cliente potencial para crear una oportunidad.
          </p>
        ) : (
          <>
            <div className="form-grid">
              <label className="form-field">
                <span>Cliente potencial *</span>
                <select
                  value={form.leadId || leads[0]?.id || ''}
                  onChange={(e) => setForm({ ...form, leadId: e.target.value })}
                >
                  {leads.map((lead) => (
                    <option key={lead.id} value={lead.id}>
                      {lead.name} {lead.company ? `(${lead.company})` : ''}
                    </option>
                  ))}
                </select>
              </label>

              <label className="form-field">
                <span>Nombre de la oportunidad *</span>
                <input
                  type="text"
                  required
                  placeholder="Ej. Paquete de 10 licencias"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                />
              </label>

              <label className="form-field">
                <span>Valor estimado (Q)</span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  value={form.value}
                  onChange={(e) => setForm({ ...form, value: e.target.value })}
                />
              </label>

              <label className="form-field">
                <span>Etapa inicial</span>
                <select
                  value={form.stage}
                  onChange={(e) => setForm({ ...form, stage: e.target.value })}
                >
                  {OPPORTUNITY_STAGES.map((stage) => (
                    <option key={stage} value={stage}>
                      {stage}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                <Plus size={16} />
                Crear oportunidad
              </button>
            </div>
          </>
        )}
      </form>

      <div className="pipeline-grid">
        {OPPORTUNITY_STAGES.map((stage) => {
          const items = opportunities.filter((opp) => opp.stage === stage);
          const stageTotal = items.reduce((sum, opp) => sum + opp.value, 0);

          return (
            <div key={stage} className="pipeline-column">
              <div className="pipeline-column-header">
                <StatusBadge label={stage} />
                <span className="pipeline-count">{items.length}</span>
              </div>
              <div className="pipeline-column-total">
                {formatCurrency(stageTotal)}
              </div>

              <div className="pipeline-cards">
                {items.length === 0 ? (
                  <p className="pipeline-empty">Sin negociaciones</p>
                ) : (
                  items.map((opp) => {
                    const lead = getLead(opp.leadId);
                    return (
                      <article key={opp.id} className="opp-card">
                        <div className="opp-card-top">
                          <h4 className="opp-card-title">{opp.title}</h4>
                          <button
                            type="button"
                            className="btn btn-icon-danger"
                            title="Eliminar oportunidad"
                            onClick={() => deleteOpportunity(opp.id)}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>

                        <p className="opp-card-client">
                          {lead ? `${lead.name}${lead.company ? ` · ${lead.company}` : ''}` : 'Cliente eliminado'}
                        </p>

                        <p className="opp-card-value">{formatCurrency(opp.value)}</p>

                        <label className="stage-switcher">
                          <span>Mover etapa:</span>
                          <select
                            value={opp.stage}
                            onChange={(e) =>
                              updateOpportunityStage(opp.id, e.target.value)
                            }
                          >
                            {OPPORTUNITY_STAGES.map((optStage) => (
                              <option key={optStage} value={optStage}>
                                {optStage}
                              </option>
                            ))}
                          </select>
                        </label>
                      </article>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}