# SalesFlow — Gestión Comercial

Aplicación web frontend desarrollada en **React** para centralizar el proceso comercial de una pequeña empresa. Sustituye hojas de cálculo y mensajes dispersos por un flujo estructurado que conecta clientes potenciales, oportunidades de negocio, cotizaciones y actividades de seguimiento en un solo lugar.

## Problema que resuelve

Cuando las solicitudes llegan por teléfono, WhatsApp, correo electrónico y redes sociales sin un sistema centralizado, se pierde trazabilidad: quedan cotizaciones sin respuesta, seguimientos olvidados y falta visibilidad sobre el estado real de las ventas. **SalesFlow** organiza cada negociación desde el primer contacto hasta su cierre como ganada o perdida.

## Funcionalidades principales

- **Dashboard comercial:** Indicadores en tiempo real de oportunidades abiertas, monto total en negociación, ventas ganadas, tasa de cierre, distribución por etapa del embudo y próximos seguimientos con alertas de vencimiento.
- **Clientes potenciales (Leads):** Registro centralizado de contactos con búsqueda en tiempo real, filtro por canal de origen (`WhatsApp`, `Teléfono`, `Redes Sociales`, `Correo`) y conversión directa a oportunidad.
- **Oportunidades de negocio:** Tablero organizado en 5 etapas (*Primer contacto*, *Calificado*, *Cotización enviada*, *Ganada* y *Perdida*) con cálculo automático de montos por columna y cambio rápido de etapa.
- **Cotizaciones:** Creación de propuestas económicas vinculadas a una oportunidad existente, generación automática de folio (`COT-001`, `COT-002`...) y control de estado (*Borrador*, *Enviada*, *Aceptada*, *Rechazada*).
- **Actividades de seguimiento:** Programación de llamadas, mensajes y reuniones por responsable y fecha límite, con filtros (*Todas*, *Pendientes*, *Vencidas*, *Completadas*) y resaltado automático de tareas vencidas.
- **Persistencia local:** Todos los cambios se guardan automáticamente en `localStorage` e incluye una opción en el menú lateral para restaurar los datos de demostración iniciales.

## Tecnologías utilizadas

- **React** (interfaz basada en componentes y estado global con Context API)
- **Vite** (entorno de desarrollo y empaquetado)
- **React Router DOM** (enrutamiento entre módulos)
- **Lucide React** (iconografía)
- **CSS3** (variables nativas y diseño responsivo)

## Estructura del proyecto

```text
salesflow/
├── index.html
├── package.json
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── data/
    │   └── seedData.js          # Catálogos, formateadores y datos iniciales demo
    ├── context/
    │   └── SalesContext.jsx     # Estado global y persistencia en localStorage
    ├── components/
    │   ├── Layout.jsx           # Estructura principal y navegación lateral
    │   └── StatusBadge.jsx      # Etiquetas visuales de estado y canal
    └── features/
        ├── dashboard/
        │   └── DashboardPage.jsx
        ├── leads/
        │   └── LeadsPage.jsx
        ├── opportunities/
        │   └── OpportunitiesPage.jsx
        ├── quotes/
        │   └── QuotesPage.jsx
        └── activities/
            └── ActivitiesPage.jsx
```

## Instalación y ejecución local

### Requisitos previos

- [Node.js](https://nodejs.org/) (v18 o superior)
- npm

### Pasos

1. Clona el repositorio y entra en la carpeta del proyecto:

```bash
git clone <URL-DEL-REPOSITORIO>
cd salesflow
```

2. Instala las dependencias:

```bash
npm install
```

3. Inicia el servidor de desarrollo:

```bash
npm run dev
```

4. Abre en el navegador la dirección que muestre Vite (por defecto `http://localhost:5173`).

## Scripts disponibles

| Comando | Descripción |
| :--- | :--- |
| `npm run dev` | Levanta el entorno de desarrollo local con recarga rápida. |
| `npm run build` | Genera la compilación optimizada para producción en la carpeta `dist/`. |
| `npm run preview` | Sirve localmente la compilación de producción para verificarla. |