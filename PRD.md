# Planning Guide

Una aplicación web profesional para visualizar mapas 3D de ArcGIS con controles interactivos, opciones de personalización, y una experiencia de usuario moderna y fluida.

**Experience Qualities**:
1. **Inmersivo** - El mapa debe dominar la experiencia visual, permitiendo al usuario sumergirse completamente en el contenido geoespacial 3D
2. **Intuitivo** - Los controles deben ser descubribles y fáciles de usar, sin necesidad de instrucciones
3. **Profesional** - La interfaz debe proyectar credibilidad técnica y pulcritud visual apropiada para uso corporativo

**Complexity Level**: Light Application (multiple features with basic state)
  - Incluye visualización de iframe, panel de controles, opciones de aspecto ratio, modo fullscreen, y persistencia de preferencias del usuario

## Essential Features

### Visualización del Mapa 3D
- **Functionality**: Renderiza el visor 3D de ArcGIS en un iframe responsive con aspect ratio configurable
- **Purpose**: Proporcionar acceso visual completo al contenido geoespacial
- **Trigger**: Carga automática al abrir la aplicación
- **Progression**: Usuario abre app → Mapa se carga con animación suave → Controles aparecen discretamente
- **Success criteria**: El mapa carga correctamente, es responsive, y se adapta a diferentes tamaños de pantalla

### Panel de Controles
- **Functionality**: Barra lateral deslizable con opciones para cambiar aspect ratio, activar fullscreen, y ajustar configuraciones
- **Purpose**: Dar al usuario control sobre cómo visualiza el mapa sin saturar la interfaz
- **Trigger**: Click en botón de menú flotante
- **Progression**: Usuario hace click en ícono → Panel se desliza desde el lado → Usuario ajusta opciones → Cambios se aplican instantáneamente → Panel se cierra
- **Success criteria**: Panel se abre/cierra suavemente, los cambios son inmediatos, y las preferencias persisten

### Selector de Aspect Ratio
- **Functionality**: Permite cambiar entre proporciones 16:9, 4:3, 21:9, y ajuste automático (altura completa)
- **Purpose**: Adaptarse a diferentes necesidades de presentación y dispositivos
- **Trigger**: Selección desde el panel de controles
- **Progression**: Usuario abre panel → Selecciona ratio deseado → Mapa se ajusta con transición suave
- **Success criteria**: Los cambios de proporción son fluidos y el mapa permanece centrado y legible

### Modo Fullscreen
- **Functionality**: Expande el mapa para ocupar toda la ventana del navegador
- **Purpose**: Maximizar el espacio de visualización para presentaciones o análisis detallado
- **Trigger**: Click en botón de fullscreen o tecla 'F'
- **Progression**: Usuario activa fullscreen → Interfaz se expande → Controles se minimizan → Usuario presiona ESC o hace click para salir
- **Success criteria**: Transición suave, fácil salida, controles accesibles en modo fullscreen

### Persistencia de Preferencias
- **Functionality**: Guarda aspect ratio preferido y otras configuraciones del usuario
- **Purpose**: Recordar preferencias entre sesiones para mejor experiencia
- **Trigger**: Automático al cambiar cualquier configuración
- **Progression**: Usuario cambia configuración → Se guarda automáticamente → Al volver, configuración se restaura
- **Success criteria**: Preferencias persisten correctamente usando useKV

## Edge Case Handling

- **Error de carga del iframe** - Mostrar mensaje de error amigable con opción de recargar
- **URL de mapa inválida** - Validar y mostrar placeholder informativo
- **Dispositivos móviles pequeños** - Adaptar controles a modo compacto, ocultar elementos no críticos
- **Conexión lenta** - Mostrar skeleton loader mientras carga el iframe
- **Navegadores sin soporte fullscreen** - Ocultar o deshabilitar botón de fullscreen
- **Dimensiones extremas de ventana** - Establecer límites mínimos y máximos razonables

## Design Direction

La interfaz debe sentirse moderna, limpia y técnica, con una estética que recuerda a herramientas profesionales de GIS y cartografía. Debe priorizar el contenido (el mapa) sobre los controles, con una interfaz minimalista que "desaparece" cuando no se necesita. El diseño debe ser elegante y serio, proyectando profesionalismo y confiabilidad.

## Color Selection

**Triadic** - Usando una paleta de colores técnicos que evoca precisión y profesionalismo, con tonos azules (tecnología), verdes (geográfico), y naranjas cálidos (acción) para crear jerarquía visual clara.

- **Primary Color**: Azul profundo oscuro (oklch(0.25 0.05 250)) - Comunica profesionalismo, tecnología y confiabilidad, usado en header y elementos principales
- **Secondary Colors**: Verde azulado (oklch(0.45 0.08 180)) para elementos de soporte y estados activos, proyectando un sentimiento cartográfico/geográfico
- **Accent Color**: Naranja cálido (oklch(0.65 0.15 45)) para botones de acción y elementos interactivos que requieren atención
- **Foreground/Background Pairings**:
  - Background (Gris muy claro oklch(0.97 0 0)): Foreground oscuro (oklch(0.2 0.02 250)) - Ratio 12.8:1 ✓
  - Card (Blanco oklch(1 0 0)): Foreground oscuro (oklch(0.2 0.02 250)) - Ratio 14.5:1 ✓
  - Primary (Azul oscuro oklch(0.25 0.05 250)): Foreground claro (oklch(0.98 0 0)) - Ratio 11.2:1 ✓
  - Secondary (Verde azulado oklch(0.45 0.08 180)): Foreground claro (oklch(0.98 0 0)) - Ratio 5.1:1 ✓
  - Accent (Naranja oklch(0.65 0.15 45)): Foreground oscuro (oklch(0.15 0.02 250)) - Ratio 6.8:1 ✓
  - Muted (Gris claro oklch(0.92 0 0)): Muted foreground (oklch(0.45 0.02 250)) - Ratio 4.9:1 ✓

## Font Selection

La tipografía debe ser técnica pero legible, con una jerarquía clara que facilite el escaneo rápido. Se usará **Inter** como fuente principal por su excelente legibilidad en pantalla y su carácter moderno y neutral, perfecta para aplicaciones profesionales.

- **Typographic Hierarchy**:
  - H1 (Título principal): Inter Bold / 32px / tracking -0.02em / leading tight
  - H2 (Subtítulos de sección): Inter Semibold / 20px / tracking -0.01em / leading snug
  - H3 (Etiquetas de control): Inter Medium / 14px / tracking 0 / leading normal / uppercase con opacity 0.7
  - Body (Texto general): Inter Regular / 16px / tracking 0 / leading relaxed
  - Small (Descripciones): Inter Regular / 14px / tracking 0 / leading normal / opacity 0.8
  - Button Text: Inter Medium / 15px / tracking 0.01em

## Animations

Las animaciones deben ser sutiles y funcionales, comunicando cambios de estado y transiciones espaciales sin distraer del contenido principal. El objetivo es crear una sensación de fluidez y respuesta inmediata.

- **Purposeful Meaning**: Usar animaciones para comunicar transiciones de estado (panel abriendo/cerrando), cambios de configuración (aspect ratio cambiando), y feedback de interacción (hover en botones)
- **Hierarchy of Movement**: 
  - Primario: Transiciones de panel lateral (300ms ease-out)
  - Secundario: Cambios de aspect ratio del mapa (400ms ease-in-out)
  - Terciario: Efectos hover y estados de botones (150ms ease)
  - Micro: Tooltips y feedback visual (100ms)

## Component Selection

- **Components**: 
  - Sheet (shadcn) - Para el panel lateral de controles con deslizamiento suave
  - Button (shadcn) - Para todos los controles interactivos, con variantes outline y ghost
  - RadioGroup (shadcn) - Para selector de aspect ratio
  - Separator (shadcn) - Para dividir secciones en el panel
  - Tooltip (shadcn) - Para explicar controles sin saturar
  - Card (shadcn) - Para contener el iframe del mapa con bordes suaves
  
- **Customizations**: 
  - Botón flotante personalizado para abrir panel (posición fixed con elevación)
  - Componente de iframe wrapper custom con aspect ratio dinámico
  - Indicador de carga skeleton personalizado
  
- **States**: 
  - Botones: Default con sombra sutil → Hover con elevación aumentada → Active con escala 0.98 → Disabled con opacity 0.5
  - Panel: Closed (translateX -100%) → Opening (ease-out) → Open (translateX 0) → Closing (ease-in)
  - Iframe: Loading (skeleton) → Loaded (fade in) → Error (mensaje con retry)
  
- **Icon Selection**: 
  - @phosphor-icons/react:
    - SlidersHorizontal - Control panel toggle
    - ArrowsOut - Fullscreen mode
    - X - Cerrar panel
    - ArrowCounterClockwise - Reload/retry
    - Monitor, DeviceMobile - Aspect ratio options
  
- **Spacing**: 
  - Contenedor principal: p-0 (sin padding para iframe full)
  - Panel lateral: p-6, gap-6 entre secciones
  - Grupos de controles: gap-4
  - Botones flotantes: fixed con inset offsets de 4 (1rem)
  - Elementos de lista: py-2, gap-2
  
- **Mobile**: 
  - Breakpoint: 768px
  - Panel se convierte en drawer de altura parcial desde abajo
  - Botón flotante se mueve a esquina inferior derecha
  - Aspect ratio se ajusta automáticamente a altura completa en móvil
  - Texto de controles reduce a 14px
  - Touch targets mínimo 44x44px mantenido
