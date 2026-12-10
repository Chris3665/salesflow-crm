import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useSales } from '../../context/SalesContext';
import { ACTIVITY_TYPES, getTodayLocal } from '../../data/seedData';
import StatusBadge from '../../components/StatusBadge';

export default function ActivitiesPage() {
  const {
    opportunities,
    activities,
    addActivity,
    toggleActivity,
    deleteActivity,
  } = useSales();

  const today = getTodayLocal();
  const [filter, setFilter] = useState('Todas');
  const [form, setForm] = useState({
    opportunityId: opportunities[0]?.id || '',
    type: 'Llamada',
    title: '',
    dueDate: today,
    assignee: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const targetOppId = form.opportunityId || opportunities[0]?.id;
    if (!targetOppId || !form.title.trim()) return;

    addActivity({
      ...form,
      opportunityId: targetOppId,
      assignee: form.assignee.trim() || 'Equipo Ventas',
    });

    setForm((prev) => ({ ...prev, title: '' }));
  };

  const getOppTitle = (oppId) =>
    opportunities.find((o) => o.id === oppId)?.title || 'Sin oportunidad';

  const filteredActivities = activities
    .filter((act) => {
      const isOverdue = !act.completed && act.dueDate < today;
      if (filter === 'Pendientes') return !act.completed;
      if (filter === 'Vencidas') return isOverdue;
      if (filter === 'Completadas') return act.completed;
      return true;
    })
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate));

  return (
    <section>
      <header className="page-header">
        <div>
          <h2 className="page-title">Actividades de Seguimiento</h2>
          <p className="page-subtitle">
            Programa llamadas, mensajes y reuniones para evitar oportunidades olvidadas.
          </p>
        </div>
      </header>

      <form className="card form-card" onSubmit={handleSubmit}>
        <h3 className="card-title">Programar seguimiento</h3>
        {opportunities.length === 0 ? (
          <p className="empty-state">
            Crea primero una oportunidad para asignar seguimientos.
          </p>
        ) : (
          <>
            <div className="form-grid">
              <label className="form-field">
                <span>Oportunidad *</span>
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
                <span>Tipo de actividad</span>
                <select
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                >
                  {ACTIVITY_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </label>

              <label className="form-field">
                <span>Fecha límite *</span>
                <input
                  type="date"
                  required
                  value={form.dueDate}
                  onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
                />
              </label>

              <label className="form-field">
                <span>Responsable</span>
                <input
                  type="text"
                  placeholder="Ej. María López"
                  value={form.assignee}
                  onChange={(e) =>
                    setForm({ ...form, assignee: e.target.value })
                  }
                />
              </label>

              <label className="form-field form-field-wide">
                <span>Descripción de la tarea *</span>
                <input
                  type="text"
                  required
                  placeholder="Ej. Llamar para confirmar presupuesto aprobado"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                />
              </label>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                <Plus size={16} />
                Agregar seguimiento
              </button>
            </div>
          </>
        )}
      </form>

      <div className="card">
        <div className="filter-tabs">
          {['Todas', 'Pendientes', 'Vencidas', 'Completadas'].map((tab) => (
            <button
              key={tab}
              type="button"
              className={`tab-btn ${filter === tab ? 'active' : ''}`}
              onClick={() => setFilter(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {filteredActivities.length === 0 ? (
          <p className="empty-state">No hay actividades en esta categoría.</p>
        ) : (
          <ul className="activity-list">
            {filteredActivities.map((act) => {
              const isOverdue = !act.completed && act.dueDate < today;
              const statusLabel = act.completed
                ? 'Completada'
                : isOverdue
                ? 'Vencida'
                : 'Pendiente';

              return (
                <li
                  key={act.id}
                  className={`activity-item ${act.completed ? 'completed' : ''} ${
                    isOverdue ? 'overdue' : ''
                  }`}
                >
                  <label className="activity-check">
                    <input
                      type="checkbox"
                      checked={act.completed}
                      onChange={() => toggleActivity(act.id)}
                    />
                    <div>
                      <p className="activity-title">{act.title}</p>
                      <p className="item-sub">
                        {act.type} · {getOppTitle(act.opportunityId)} · Responsable:{' '}
                        {act.assignee}
                      </p>
                    </div>
                  </label>

                  <div className="activity-right">
                    <span className="date-chip">{act.dueDate}</span>
                    <StatusBadge label={statusLabel} />
                    <button
                      type="button"
                      className="btn btn-icon-danger"
                      title="Eliminar actividad"
                      onClick={() => deleteActivity(act.id)}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}