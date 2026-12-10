export const CHANNELS = ['WhatsApp', 'Teléfono', 'Redes Sociales', 'Correo'];

export const OPPORTUNITY_STAGES = [
  'Primer contacto',
  'Calificado',
  'Cotización enviada',
  'Ganada',
  'Perdida',
];

export const QUOTE_STATUSES = ['Borrador', 'Enviada', 'Aceptada', 'Rechazada'];

export const ACTIVITY_TYPES = ['Llamada', 'WhatsApp', 'Correo', 'Reunión'];

export function getTodayLocal(offsetDays = 0) {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat('es-GT', {
    style: 'currency',
    currency: 'GTQ',
    maximumFractionDigits: 2,
  }).format(Number(amount) || 0);
}

export function createInitialData() {
  return {
    leads: [
      {
        id: 'lead-1',
        name: 'Andrea Morales',
        company: 'Distribuidora El Roble',
        channel: 'WhatsApp',
        contact: '+502 5512-3344',
        notes: 'Solicita cotización para 15 licencias anuales.',
        createdAt: getTodayLocal(-5),
      },
      {
        id: 'lead-2',
        name: 'Carlos Méndez',
        company: 'Clínica Dental Norte',
        channel: 'Redes Sociales',
        contact: 'cmendez@dentalnorte.com',
        notes: 'Vio anuncio de automatización de citas.',
        createdAt: getTodayLocal(-3),
      },
      {
        id: 'lead-3',
        name: 'Sofía Herrera',
        company: 'Café Altura S.A.',
        channel: 'Correo',
        contact: 'sherrera@cafealtura.com',
        notes: 'Interesada en paquete de soporte mensual.',
        createdAt: getTodayLocal(-2),
      },
      {
        id: 'lead-4',
        name: 'Luis Ramírez',
        company: 'Ferretería Central',
        channel: 'Teléfono',
        contact: '+502 4490-1122',
        notes: 'Pidió demostración rápida para esta semana.',
        createdAt: getTodayLocal(-1),
      },
    ],
    opportunities: [
      {
        id: 'opp-1',
        leadId: 'lead-1',
        title: 'Plan Empresarial 15 usuarios',
        value: 18500,
        stage: 'Cotización enviada',
        owner: 'Equipo Ventas',
        createdAt: getTodayLocal(-4),
      },
      {
        id: 'opp-2',
        leadId: 'lead-2',
        title: 'Implementación sistema de agenda',
        value: 9200,
        stage: 'Calificado',
        owner: 'Equipo Ventas',
        createdAt: getTodayLocal(-3),
      },
      {
        id: 'opp-3',
        leadId: 'lead-3',
        title: 'Contrato anual de mantenimiento',
        value: 24000,
        stage: 'Ganada',
        owner: 'Equipo Ventas',
        createdAt: getTodayLocal(-10),
      },
      {
        id: 'opp-4',
        leadId: 'lead-4',
        title: 'Módulo de inventario básico',
        value: 6500,
        stage: 'Primer contacto',
        owner: 'Equipo Ventas',
        createdAt: getTodayLocal(-1),
      },
    ],
    quotes: [
      {
        id: 'quote-1',
        folio: 'COT-001',
        opportunityId: 'opp-1',
        description: '15 licencias anuales + capacitación inicial',
        amount: 18500,
        status: 'Enviada',
        createdAt: getTodayLocal(-2),
      },
      {
        id: 'quote-2',
        folio: 'COT-002',
        opportunityId: 'opp-3',
        description: 'Soporte mensual prioritario por 12 meses',
        amount: 24000,
        status: 'Aceptada',
        createdAt: getTodayLocal(-8),
      },
    ],
    activities: [
      {
        id: 'act-1',
        opportunityId: 'opp-1',
        type: 'WhatsApp',
        title: 'Confirmar recepción de cotización COT-001',
        dueDate: getTodayLocal(-1),
        assignee: 'María López',
        completed: false,
      },
      {
        id: 'act-2',
        opportunityId: 'opp-2',
        type: 'Reunión',
        title: 'Demo técnica con el encargado de clínica',
        dueDate: getTodayLocal(1),
        assignee: 'Jorge Ruiz',
        completed: false,
      },
      {
        id: 'act-3',
        opportunityId: 'opp-4',
        type: 'Llamada',
        title: 'Llamada de calificación y presupuesto',
        dueDate: getTodayLocal(0),
        assignee: 'María López',
        completed: false,
      },
      {
        id: 'act-4',
        opportunityId: 'opp-3',
        type: 'Correo',
        title: 'Enviar contrato firmado y factura inicial',
        dueDate: getTodayLocal(-6),
        assignee: 'Jorge Ruiz',
        completed: true,
      },
    ],
  };
}