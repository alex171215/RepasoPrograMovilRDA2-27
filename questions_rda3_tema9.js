const questionsRDA3Tema9 = [
    {
        "question": "¿Qué es técnicamente una 'God Activity' en el contexto de las aplicaciones Android antiguas?",
        "options": [
            "Una Activity que se registra como Singleton global y gestiona el NavController principal.",
            "Una Activity que ejecuta corrutinas en el hilo principal para acelerar el renderizado de Compose.",
            "Una Activity que implementa múltiples interfaces de Jetpack para acceder al Binder del sistema.",
            "Una Activity que centraliza excesivas responsabilidades: Interfaz, Datos, Red y Lógica de negocio en una sola clase."
        ],
        "correctIndex": 3,
        "feedback": "La God Activity es el antipatrón donde una sola clase asume responsabilidades de UI, datos, red y lógica; esto genera código espagueti, imposibilidad de testeo unitario y memory leaks al rotar la pantalla.",
        "distractorReasons": [
            "El patrón Singleton y el NavController son componentes independientes, no definen el antipatrón God Activity.",
            "Ejecutar corrutinas en el hilo principal es un error de concurrencia distinto, no tiene relación con el concepto de God Activity.",
            "Implementar interfaces de Jetpack no define a una God Activity; es una práctica normal en Android.",
            null
        ]
    },
    {
        "question": "¿Cuál de las siguientes consecuencias críticas produce una God Activity según los documentos de la materia?",
        "options": [
            "Obliga al compilador K2 a ejecutar todas las corrutinas en el Dispatcher.Main.",
            "Genera conflictos en el sistema de tipos de Kotlin al mezclar nullable con non-null.",
            "Hace inviable el Unit Testing porque la lógica está acoplada al framework de Android.",
            "Impide el uso de StateFlow y obliga a usar LiveData en su lugar."
        ],
        "correctIndex": 2,
        "feedback": "El instructor señala explícitamente que la God Activity hace el Unit Testing inviable porque al estar acoplada al framework de Android no se puede probar la lógica de forma aislada.",
        "distractorReasons": [
            "El Dispatcher.Main no tiene relación con el antipatrón God Activity; es un concepto de concurrencia independiente.",
            "El sistema de tipos de Kotlin y la null-safety son conceptos de lenguaje, no consecuencias de la God Activity.",
            null,
            "StateFlow y LiveData son herramientas de observabilidad; no se ven afectadas por el antipatrón God Activity."
        ]
    },
    {
        "question": "En la analogía del restaurante centralizado usada por el instructor, ¿a qué equivale el empleado que cocina, cobra, atiende y limpia al mismo tiempo?",
        "options": [
            "Al Domain Layer que contiene las reglas de negocio puras.",
            "Al Repository que unifica fuentes locales y remotas.",
            "A la God Activity que centraliza todas las responsabilidades del sistema.",
            "Al ViewModel que expone el StateFlow a la UI."
        ],
        "correctIndex": 2,
        "feedback": "El instructor usa al empleado omnipotente del restaurante como analogía directa de la God Activity: si una sola tarea falla o se retrasa, todo el sistema se paraliza, igual que el Hilo Principal bloqueado por demasiadas responsabilidades.",
        "distractorReasons": [
            "El Domain Layer contiene lógica de negocio pura e independiente; es precisamente lo opuesto a la saturación.",
            "El Repository es el mediador entre datos locales y remotos; no representa la saturación de responsabilidades.",
            null,
            "El ViewModel es el mediador reactivo entre UI y datos; no representa el antipatrón de responsabilidad total."
        ]
    },
    {
        "question": "¿Qué significa SoC (Separation of Concerns) en la arquitectura de aplicaciones Android?",
        "options": [
            "Dividir la aplicación en módulos de UI Layer, Business Logic y Data Layer con responsabilidades únicas y bien definidas.",
            "Configurar múltiples NavControllers para aislar los flujos de navegación por pantalla.",
            "Usar sealed classes distintas para cada estado de red que retorne Retrofit.",
            "Separar el código Kotlin del código Java dentro del mismo paquete usando carpetas distintas."
        ],
        "correctIndex": 0,
        "feedback": "SoC divide la responsabilidad en tres capas: la UI Layer maneja visualización, la Business Logic contiene el 'cerebro' que orquesta datos, y la Data Layer provee la verdad única. Esta es la base de MVVM y Clean Architecture.",
        "distractorReasons": [
            null,
            "El uso de NavControllers es un tema de navegación, no de separación de responsabilidades a nivel arquitectónico.",
            "Las sealed classes para estados de red son una herramienta de modelado; no definen el principio de SoC.",
            "Separar archivos Kotlin de Java es una práctica de organización de código, no tiene relación con el principio arquitectónico SoC."
        ]
    },
    {
        "question": "En el patrón MVVM, ¿cuál es el rol específico del ViewModel?",
        "options": [
            "Retenedor de estado y gestor de la lógica de presentación que actúa como mediador reactivo.",
            "Acceder directamente a la base de datos Room y ejecutar las consultas SQL.",
            "Compilar el árbol de composición de Compose y delegar el dibujo al Canvas de Android.",
            "Renderizar los Composables y manejar los eventos táctiles del usuario."
        ],
        "correctIndex": 0,
        "feedback": "El ViewModel actúa como mediador reactivo entre la View y el Model: retiene el estado (StateFlow), procesa eventos del usuario y transforma datos del dominio en estados listos para mostrar. No renderiza ni accede directamente a datos.",
        "distractorReasons": [
            null,
            "Acceder directamente a Room y ejecutar SQL es responsabilidad de la Data Layer (DAOs/Repository), no del ViewModel.",
            "La compilación del árbol de Compose es tarea interna del framework; el ViewModel no tiene conocimiento de Canvas.",
            "Renderizar Composables y manejar eventos táctiles es la responsabilidad de la View (Composables), no del ViewModel."
        ]
    },
    {
        "question": "¿Qué es el Flujo Unidireccional de Datos (UDF) en la arquitectura MVVM?",
        "options": [
            "Un patrón donde el estado fluye hacia abajo (ViewModel → UI) y los eventos fluyen hacia arriba (UI → ViewModel).",
            "Una estrategia donde los datos pasan del Repository a la red sin pasar por el ViewModel.",
            "Un flujo donde Retrofit envía respuestas HTTP directamente a los Composables.",
            "Un mecanismo donde la UI escribe directamente en Room y el ViewModel lee los cambios."
        ],
        "correctIndex": 0,
        "feedback": "UDF establece que el estado fluye hacia abajo (el ViewModel emite estados que la UI observa) y los eventos fluyen hacia arriba (las acciones del usuario se notifican al ViewModel). La View NUNCA altera directamente la variable de estado.",
        "distractorReasons": [
            null,
            "Que los datos vayan del Repository a la red sin pasar por el ViewModel rompe la jerarquía de Clean Architecture.",
            "Que Retrofit envíe respuestas directamente a los Composables elimina el ViewModel y viola el patrón MVVM.",
            "Que la UI escriba en Room directamente rompe SoC y UDF; viola la arquitectura recomendada."
        ]
    },
    {
        "question": "¿Por qué el instructor afirma que 'MVVM no es suficiente' por sí solo?",
        "options": [
            "Porque si la lógica de negocio se inyecta en el ViewModel directamente, este se convierte en una 'nueva God Activity'.",
            "Porque MVVM no soporta corrutinas y requiere callbacks de Java para la concurrencia.",
            "Porque MVVM no permite separar archivos de UI de archivos de datos en el mismo módulo.",
            "Porque MVVM solo funciona con LiveData y no es compatible con StateFlow."
        ],
        "correctIndex": 0,
        "feedback": "El instructor advierte: hardcodear lógica de negocio en el ViewModel es el primer paso hacia un código insostenible. MVVM organiza la interfaz pero no resuelve la arquitectura global; para eso se necesita Clean Architecture como complemento.",
        "distractorReasons": [
            null,
            "MVVM es completamente compatible con corrutinas y StateFlow; esta afirmación es técnicamente incorrecta.",
            "La organización de archivos no es la limitación de MVVM que menciona el instructor.",
            "StateFlow y LiveData son intercambiables en MVVM; la compatibilidad no es el problema descrito."
        ]
    },
    {
        "question": "En Clean Architecture, ¿cuál es la regla de dependencia fundamental?",
        "options": [
            "Las dependencias siempre fluyen hacia afuera, del dominio hacia la infraestructura.",
            "La Data Layer puede importar directamente clases del Domain Layer y de la UI Layer.",
            "Las dependencias siempre fluyen hacia adentro, protegiendo el núcleo de negocio.",
            "El Domain Layer depende del Data Layer para obtener las implementaciones de los repositorios."
        ],
        "correctIndex": 2,
        "feedback": "La regla de Clean Architecture: las dependencias siempre deben fluir hacia adentro. El Domain Layer es independiente de todo; la Data Layer implementa las interfaces del Dominio; la Presentation Layer depende exclusivamente del Dominio.",
        "distractorReasons": [
            "Fluir hacia afuera es exactamente lo contrario; en Clean Architecture el flujo de dependencias es hacia el núcleo.",
            "Que la Data Layer importe de UI Layer violaría directamente la regla de dependencia de Clean Architecture.",
            null,
            "El Domain Layer NO depende del Data Layer; es al revés: la Data Layer implementa las interfaces que el Dominio define."
        ]
    },
    {
        "question": "¿Qué función cumple la interfaz Repository en el Domain Layer de Clean Architecture?",
        "options": [
            "Definir las capacidades del sistema sin acoplarse a implementaciones técnicas específicas (SQL, Firebase).",
            "Gestionar el ciclo de vida de las corrutinas y cancelarlas cuando el ViewModel se destruye.",
            "Serializar las respuestas JSON de Retrofit a objetos Kotlin usando reflexión dinámica.",
            "Implementar las consultas SQL directamente usando Room sin anotaciones adicionales."
        ],
        "correctIndex": 0,
        "feedback": "La interfaz Repository en el Dominio define el contrato (qué puede hacer el sistema), no el cómo. Garantiza que el dominio dicte las reglas sin importar si los datos vienen de Room, Firebase o una API REST.",
        "distractorReasons": [
            null,
            "Gestionar el ciclo de vida de corrutinas es responsabilidad del viewModelScope, no de la interfaz Repository.",
            "La serialización JSON es una responsabilidad de la infraestructura (Data Layer), no del contrato del Dominio.",
            "Implementar SQL con Room es responsabilidad de la Data Layer; el dominio solo define la interfaz, nunca la implementación."
        ]
    },
    {
        "question": "¿Qué característica define a un Use Case (caso de uso) en Clean Architecture?",
        "options": [
            "Encapsula una única acción del sistema y es Kotlin puro sin conocimiento del framework Android.",
            "Es una clase que renderiza la pantalla basándose en el estado emitido por el ViewModel.",
            "Es una clase que accede a la base de datos Room mediante anotaciones @Query.",
            "Gestiona la navegación entre pantallas usando el NavController del grafo de navegación."
        ],
        "correctIndex": 0,
        "feedback": "El UseCase encapsula UNA sola intención del usuario, es Kotlin puro (no conoce nada de Android: Activities ni Context), y actúa como mediador entre UI y datos. Su pureza es lo que permite testeo unitario rápido y preciso.",
        "distractorReasons": [
            null,
            "Renderizar pantallas según el estado es responsabilidad de la View (Composables), no de un Use Case.",
            "Acceder a Room con @Query es responsabilidad de los DAOs en la Data Layer, no de un Use Case del dominio.",
            "Gestionar la navegación con NavController es responsabilidad de la capa de presentación, no del dominio."
        ]
    },
    {
        "question": "En el ViewModel, ¿por qué el MutableStateFlow debe ser privado?",
        "options": [
            "Porque Retrofit no puede serializar un MutableStateFlow público en sus interfaces tipadas.",
            "Para que el compilador K2 pueda optimizarlo y reducir el consumo de CPU durante la recomposición.",
            "Porque Room requiere que los flujos mutables sean privados para evitar conflictos con @Transaction.",
            "Para encapsular la mutabilidad y evitar que la UI altere el estado de negocio accidentalmente."
        ],
        "correctIndex": 3,
        "feedback": "La inmutabilidad del estado expuesto garantiza que la vista no altere la lógica de negocio accidentalmente. El ViewModel expone `uiState: StateFlow` (solo lectura via asStateFlow()) y guarda `_uiState: MutableStateFlow` como privado.",
        "distractorReasons": [
            "Retrofit trabaja con interfaces HTTP; no serializa StateFlows. Esta afirmación es técnicamente absurda.",
            "El compilador K2 no tiene conocimiento del modificador de visibilidad; la optimización no depende de si el StateFlow es privado.",
            "Room y @Transaction son componentes de persistencia que no tienen relación con la visibilidad del StateFlow.",
            null
        ]
    },
    {
        "question": "¿Qué diferencia existe entre `_uiState` y `uiState` en la implementación del ViewModel?",
        "options": [
            "`_uiState` es el flujo observable por la UI, `uiState` es el flujo mutable interno.",
            "`_uiState` es el MutableStateFlow privado; `uiState` es el StateFlow de solo lectura que expone la UI.",
            "`_uiState` almacena datos en Room; `uiState` los obtiene de Retrofit para mostrarlos.",
            "`_uiState` se ejecuta en Dispatchers.IO y `uiState` se ejecuta en Dispatchers.Main."
        ],
        "correctIndex": 1,
        "feedback": "El patrón correcto: `_uiState` (MutableStateFlow privado) encapsula la mutabilidad; solo el ViewModel emite nuevos estados. `uiState` (StateFlow de solo lectura via asStateFlow()) es el que la UI observa con collectAsState().",
        "distractorReasons": [
            "Es exactamente al revés; confunde cuál es mutable y cuál es de solo lectura.",
            null,
            "Ninguno de los dos almacena ni obtiene datos de Room ni Retrofit; ambos son representaciones del estado en memoria.",
            "Los Dispatchers son para corrutinas; no tienen relación con la diferencia entre MutableStateFlow y StateFlow."
        ]
    },
    {
        "question": "¿Qué hace `collectAsState()` en un Composable?",
        "options": [
            "Registra el Composable en el NavGraph para que el NavController pueda navegar hacia él.",
            "Aplica una animación de transición cada vez que el estado del ViewModel cambia.",
            "Lanza una corrutina en Dispatchers.IO para obtener datos de Room sin bloquear la UI.",
            "Convierte el StateFlow del ViewModel en un State<T> que Compose puede observar para recomponerse automáticamente."
        ],
        "correctIndex": 3,
        "feedback": "collectAsState() transforma flujos reactivos (StateFlow) en estados que Compose puede observar para recomponerse automáticamente. Cuando el ViewModel emite un nuevo estado, Compose redibuja selectivamente los componentes que dependen de ese estado.",
        "distractorReasons": [
            "El registro de destinos en el NavGraph se hace con la función composable{} dentro del NavHost, no con collectAsState().",
            "collectAsState() no produce animaciones; solo observa el flujo de estado. Las animaciones requieren APIs específicas de Compose.",
            "Lanzar corrutinas en Dispatchers.IO es responsabilidad del viewModelScope dentro del ViewModel, no de collectAsState() en la UI.",
            null
        ]
    },
    {
        "question": "¿Por qué Android destruye y recrea la Activity automáticamente al rotar la pantalla?",
        "options": [
            "Para cargar los recursos óptimos (layouts, dimensiones) adaptados a la nueva orientación.",
            "Para forzar una nueva compilación JIT del bytecode y mejorar el rendimiento de Compose.",
            "Para limpiar el StateFlow del ViewModel y evitar memory leaks por referencias cíclicas.",
            "Para desconectar el hilo de Dispatchers.IO y liberar la memoria de las corrutinas activas."
        ],
        "correctIndex": 0,
        "feedback": "Android destruye y recrea la Activity en rotación para cargar los recursos más apropiados para cada orientación (layouts landscape/portrait, dimensiones). Este es el comportamiento estándar del sistema que el ViewModel resuelve para preservar el estado.",
        "distractorReasons": [
            null,
            "La compilación JIT ocurre al instalar/actualizar la app, no al rotar la pantalla; Compose no necesita recompilar bytecode.",
            "El StateFlow del ViewModel sobrevive a las rotaciones precisamente porque el ViewModel NO se destruye; no hay memory leak por esto.",
            "El Dispatcher.IO y las corrutinas del viewModelScope sobreviven a la recreación de la Activity."
        ]
    },
    {
        "question": "¿Qué rol cumple el ViewModelStore en el mecanismo de supervivencia del ViewModel?",
        "options": [
            "Es la corrutina interna que cancela las operaciones pendientes al destruir la Activity.",
            "Es la interfaz que los DAOs de Room implementan para notificar cambios al ViewModel.",
            "Es la anotación que marca al ViewModel como persistente ante cambios de configuración.",
            "Es la bodega física en RAM (HashMap) que almacena las instancias del ViewModel entre recreaciones."
        ],
        "correctIndex": 3,
        "feedback": "ViewModelStore es la 'bodega' física en RAM implementada como un HashMap que almacena las instancias del ViewModel. Esta bodega se extrae de la Activity y se guarda en NonConfigurationInstances antes de la destrucción, preservando el estado.",
        "distractorReasons": [
            "Las corrutinas se gestionan con viewModelScope; ViewModelStore es el contenedor de instancias, no un mecanismo de cancelación.",
            "Los DAOs de Room implementan las interfaces del dominio, no ViewModelStore; ambos son componentes completamente distintos.",
            "No existe una anotación llamada @PersistentViewModel; el mecanismo es el ViewModelStore, no una anotación.",
            null
        ]
    },
    {
        "question": "¿Qué es NonConfigurationInstances en el ciclo de vida de Android?",
        "options": [
            "Una clase estática que retiene referencias del ViewModelStore entre destrucciones de la Activity.",
            "El mecanismo de Room que persiste las entidades al disco durante los cambios de configuración.",
            "Una interfaz de Compose que evita la recomposición de nodos estables en el árbol visual.",
            "Una anotación que marca los campos del ViewModel como inmutables para Dispatchers.Default."
        ],
        "correctIndex": 0,
        "feedback": "NonConfigurationInstances es una clase estática interna de Activity que retiene referencias entre destrucciones. Contiene al ViewModelStore, garantizando que las instancias del ViewModel sobrevivan a rotaciones y cambios de configuración.",
        "distractorReasons": [
            null,
            "Room persiste datos en disco mediante SQLite; NonConfigurationInstances es un mecanismo en RAM del framework de Android.",
            "Compose tiene su propio mecanismo de estabilidad (Stable/Immutable); NonConfigurationInstances es parte de Activity, no de Compose.",
            "No existe ninguna anotación de este nombre; Dispatchers.Default es un contexto de corrutinas sin relación con esta clase."
        ]
    },
    {
        "question": "¿En qué escenario crítico resulta insuficiente el ViewModel solo, necesitando SavedStateHandle?",
        "options": [
            "Cuando el sistema mata el proceso completo de la app por falta de RAM (Process Death).",
            "Cuando el NavController necesita pasar argumentos tipados entre pantallas.",
            "Cuando Retrofit retorna un error HTTP 404 y la UI debe mostrar el estado de error.",
            "Cuando el usuario rota la pantalla y los Composables necesitan recomponerse."
        ],
        "correctIndex": 0,
        "feedback": "El ViewModel sobrevive a rotaciones pero NO a la muerte del proceso por el sistema. SavedStateHandle actúa como un mapa clave-valor serializado al disco que sobrevive incluso a la eliminación completa del proceso, permitiendo que la UI se autorepare.",
        "distractorReasons": [
            null,
            "El NavController pasa argumentos a través del sistema de rutas tipadas; eso es independiente de SavedStateHandle.",
            "Un error HTTP 404 se maneja con una sealed class de estados de red; no tiene relación con SavedStateHandle.",
            "Para rotaciones de pantalla, el ViewModel por sí solo es suficiente; ese es exactamente su caso de uso principal."
        ]
    },
    {
        "question": "¿Cómo se integra SavedStateHandle en el ViewModel?",
        "options": [
            "Mediante la anotación @SavedState en el constructor del ViewModel.",
            "Declarándolo en el constructor del ViewModel; el sistema lo inyecta transparentemente.",
            "Importando manualmente el archivo savedstate.json desde la carpeta assets del proyecto.",
            "Usando el método viewModel.saveState() en el onPause() de la Activity."
        ],
        "correctIndex": 1,
        "feedback": "SavedStateHandle se integra directamente en el constructor del ViewModel de forma transparente. El sistema lo inyecta sin configuración adicional, lo que lo hace conveniente para garantizar la resiliencia total del estado de la UI.",
        "distractorReasons": [
            "No existe la anotación @SavedState; la integración de SavedStateHandle es por constructor, no por anotación.",
            null,
            "No existe un archivo savedstate.json; SavedStateHandle es un mecanismo en memoria del framework, no un archivo externo.",
            "No existe el método viewModel.saveState(); el guardado es automático gestionado por el sistema, no manual en callbacks."
        ]
    },
    {
        "question": "En el patrón MVVM con Compose, ¿qué regla de buenas prácticas aplica a las funciones @Composable?",
        "options": [
            "Deben inicializar el ViewModel internamente usando ViewModelProvider.Factory.",
            "Pueden modificar el _uiState del ViewModel directamente si está marcado como internal.",
            "Pueden acceder directamente al Repository para evitar la indirección del ViewModel.",
            "No deben contener lógica condicional compleja ni accesos a datos; solo proyectan el estado."
        ],
        "correctIndex": 3,
        "feedback": "Las funciones @Composable son renderización pura del estado: no toman decisiones de negocio, solo proyectan los datos recibidos. El instructor lo llama explícitamente como la regla 'Prohibido Lógica en la UI'.",
        "distractorReasons": [
            "Inicializar ViewModelProvider.Factory manualmente es un patrón heredado; hoy se usa el delegado viewModel() de Compose.",
            "El _uiState es privado por diseño; modificarlo desde fuera del ViewModel rompe la inmutabilidad del estado expuesto.",
            "Acceder directamente al Repository desde la UI viola SoC y la arquitectura MVVM; ese acceso solo corresponde al ViewModel.",
            null
        ]
    },
    {
        "question": "¿Qué diferencia existe entre cómo Android e iOS manejan la rotación de pantalla?",
        "options": [
            "Ambas plataformas destruyen la instancia pero iOS usa CoreData para persistir el estado.",
            "Android destruye y recrea la Activity automáticamente; iOS mantiene la instancia y solo actualiza el layout.",
            "Android mantiene la instancia y actualiza el layout; iOS destruye y recrea la Activity.",
            "Android usa onSaveInstanceState únicamente en iOS; en Android se usa viewWillTransition."
        ],
        "correctIndex": 1,
        "feedback": "Según la tabla comparativa del instructor: Android destruye y recrea la Activity automáticamente al rotar (requiere ViewModel o SavedStateHandle). iOS mantiene la instancia del ViewController y solo actualiza el layout via viewWillTransition.",
        "distractorReasons": [
            "CoreData es el ORM de persistencia de iOS, no un mecanismo de manejo de rotaciones.",
            null,
            "Es exactamente al revés: es Android quien destruye y recrea, e iOS quien mantiene la instancia.",
            "onSaveInstanceState es exclusivo de Android; viewWillTransition es exclusivo de iOS. No se intercambian entre plataformas."
        ]
    },
    {
        "question": "¿Qué es ViewModelStoreOwner?",
        "options": [
            "El método del ciclo de vida que persiste el estado del ViewModel al disco del dispositivo.",
            "El anotador que habilita el inyección de dependencias en el constructor del ViewModel.",
            "La interfaz implementada por Activities que las convierte en dueñas de la 'bodega' de ViewModels.",
            "La corrutina de larga duración que mantiene al ViewModel vivo durante la navegación."
        ],
        "correctIndex": 2,
        "feedback": "ViewModelStoreOwner es la interfaz que implementan las Activities (y Fragments) para actuar como 'dueños' del ViewModelStore, es decir, de la bodega que almacena las instancias del ViewModel durante los cambios de configuración.",
        "distractorReasons": [
            "Persistir al disco es responsabilidad de SavedStateHandle, no de ViewModelStoreOwner.",
            "La inyección en el constructor se gestiona con Hilt o manualmente; ViewModelStoreOwner no es un anotador.",
            null,
            "No existe ninguna corrutina de este nombre; el ViewModel sobrevive por el mecanismo de ViewModelStore, no por una corrutina."
        ]
    },
    {
        "question": "¿A qué equivale en iOS el patrón MVVM con StateFlow de Android, según el análisis comparativo del instructor?",
        "options": [
            "Al patrón Singleton con CoreData y URLSession para gestionar el estado global.",
            "Al patrón MVC clásico de Objective-C con IBOutlet e IBAction en Interface Builder.",
            "Al enfoque MVVM-C (Coordinator) con Combine o SwiftUI con @StateObject/@ObservableObject.",
            "Al uso de UINavigationController con delegates para la comunicación entre pantallas."
        ],
        "correctIndex": 2,
        "feedback": "El instructor compara que Android usa MVVM con StateFlow/Coroutines mientras iOS converge hacia MVVM con Combine/@StateObject en SwiftUI. Ambas plataformas convergen hacia modelos reactivos y declarativos similares.",
        "distractorReasons": [
            "El Singleton con CoreData es un patrón de persistencia, no el equivalente de MVVM con StateFlow en la gestión de estado UI.",
            "MVC con UIKit e IBOutlet es el patrón heredado de iOS; el instructor compara arquitecturas modernas, no las antiguas.",
            null,
            "UINavigationController con delegates es un patrón imperativo clásico de UIKit, no el equivalente moderno en SwiftUI."
        ]
    },
    {
        "question": "En la capa de Presentation de Clean Architecture, ¿qué elementos la componen?",
        "options": [
            "Los DAOs, las Entities de Room y la interfaz AppDatabase.",
            "Solo los Use Cases y las Entities del dominio de negocio puro.",
            "Las implementaciones de Room, Retrofit y los repositorios de datos.",
            "La View (Composables) y el ViewModel que depende del Domain Layer."
        ],
        "correctIndex": 3,
        "feedback": "La Presentation Layer se compone de la View (funciones @Composable que renderizan la UI) y el ViewModel (que procesa eventos y expone el estado). Esta capa depende exclusivamente del Domain Layer para sus operaciones.",
        "distractorReasons": [
            "DAOs, Entities de Room y AppDatabase son componentes de la Data Layer de persistencia, no de la Presentation Layer.",
            "Use Cases y Entities son el corazón del Domain Layer (Core), no de la Presentation Layer.",
            "Room, Retrofit y repositorios son la Data Layer; es la capa más externa de Clean Architecture.",
            null
        ]
    },
    {
        "question": "¿Cuál es la responsabilidad técnica del Domain Layer (Core) en Clean Architecture?",
        "options": [
            "Contener la lógica de negocio pura y los Use Cases, sin depender de ninguna capa externa.",
            "Coordinar la navegación entre pantallas usando el NavController de Compose Navigation.",
            "Acceder a las APIs REST mediante Retrofit y persistir respuestas en Room.",
            "Renderizar la UI reactivamente basándose en el StateFlow del ViewModel."
        ],
        "correctIndex": 0,
        "feedback": "El Domain Layer es independiente de todo: no depende de Android, Room, Retrofit ni de la UI. Contiene la lógica de negocio pura y los Use Cases. La regla es explícita: 'No depende de nada (Independiente)'.",
        "distractorReasons": [
            null,
            "La navegación con NavController es un detalle de la Presentation Layer; el Domain Layer no conoce nada de Compose.",
            "Acceder a APIs y persistir en Room es responsabilidad de la Data Layer, la capa más externa.",
            "Renderizar la UI con StateFlow es responsabilidad de la Presentation Layer (View + ViewModel)."
        ]
    },
    {
        "question": "¿Qué problema resuelve el patrón Clean Architecture sobre MVVM según el instructor?",
        "options": [
            "Permite usar LiveData y StateFlow simultáneamente en el mismo ViewModel.",
            "Organiza el sistema en capas concéntricas, protegiendo al ViewModel de convertirse en una nueva God Activity.",
            "Habilita la compilación paralela del bytecode de Kotlin y Java en el mismo módulo.",
            "Resuelve la incompatibilidad entre corrutinas y el ciclo de vida de la Activity."
        ],
        "correctIndex": 1,
        "feedback": "MVVM organiza la interfaz pero si se inyecta toda la lógica de negocio en el ViewModel, este crece descontroladamente. Clean Architecture complementa a MVVM dividiendo el sistema en capas concéntricas donde el Domain Layer actúa como núcleo protegido.",
        "distractorReasons": [
            "LiveData y StateFlow pueden coexistir en MVVM sin necesidad de Clean Architecture.",
            null,
            "La compilación paralela de Kotlin y Java es una característica del compilador K2, no una ventaja de Clean Architecture.",
            "Las corrutinas y el ciclo de vida de Activity se coordinan via viewModelScope; Clean Architecture no resuelve este problema específico."
        ]
    },
    {
        "question": "En la implementación del ViewModel con manejo de errores, ¿qué bloque se usa para evitar que los errores bloqueen el hilo principal?",
        "options": [
            "Un bloque synchronized() alrededor de la llamada al Repository.",
            "Un interceptor de OkHttp configurado en el builder de Retrofit.",
            "Un @Transaction en el DAO de Room para garantizar atomicidad.",
            "Un bloque try-catch dentro de una corrutina de viewModelScope."
        ],
        "correctIndex": 3,
        "feedback": "El instructor muestra el patrón: dentro de viewModelScope.launch, se usa try { ... } catch (e: Exception) { _uiState.value = Error }. El try-catch dentro de la corrutina captura errores sin bloquear el Hilo Principal.",
        "distractorReasons": [
            "synchronized() es para exclusión mutua en concurrencia de hilos; no es el mecanismo para manejo de errores en MVVM.",
            "Los interceptores de OkHttp son para transformar peticiones/respuestas HTTP; no gestionan errores en el nivel del ViewModel.",
            "@Transaction garantiza ACID en operaciones de base de datos Room; no es un mecanismo de manejo de errores del ViewModel.",
            null
        ]
    },
    {
        "question": "¿Qué significa que la View en MVVM sea 'pasiva sin lógica de decisión'?",
        "options": [
            "Que todos los eventos táctiles los procesa el ViewModel internamente sin notificar a la UI.",
            "Que no puede observar el StateFlow del ViewModel porque esto correspondería al Repository.",
            "Que está bloqueada en Dispatchers.Main y no puede ejecutar ninguna operación de fondo.",
            "Que solo proyecta el estado recibido y delega cada acción del usuario como evento al ViewModel."
        ],
        "correctIndex": 3,
        "feedback": "La View es pasiva: no toma decisiones de negocio ni altera variables de estado. Cuando el usuario interactúa, la View emite un evento hacia el ViewModel (ej: viewModel.markComplete(it)) y luego solo proyecta el nuevo estado que recibe.",
        "distractorReasons": [
            "Es al contrario: la View recibe los eventos táctiles y los delega al ViewModel; el ViewModel no tiene acceso a los toques directamente.",
            "La View SÍ observa el StateFlow con collectAsState(); eso es precisamente como recibe los estados del ViewModel.",
            "La View no está 'bloqueada' en ningún Dispatcher; Dispatchers.Main es el hilo de UI normal de Android.",
            null
        ]
    },
    {
        "question": "¿Qué garantiza el uso del UDF (Flujo Unidireccional de Datos) en MVVM?",
        "options": [
            "Que Room y Retrofit compartan la misma instancia de caché para optimizar las llamadas HTTP.",
            "Que el compilador K2 detecte en tiempo de compilación todos los posibles estados nulos.",
            "Evitar inconsistencias de estado y facilitar significativamente la depuración del sistema.",
            "Que la capa de UI pueda escribir directamente en Room sin pasar por el ViewModel."
        ],
        "correctIndex": 2,
        "feedback": "El instructor señala dos ventajas del UDF: evita inconsistencias de estado (porque solo el ViewModel emite estados) y facilita la depuración (porque el flujo es predecible y unidireccional, no caótico ni bidireccional).",
        "distractorReasons": [
            "Room y Retrofit son independientes; UDF no tiene relación con compartir instancias de caché entre ellos.",
            "La detección de nulos en compilación es responsabilidad del sistema de tipos de Kotlin y del compilador, no del patrón UDF.",
            null,
            "Que la UI escriba directamente en Room viola UDF y SoC; es exactamente lo que el patrón pretende evitar."
        ]
    },
    {
        "question": "¿Qué significa el concepto de 'Single Source of Truth' (SSOT) en la arquitectura con ViewModel?",
        "options": [
            "Que el ViewModel es la única fuente legítima de estado para la UI, evitando copias del mismo dato en diferentes capas.",
            "Que el NavController es el único componente autorizado para modificar el estado de la pila de navegación.",
            "Que el compilador K2 genera un único ejecutable optimizado para cada configuración de pantalla.",
            "Que Room es la única fuente permitida para los datos locales en la arquitectura offline-first."
        ],
        "correctIndex": 0,
        "feedback": "SSOT en MVVM significa que el ViewModel es la única fuente legítima de estado: la UI nunca mantiene copias locales del estado; solo observa y proyecta lo que el ViewModel emite. Esto garantiza consistencia y elimina estados contradictorios.",
        "distractorReasons": [
            null,
            "El NavController gestiona la pila de navegación, que es independiente del concepto de SSOT del estado de UI.",
            "El compilador K2 genera bytecode optimizado para la JVM; no tiene relación con el principio arquitectónico de SSOT.",
            "Room puede ser SSOT de datos locales, pero en el contexto de MVVM el instructor habla del ViewModel como SSOT del estado de UI."
        ]
    },
    {
        "question": "¿En qué consiste el 'Contrato del Dominio' representado por AcademicTaskRepository?",
        "options": [
            "Una clase que implementa las consultas SQL de Room para gestionar las tareas académicas.",
            "Una interfaz que define operaciones puras (getAllTasks, saveTask, deleteTask) sin acoplarse a ninguna tecnología de persistencia.",
            "Un objeto Singleton que almacena en caché las tareas obtenidas de la API REST.",
            "Un ViewModel especializado que coordina múltiples casos de uso de la aplicación académica."
        ],
        "correctIndex": 1,
        "feedback": "El AcademicTaskRepository define el contrato: qué puede hacer el sistema (getAllTasks, saveTask, deleteTask) sin importar si se implementa con Room, Firebase o cualquier otro motor. Es la interfaz que el dominio define y la Data Layer implementa.",
        "distractorReasons": [
            "Implementar consultas SQL de Room es la responsabilidad de la clase concreta que implementa la interfaz, no del contrato del Dominio.",
            null,
            "Un Singleton con caché es un patrón de optimización de la Data Layer, no la definición del contrato del Dominio.",
            "Un ViewModel especializado sería parte de la Presentation Layer; AcademicTaskRepository es una interfaz del Domain Layer."
        ]
    }
];
module.exports = questionsRDA3Tema9;
