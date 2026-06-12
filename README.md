

---

# Casos PORTAL

Portal web interactivo desarrollado con **React 19**, **TypeScript** y **Vite**. Esta plataforma permite a los usuarios consultar de forma centralizada sus tickets de servicio, casos y tareas alojadas en **ClickUp**, facilitando además la interacción directa mediante la carga de documentos y el intercambio de comentarios en tiempo real.

---

## Características Clave

* **Consulta Centralizada de Casos:** Módulo de búsqueda optimizado por correo electrónico (`appliedFilter`) que extrae tareas en tiempo real desde ClickUp.
* **Mesa de Tickets y Casos:** Soporte integrado para múltiples flujos de trabajo de ClickUp (Mesa de Recopilación y Mesa de Tickets secundario).
* **Gestión de Comentarios Avanzada:** Filtrado selectivo de hilos de conversación basados en usuarios específicos de retroalimentación (`FeedBack Clickup`) y ordenamiento cronológico.
* **Carga de Archivos Adjuntos:** Soporte nativo para adjuntar documentos en formatos permitidos (`.pdf`, `.doc`, `.docx`, `.xls`, `.xlsx`) directamente a las tareas mediante el manejo automatizado de datos binarios (`Multipart/Form-Data`).
* **Arquitectura Extensible (OCP):** Formateadores de campos personalizados diseñados bajo el principio de *Abierto/Cerrado*, permitiendo añadir nuevos tipos de datos sin alterar la lógica core del negocio.

---

## Tecnologías y Herramientas

* **Core:** React 19.2 (StrictMode habilitado)
* **Lenguaje:** TypeScript 6.0 (Configuración estricta con verificación en bundler mode)
* **Build Tool & Bundler:** Vite 8.0
* **Estilos:** CSS3 nativo mediante Variables Dinámicas (`:root`) orientadas a la identidad de marca corporativa.
* **Calidad de Código:** ESLint 10 con plugins específicos para hooks de React y TypeScript.

---

##  Arquitectura del Proyecto

El código está estructurado bajo un enfoque modular por características (*Feature-driven development*), aislando la lógica de ClickUp del diseño global de la aplicación:

```text
src/
├── assets/                  # Recursos estáticos (Logos, imágenes)
├── components/              # Componentes globales de presentación (Layout, Navbar, Footer)
│   └── Layout/
│       ├── Footer/
│       └── Navbar/
├── features/                # Módulos del negocio
│   └── clickup-tasks/       # Feature principal: Integración con ClickUp
│       ├── components/      # Componentes específicos (TaskCard, TaskComments, etc.)
│       ├── hooks/           # Hooks personalizados (Abstracción de estado y lógica)
│       └── services/        # Capa de infraestructura y peticiones HTTP (API Client)
├── utils/                   # Helpers y formateadores extensibles
├── interfaces.ts            # Definiciones de tipos estrictos de TypeScript (Modelos de ClickUp)
├── App.tsx                  # Componente raíz y andamiaje global
└── main.tsx                 # Punto de entrada de la aplicación VITE

```

---

## ⚙️ Configuración del Entorno

Para interactuar con la API de ClickUp, el proyecto requiere de variables de entorno específicas. Crea un archivo `.env` en la raíz del proyecto basándote en la siguiente plantilla:

```env
# Token de acceso personal de ClickUp
VITE_CLICKUP_TOKEN=pk_your_personal_token_here

# Identificadores de listas de ClickUp (Mesas de Trabajo)
VITE_CLICKUP_LIST_ID=123456789     # ID de la lista principal de Casos
VITE_CLICKUP_LIST_ID2=987654321    # ID de la lista secundaria para Mesa de Tickets

```

>  **Nota de seguridad:** Nunca subas el archivo `.env` al sistema de control de versiones (Git). Asegúrate de que esté incluido en el archivo `.gitignore`.

---

## Instalación y Desarrollo

Sigue estos pasos para levantar el entorno de desarrollo local:

1. **Clonar el repositorio:**
```bash
git clone <URL_DEL_REPOSITORIO>
cd tronex001

```


2. **Instalar dependencias:**
```bash
npm install

```


3. **Ejecutar el servidor de desarrollo local:**
```bash
npm run dev

```


El portal estará disponible por defecto en `http://localhost:5173`.
4. **Validar tipos y compilar para producción:**
```bash
npm run build

```


5. **Ejecutar el linter para verificar buenas prácticas:**
```bash
npm run lint

```



---

## 🧠 Detalles Técnicos de Implementación

### Mapeador Extensible (Principio Open/Closed)

La extracción y formateo de los campos personalizados (*Custom Fields*) de ClickUp se rige bajo un objeto de mapeo estratégico en `src/utils/formatters.ts`. Si se añade un nuevo tipo de componente en los formularios de ClickUp, basta con extender la estrategia sin modificar la función principal de lectura:

```typescript
const fieldFormatters: Record<string, (value: any) => string> = {
  array: (val) => val.map((v: any) => v.name || v).join(', '),
  object: (val) => val.name || JSON.stringify(val),
  date: (val) => (!isNaN(Number(val)) ? formatDate(val.toString()) : String(val)),
  // El principio OCP permite añadir nuevos formateadores aquí de forma ágil.
};

```

### Gestión Automática de Límites en Cargas de Archivos

En `clickupService.ts`, la función `uploadAttachment` utiliza el objeto nativo `FormData`. Al omitir manualmente la cabecera `Content-Type: multipart/form-data`, el navegador inyecta el tipo de contenido adjuntando de manera dinámica el `boundary` requerido por la API de ClickUp para procesar el flujo binario correctamente.