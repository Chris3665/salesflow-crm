import { Link } from 'react-router-dom';
import { AlertCircle, ArrowRight } from 'lucide-react';
import { useSales } from '../../context/SalesContext';
import {
  OPPORTUNITY_STAGES,
  formatCurrency,
  getTodayLocal,
} from '../../data/seedData';
import StatusBadge from '../../components/StatusBadge';

export default function DashboardPage() {
  const { leads, opportunities, quotes, activities } = useSales();
  const today = getTodayLocal();

  const openOpps = opportunities.filter(
    (opp) => opp.stage !== 'Ganada' && opp.stage !== 'Perdida'
  );
  const wonOpps = opportunities.filter((opp) => opp.stage === 'Ganada');
  const lostOpps = opportunities.filter((opp) => opp.stage === 'Perdida');

  const openPipelineValue = openOpps.reduce((sum, opp) => sum + opp.value, 0);
  const wonRevenue = wonOpps.reduce((sum, opp) => sum + opp.value, 0);

  const closedCount = wonOpps.length + lostOpps.length;
  const winRate =
    closedCount > 0 ? Math.round((wonOpps.length / closedCount) * 100) : 0;

  const pendingActivities = activities.filter((act) => !act.completed);
  const overdueActivities = pendingActivities.filter(
    (act) => act.dueDate < today
  );

  const stageSummary = OPPORTUNITY_STAGES.map((stage) => {
    const items = opportunities.filter((opp) => opp.stage === stage);
    const total = items.reduce((sum, opp) => sum + opp.value, 0);
    return { stage, count: items.length, total };
  });

  const maxStageCount = Math.max(...stageSummary.map((s) => s.count), 1);

  const getOppTitle = (oppId) =>
    opportunities.find((o) => o.id === oppId)?.title || 'Sin oportunidad';

  return (
    <section>
      <header className="page-header">
        <div>
          <h2 className="page-title">Dashboard Comercial</h2>
          <p className="page-subtitle">
            Resumen general de oportunidades, cotizaciones y seguimientos del equipo.
          </p>
        </div>
      </header>

      <div className="kpi-grid">
        <div className="kpi-card">
          <span className="kpi-label">Oportunidades abiertas</span>
          <strong className="kpi-value">{openOpps.length}</strong>
          <span className="kpi-meta">{leads.length} clientes potenciales registrados</span>
        </div>

        <div className="kpi-card">
          <span className="kpi-label">Valor en negociación</span>
          <strong className="kpi-value">{formatCurrency(openPipelineValue)}</strong>
          <span className="kpi-meta">{quotes.length} cotizaciones emitidas</span>
        </div>

        <div className="kpi-card">
          <span className="kpi-label">Ventas ganadas</span>
          <strong className="kpi-value">{formatCurrency(wonRevenue)}</strong>
          <span className="kpi-meta">Tasa de cierre: {winRate}%</span>
        </div>

        <div className="kpi-card">
          <span className="kpi-label">Tareas pendientes</span>
          <strong className="kpi-value">{pendingActivities.length}</strong>
          <span className={`kpi-meta ${overdueActivities.length > 0 ? 'text-danger' : ''}`}>
            {overdueActivities.length} vencida(s)
          </span>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="card">
          <div className="card-header">
            <h3>Embudo de oportunidades</h3>
            <Link to="/opportunities" className="text-link">
              Ver tablero <ArrowRight size={14} />
            </Link>
          </div>

          <div className="stage-list">
            {stageSummary.map(({ stage, count, total }) => (
              <div key={stage} className="stage-row">
                <div className="stage-row-top">
                  <StatusBadge label={stage} />
                  <span className="stage-numbers">
                    {count} neg. · <strong>{formatCurrency(total)}</strong>
                  </span>
                </div>
                <div className="stage-bar-track">
                  <div
                    className="stage-bar-fill"
                    style={{ width: `${(count / maxStageCount) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3>Próximos seguimientos</h3>
            <Link to="/activities" className="text-link">
              Gestionar <ArrowRight size={14} />
            </Link>
          </div>

          {pendingActivities.length === 0 ? (
            <p className="empty-state">No hay tareas pendientes en este momento.</p>
          ) : (
            <ul className="compact-list">
              {[...pendingActivities]
                .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
                .slice(0, 5)
                .map((act) => {
                  const isOverdue = act.dueDate < today;
                  return (
                    <li key={act.id} className="compact-list-item">
                      <div>
                        <p className="item-title">
                          {isOverdue && (
                            <AlertCircle size={14} className="icon-danger" />
                          )}
                          {act.title}
                        </p>
                        <p className="item-sub">
                          {act.type} · {getOppTitle(act.opportunityId)} · {act.assignee}
                        </p>
                      </div>
                      <div className="item-right">
                        <span className="date-chip">{act.dueDate}</span>
                        {isOverdue && <StatusBadge label="Vencida" />}
                      </div>
                    </li>
                  );
                })}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}