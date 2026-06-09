import Navbar from './components/Layout/Navbar/Navbar';
import Footer from './components/Layout/Footer/Footer';
import ClickUpTasksModule from './features/clickup-tasks/ClickUpTasksModule'; // Mesa 1 (Recopila)
import "./App.css";

function App() {

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      
      <main style={{ flex: 1, padding: '2rem max(1.5rem, calc((100% - 1200px) / 2))' }}>
         <ClickUpTasksModule />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;

/* 
src/
├── assets/                  # Imágenes, logos, fuentes globales.
├── components/              # Componentes GLOBALES y REUTILIZABLES (UI pura).
│   ├── ui/                  # Componentes atómicos (Botones, Inputs, Modales genéricos).
│   │   ├── Button/
│   │   └── Modal/
│   ├── Layout/              # Estructura de la app.
│   │   ├── Navbar/
│   │   └── Footer/
│   └── Shared/              # Componentes de negocio que se usan en más de un módulo.
├── features/                # LÓGICA DE NEGOCIO DIVIDIDA POR MÓDULOS (Features)
│   ├── clickup-tasks/       # Todo lo relacionado a Tareas de ClickUp
│   │   ├── components/      # Componentes exclusivos de este módulo (TaskCard, TaskComments)
│   │   ├── hooks/           # useClickUpTasks, useClickUpComments
│   │   ├── services/        # Peticiones API exclusivas de tareas
│   │   └── ClickUpTasksModule.tsx # Punto de entrada del módulo
│   └── tickets/             # Todo lo relacionado a Tickets (Tronex)
│       ├── components/      # TicketCard, TicketForm, etc.
│       ├── hooks/           # useClickUpTickets
│       └── TicketPortal.tsx
├── hooks/                   # Hooks globales (ej. useAuth, useTheme, useDebounce).
├── services/                # Clientes de API globales (ej. configuración base de Axios/Fetch).
│   └── api-client.ts
├── types/                   # Tipados globales o interfaces compartidas.
│   └── index.ts
├── utils/                   # Funciones utilitarias puras (formatters, validadores).
├── App.tsx
├── main.tsx
└── vite-env.d.ts */