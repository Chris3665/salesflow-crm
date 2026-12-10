const COLOR_MAP = {
  // Canales
  WhatsApp: 'badge-green',
  Teléfono: 'badge-blue',
  'Redes Sociales': 'badge-purple',
  Correo: 'badge-yellow',
  // Etapas de oportunidad
  'Primer contacto': 'badge-gray',
  Calificado: 'badge-blue',
  'Cotización enviada': 'badge-yellow',
  Ganada: 'badge-green',
  Perdida: 'badge-red',
  // Estados de cotización
  Borrador: 'badge-gray',
  Enviada: 'badge-blue',
  Aceptada: 'badge-green',
  Rechazada: 'badge-red',
  // Seguimientos
  Vencida: 'badge-red',
  Pendiente: 'badge-yellow',
  Completada: 'badge-green',
};

export default function StatusBadge({ label }) {
  const variant = COLOR_MAP[label] || 'badge-gray';
  return <span className={`badge ${variant}`}>{label}</span>;
}