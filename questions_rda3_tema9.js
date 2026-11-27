const questionsRDA3Tema9 = [
    {
        "question": "En el contexto de las aplicaciones móviles antiguas, ¿cuál es la definición técnica precisa de una 'God Activity' y cuál es su consecuencia arquitectónica más crítica?",
        "options": [
            "Es una Activity que utiliza el patrón Singleton para compartir estado global entre pantallas, generando conflictos de acceso concurrente en el Hilo Principal.",
            "Es una Activity que centraliza excesivas responsabilidades: Interfaz + Datos + Red + Lógica de Negocio, generando clases inmanejables, imposibilidad de pruebas unitarias y riesgo elevado de memory leaks.",
            "Es una Activity que sobreescribe todos los métodos del ciclo de vida para interceptar eventos del sistema operativo y redistribuirlos a Fragments secundarios.",
            "Es una Activity que utiliza Gemini AI para generar dinámicamente su interfaz gráfica en tiempo de ejecución, consumiendo excesiva memoria RAM del dispositivo."
        ],
        "correctIndex": 1,
        "feedback": "La God Activity es el antipatrón donde una sola Activity asume todo: maneja la UI, hace peticiones de red, aplica reglas de negocio y gestiona el estado. Esto viola el Principio de Responsabilidad Única y genera código espagueti, imposibilidad de testing aislado y memory leaks al rotar la pantalla.",
        "distractorReasons": [
            "El patrón Singleton en Android se implementa con la declaración 'object' de Kotlin, no con Activities; además el problema de la God Activity no es el acceso concurrente sino la saturación de responsabilidades.",
            null,
            "Sobreescribir métodos del ciclo de vida para redistribuir eventos a Fragments no define el antipatrón God Activity; el problema es la concentración de lógica de negocio y datos dentro de la Activity.",
            "Gemini AI no forma parte de la arquitectura interna de Android ni de la definición del antipatrón God Activity; esta opción es tecnológicamente incoherente con el concepto evaluado."
        ]
    },
    {
        "question": "¿A cuál problema arquitectónico en el desarrollo de Android hace referencia la analogía del 'restaurante centralizado' donde un único empleado cocina, atiende, cobra y limpia simultáneamente?",
        "options": [
            "Al exceso de llamadas asíncronas en el Dispatcher.IO que saturan el pool de hilos secundarios del Android Runtime.",
            "Al uso incorrecto del operador Elvis (?:) en cadenas de llamadas a funciones de red que producen cuellos de botella.",
            "Al antipatrón de la God Activity, donde el Hilo Principal se bloquea al asumir demasiadas responsabilidades, paralizando la experiencia del usuario exactamente como el único empleado que detiene todo el restaurante.",
            "Al problema del 'Fall-through' en expresiones when de Kotlin que producen estados de UI contradictorios en múltiples pantallas simultáneas."
        ],
        "correctIndex": 2,
        "feedback": "La analogía del restaurante ilustra perfectamente la God Activity: si un único empleado intenta hacer todo a la vez, cualquier tarea lenta paraliza el sistema completo. De igual forma, cuando el Hilo Principal de Android asume demasiadas responsabilidades (red, disco, lógica), la interfaz se congela y deja de responder al usuario.",
        "distractorReasons": [
            "Dispatcher.IO gestiona operaciones asíncronas en segundo plano precisamente para EVITAR saturar el Hilo Principal; no es el concepto que ilustra la analogía del restaurante.",
            "El operador Elvis (?:) es un mecanismo de null-safety de Kotlin que no tiene relación con la analogía del restaurante ni con los cuellos de botella de red.",
            null,
            "El 'Fall-through' es un problema del switch de Java que Kotlin elimina con 'when'; no tiene relación con la analogía del restaurante centralizado."
        ]
    },
    {
        "question": "Según el principio de Separación de Responsabilidades (SoC) en arquitectura Android moderna, ¿cuál de las tres capas arquitectónicas tiene la responsabilidad exclusiva de acceder a la base de datos local Room y a las APIs externas?",
        "options": [
            "La UI Layer, ya que los Composables necesitan datos directos de la fuente para mantener la reactividad instantánea sin intermediarios.",
            "La Business Logic Layer, porque al ser el 'cerebro' orquestador del flujo de datos tiene autoridad total sobre todas las fuentes de información del sistema.",
            "La Presentation Layer, ya que el ViewModel necesita acceso directo a los repositorios para transformar los datos en estados listos para mostrar en pantalla.",
            "La Data Layer, que actúa como el proveedor de la verdad única encargándose del acceso a la base de datos y a las APIs externas, sin que las capas superiores conozcan los detalles de implementación."
        ],
        "correctIndex": 3,
        "feedback": "La Data Layer es la única responsable de la persistencia física y el acceso a APIs externas (Room, Retrofit, Firebase). Las capas superiores interactúan con ella a través de interfaces abstractas (Repository), garantizando que los detalles de implementación no contaminen la lógica de negocio ni la interfaz de usuario.",
        "distractorReasons": [
            "Los Composables de la UI Layer deben ser completamente pasivos y nunca acceder directamente a fuentes de datos; hacerlo violaría el principio de separación de responsabilidades y haría imposible el testing.",
            "La Business Logic Layer orquesta el flujo de datos y aplica reglas de negocio, pero no accede directamente a la infraestructura de datos; delega ese acceso a la Data Layer a través de interfaces.",
            "El ViewModel de la Presentation Layer consume los datos procesados desde el Domain Layer a través de Use Cases; no debe acceder directamente a Room ni a Retrofit.",
            null
        ]
    },
    {
        "question": "En el patrón MVVM aplicado a Jetpack Compose, ¿cuál es el rol técnico preciso de la capa View y qué restricción fundamental debe respetarse en su implementación?",
        "options": [
            "La View es el mediador reactivo que procesa eventos del usuario y transforma los datos del dominio en estados UI listos para mostrar, con acceso completo a los repositorios.",
            "La View, representada por funciones @Composable, es una capa completamente pasiva sin lógica de decisión, cuya única responsabilidad es proyectar el estado recibido del ViewModel en componentes visuales.",
            "La View gestiona el ciclo de vida completo del ViewModel y coordina la sincronización entre la base de datos local Room y las respuestas de red de Retrofit.",
            "La View es la capa que implementa directamente los Use Cases del Domain Layer para garantizar que la lógica de negocio esté cerca de la interfaz gráfica del usuario."
        ],
        "correctIndex": 1,
        "feedback": "En MVVM con Compose, la View son los Composables que actúan como representación visual pasiva del estado. No toman decisiones, no acceden a datos, no procesan lógica: solo proyectan lo que el ViewModel les entrega. Esta restricción es fundamental para mantener la testabilidad y la claridad arquitectónica.",
        "distractorReasons": [
            "El procesamiento de eventos del usuario y la transformación de datos del dominio en estados UI es la responsabilidad del ViewModel, no de la View.",
            null,
            "Gestionar el ciclo de vida del ViewModel y coordinar Room con Retrofit son responsabilidades del ViewModel y el Repository respectivamente; la View no participa en estas operaciones.",
            "Implementar Use Cases directamente en la View es exactamente el antipatrón que el patrón MVVM busca eliminar; los Use Cases pertenecen exclusivamente al Domain Layer."
        ]
    },
    {
        "question": "¿Qué característica fundamental define al ViewModel dentro del patrón MVVM en Android, que lo convierte en el 'mediador reactivo' entre la View y el Model?",
        "options": [
            "Su capacidad de acceder directamente al kernel de Android para interceptar eventos de hardware y transformarlos en estados de interfaz antes de que lleguen a los Composables.",
            "Su función como retenedor de estado mediante StateFlow, que mantiene la información viva durante cambios de configuración y procesa eventos del usuario transformando datos del dominio en estados listos para mostrar.",
            "Su habilidad de implementar múltiples interfaces de Retrofit simultáneamente para paralelizar llamadas de red y reducir la latencia percibida por el usuario final.",
            "Su rol como orquestador de la base de datos Room, ejecutando consultas SQL directamente en el hilo principal para garantizar consistencia inmediata de la interfaz gráfica."
        ],
        "correctIndex": 1,
        "feedback": "El ViewModel actúa como mediador reactivo porque: (1) usa StateFlow para retener y emitir estados de UI que sobreviven a cambios de configuración, (2) procesa los eventos del usuario delegando trabajo a Use Cases, y (3) aísla la complejidad protegiendo a la View de las reglas de negocio y la infraestructura.",
        "distractorReasons": [
            "El ViewModel no accede directamente al kernel de Android; opera a nivel de framework de aplicación y se comunica con las capas inferiores a través de interfaces abstractas.",
            null,
            "Implementar interfaces de Retrofit es responsabilidad de la Data Layer (repositorios e implementaciones); el ViewModel consume los resultados procesados, no ejecuta llamadas HTTP directamente.",
            "Ejecutar consultas SQL en el hilo principal causaría ANR (Application Not Responding); Room requiere corrutinas y el ViewModel delega estas operaciones al repositorio en Dispatchers.IO."
        ]
    },
    {
        "question": "En el patrón de Flujo Unidireccional de Datos (UDF), ¿cuál es la dirección correcta del flujo de estado y de eventos, y por qué este diseño evita inconsistencias?",
        "options": [
            "El estado fluye hacia arriba (de la View al ViewModel) y los eventos fluyen hacia abajo (del ViewModel a la View), creando un canal bidireccional que sincroniza automáticamente ambas capas.",
            "Tanto el estado como los eventos fluyen hacia abajo desde el ViewModel hasta la View, garantizando que la View siempre tenga información actualizada sin necesidad de emitir señales de retorno.",
            "El estado fluye hacia abajo (el ViewModel emite y la UI observa reactivamente) y los eventos fluyen hacia arriba (las acciones del usuario se notifican al ViewModel para su procesamiento), evitando que la View altere el estado directamente.",
            "El estado y los eventos se sincronizan bidireccionalmente a través de un BroadcastReceiver centralizado que actúa como árbitro entre la View y el ViewModel en cada ciclo de recomposición."
        ],
        "correctIndex": 2,
        "feedback": "En UDF: el estado baja (ViewModel emite → UI observa y se actualiza), los eventos suben (usuario actúa → UI notifica al ViewModel → ViewModel procesa). Esta arquitectura elimina inconsistencias porque la View NUNCA altera el estado directamente; solo el ViewModel puede emitir nuevos estados, garantizando una única fuente de verdad.",
        "distractorReasons": [
            "El flujo es exactamente al revés: el estado baja del ViewModel a la View, no sube. Si la View pudiera modificar el estado directamente, se romperían las garantías de consistencia del UDF.",
            "Los eventos sí fluyen hacia arriba desde la View al ViewModel; el flujo no es unidireccional en el sentido descendente exclusivo. La View emite eventos, aunque no modifica el estado directamente.",
            null,
            "BroadcastReceiver es un componente de Android para escuchar eventos del sistema (como batería baja o modo avión); no tiene ningún rol en la implementación del patrón UDF en Jetpack Compose."
        ]
    },
    {
        "question": "¿Por qué el instructor afirma que 'MVVM no es suficiente' por sí solo y cuál es el riesgo arquitectónico que surge cuando se usa MVVM sin Clean Architecture?",
        "options": [
            "Porque MVVM no soporta corrutinas de Kotlin de forma nativa y requiere la integración obligatoria de RxJava para gestionar flujos asíncronos de datos en segundo plano.",
            "Porque sin Clean Architecture, si la lógica de negocio se inyecta directamente en el ViewModel, este crece descontroladamente convirtiéndose en una 'Nueva God Activity', repitiendo el mismo antipatrón que se intentaba evitar.",
            "Porque MVVM es un patrón exclusivamente de presentación que no define cómo se debe organizar el código Kotlin, requiriendo Hilt para resolver las dependencias de forma automática.",
            "Porque el ViewModel en MVVM no puede sobrevivir a cambios de configuración sin el soporte de SavedStateHandle, que solo está disponible en la capa Domain de Clean Architecture."
        ],
        "correctIndex": 1,
        "feedback": "El profesor señala que 'hardcodear lógica de negocio en el ViewModel es el primer paso hacia un código insostenible'. Sin Clean Architecture, el ViewModel acumula reglas de negocio, casos de uso y lógica de transformación, creciendo hasta convertirse en la misma God Activity que se buscaba eliminar, solo que renombrada.",
        "distractorReasons": [
            "El ViewModel de Jetpack soporta corrutinas de forma nativa a través de viewModelScope; no existe ningún requerimiento de RxJava para usar MVVM en Android moderno.",
            null,
            "MVVM sí define responsabilidades claras de organización del código; Hilt es una herramienta de inyección de dependencias útil pero no es un requerimiento mandatorio de MVVM.",
            "SavedStateHandle es independiente de Clean Architecture y está disponible directamente en el constructor del ViewModel sin necesitar ninguna capa adicional."
        ]
    },
    {
        "question": "En la Clean Architecture propuesta por el instructor, ¿cuál es la regla de dependencia fundamental que protege al núcleo de negocio?",
        "options": [
            "Las dependencias fluyen hacia afuera: el Domain Layer conoce los detalles de implementación de Room y Retrofit para poder optimizar las consultas de red y persistencia.",
            "Las dependencias son bidireccionales: la Data Layer y la Presentation Layer se comunican directamente entre sí para sincronizar los datos sin pasar por el Domain Layer.",
            "Las dependencias siempre fluyen hacia adentro: la Presentation Layer depende del Domain, la Data Layer implementa interfaces del Domain, pero el Domain NO depende de ninguna otra capa.",
            "Las dependencias fluyen verticalmente de arriba hacia abajo: la UI depende del ViewModel, el ViewModel depende del Repository, y el Repository depende directamente de SQLite nativo."
        ],
        "correctIndex": 2,
        "feedback": "La Regla de Dependencia de Clean Architecture establece que las capas externas conocen a las internas, pero nunca al revés. El Domain Layer (Core) no sabe nada de Android, Room ni Retrofit; es Kotlin puro. Esto garantiza que el núcleo de negocio sea completamente independiente de la tecnología y fácilmente testeable.",
        "distractorReasons": [
            "El flujo de dependencias en Clean Architecture es exactamente al contrario: las capas externas (Presentation, Data) conocen al Domain, pero el Domain nunca conoce los detalles de las capas externas.",
            "Las dependencias bidireccionales entre capas son precisamente el antipatrón que Clean Architecture elimina; crearían acoplamiento fuerte y harían el código inmantenible y no testeable.",
            null,
            "Esta descripción corresponde a una arquitectura en capas tradicional, no a Clean Architecture; en Clean Architecture el Domain (núcleo) no depende de nadie, ni siquiera del Repository concreto."
        ]
    },
    {
        "question": "¿Cuál es la responsabilidad técnica específica de la Domain Layer en Clean Architecture y qué la distingue radicalmente de las otras capas?",
        "options": [
            "Gestionar la persistencia física de datos en Room y coordinar las llamadas a APIs REST mediante Retrofit, actuando como intermediario entre la UI y la infraestructura.",
            "Capturar los eventos de la interfaz de usuario y transformarlos en comandos HTTP para los servicios REST del backend, optimizando la latencia de red mediante caché local.",
            "Contener la lógica de negocio pura y los casos de uso del sistema, siendo completamente independiente de Android (sin Activities, sin Context), escrita en Kotlin puro y sin ninguna dependencia externa.",
            "Renderizar los estados de UI en los Composables de Jetpack Compose, aplicando las reglas de diseño de Material Design 3 según los datos recibidos del ViewModel."
        ],
        "correctIndex": 2,
        "feedback": "El Domain Layer es el corazón de Clean Architecture: contiene las Entities (modelos de dominio) y los Use Cases (acciones del sistema). Su característica más importante es su TOTAL INDEPENDENCIA: no importa nada de Android, no conoce Room ni Retrofit, es Kotlin puro. Esto la hace altamente testeable con pruebas unitarias simples.",
        "distractorReasons": [
            "Gestionar Room y Retrofit es responsabilidad exclusiva de la Data Layer; el Domain Layer define interfaces abstractas (como AcademicTaskRepository) pero no las implementa con tecnologías concretas.",
            "Transformar eventos UI en comandos HTTP es parte del flujo del ViewModel y el Repository; el Domain Layer aplica reglas de negocio puras sin conocer nada de protocolos de red.",
            null,
            "Renderizar estados de UI en Composables es responsabilidad de la View (Presentation Layer); el Domain Layer nunca toca la interfaz gráfica."
        ]
    },
    {
        "question": "¿Cuál es el propósito técnico de un Use Case en Clean Architecture y qué tres características lo hacen ideal para el diseño de sistemas Android mantenibles?",
        "options": [
            "Un Use Case es una función de extensión de Kotlin que enriquece las clases de Room con validaciones adicionales sin modificar el esquema de la base de datos subyacente.",
            "Un Use Case es la clase que implementa la interfaz @Dao de Room, proporcionando métodos suspend para operaciones CRUD y retornando Flow para consultas observables.",
            "Un Use Case encapsula una única acción del sistema (como SaveTaskUseCase), es independiente de Android (Kotlin puro sin Context), y al ser una clase simple permite pruebas unitarias rápidas y precisas.",
            "Un Use Case es el componente que conecta directamente el NavController con el ViewModel, coordinando la navegación entre pantallas basándose en el estado actual del flujo de datos."
        ],
        "correctIndex": 2,
        "feedback": "El instructor define el Use Case como 'la unidad mínima de intención del usuario'. Sus tres virtudes son: (1) Encapsulamiento: contiene lógica de negocio pura (ej: validar que el título no esté en blanco antes de guardar), (2) Independencia: no conoce Android, es Kotlin puro, (3) Testabilidad: al ser una clase simple se prueba con un único assert sin mocks complejos.",
        "distractorReasons": [
            "Las extension functions de Kotlin enriquecen tipos existentes sin herencia, pero no son Use Cases; los Use Cases son clases independientes con un operador invoke que encapsulan una acción de negocio completa.",
            "La implementación de interfaces @Dao con métodos suspend y Flow es responsabilidad de la Data Layer; los Use Cases no conocen Room ni ninguna tecnología de persistencia concreta.",
            null,
            "La coordinación entre NavController y ViewModel es responsabilidad de la capa de Presentación; los Use Cases son independientes de la navegación y de cualquier componente de UI."
        ]
    },
    {
        "question": "Al analizar el código del AcademicTaskRepository como interfaz en el Domain Layer, ¿qué principio arquitectónico fundamental implementa y por qué es crítico para la calidad del software?",
        "options": [
            "Implementa el patrón Singleton, garantizando que solo exista una instancia del repositorio en toda la aplicación para evitar conflictos de acceso concurrente a los datos.",
            "Define un contrato abstracto de operaciones puras (getAllTasks, saveTask, deleteTask) sin acoplarse a implementaciones técnicas específicas (SQL, Firebase), permitiendo que el Dominio dicte las reglas sin conocer la infraestructura.",
            "Implementa el patrón Observer usando LiveData para notificar automáticamente a la interfaz de usuario cuando los datos en Room cambian sin necesidad de StateFlow.",
            "Actúa como el motor de serialización JSON que transforma los DTOs de la API REST en entidades del Domain Layer antes de que el ViewModel los consuma."
        ],
        "correctIndex": 1,
        "feedback": "El AcademicTaskRepository como interfaz en el Domain Layer implementa el principio de Inversión de Dependencias: el Dominio define el CONTRATO (qué puede hacer el sistema) sin importar cómo se almacenan los datos. La implementación concreta (que usa Room, Firebase o cualquier otra tecnología) vive en la Data Layer, siendo intercambiable sin afectar la lógica de negocio.",
        "distractorReasons": [
            "El patrón Singleton en Kotlin se implementa con la declaración 'object'; una interfaz de repositorio en el Domain Layer no es un Singleton, es un contrato abstracto que puede tener múltiples implementaciones.",
            null,
            "LiveData es una tecnología de la capa de Presentación; el Domain Layer usa interfaces puras sin conocer tecnologías específicas de Android como LiveData o StateFlow.",
            "La serialización JSON es responsabilidad de la Data Layer (Moshi, Kotlinx Serialization); el Domain Layer trabaja con Entities puras de negocio, no con DTOs de APIs."
        ]
    },
    {
        "question": "En el ViewModel moderno de Android, ¿por qué el MutableStateFlow debe ser declarado como privado y solo exponerse públicamente mediante asStateFlow()?",
        "options": [
            "Porque el MutableStateFlow privado permite que el compilador K2 aplique optimizaciones de rendimiento en tiempo de compilación que son incompatibles con la visibilidad pública.",
            "Porque al declararlo privado se activa automáticamente el mecanismo de serialización en disco de SavedStateHandle sin necesidad de configuración adicional.",
            "Porque la inmutabilidad del estado expuesto garantiza que la View no pueda alterar la lógica de negocio accidentalmente; solo el ViewModel tiene autoridad para emitir nuevos estados, manteniendo el Flujo Unidireccional de Datos.",
            "Porque el compilador de Jetpack Compose solo puede observar StateFlows privados en las funciones @Composable, siendo incompatible con referencias públicas de flujos mutables."
        ],
        "correctIndex": 2,
        "feedback": "El patrón _uiState (MutableStateFlow privado) / uiState (StateFlow público vía asStateFlow) es fundamental para el UDF. Si el MutableStateFlow fuera público, cualquier Composable podría modificar el estado directamente, rompiendo el principio de fuente única de verdad y haciendo imposible rastrear qué parte del sistema causó un cambio de estado.",
        "distractorReasons": [
            "El compilador K2 no aplica optimizaciones diferentes basándose en la visibilidad del StateFlow; la privatización es una decisión de diseño arquitectónico, no de rendimiento del compilador.",
            "SavedStateHandle es un mecanismo independiente de la visibilidad del StateFlow; se inyecta en el constructor del ViewModel y funciona como mapa clave-valor en disco para sobrevivir a Process Death.",
            null,
            "Jetpack Compose puede observar cualquier StateFlow, ya sea público o privado; la visibilidad de Kotlin no afecta la capacidad de Compose para suscribirse a flujos reactivos."
        ]
    },
    {
        "question": "¿Por qué se considera una mala práctica colocar lógica condicional compleja como 'if (user.isAdmin) { repository.fetchSecrets() }' directamente dentro de una función @Composable?",
        "options": [
            "Porque el compilador de Kotlin prohíbe el uso de sentencias condicionales dentro de funciones anotadas con @Composable, generando un error de compilación en tiempo de build.",
            "Porque los accesos directos al repository desde un Composable crean dependencias circulares entre la Presentation Layer y la Data Layer que corrompen el grafo de navegación de NavHost.",
            "Porque esto introduce lógica de negocio en la capa de presentación visual, haciendo imposible el testing unitario de esa regla sin inflar toda la jerarquía de Compose, y violando el principio de que la UI solo debe proyectar estados.",
            "Porque los métodos suspend como fetchSecrets() solo pueden invocarse desde corrutinas iniciadas dentro del viewModelScope, y los Composables no tienen acceso a ningún CoroutineScope válido."
        ],
        "correctIndex": 2,
        "feedback": "El instructor es categórico: 'No introduzca lógica condicional compleja o accesos a datos en funciones @Composable.' La View debe ser una función pura del estado: si el ViewModel dice mostrar X, la View muestra X. Colocar lógica como 'si es admin entonces llama al repositorio' en la View mezcla responsabilidades, hace el código intesteble y violenta el UDF.",
        "distractorReasons": [
            "Kotlin y Jetpack Compose permiten perfectamente el uso de sentencias condicionales dentro de Composables para control de UI; la restricción es arquitectónica y de buenas prácticas, no una limitación del compilador.",
            "Las dependencias circulares entre capas son un problema arquitectónico distinto; aquí el problema es colocar lógica de negocio (acceso a datos con decisión de negocio) dentro de la capa visual.",
            null,
            "Aunque los métodos suspend requieren un scope de corrutinas, los Composables pueden usar LaunchedEffect con un scope válido; sin embargo, esto no resuelve el problema arquitectónico de fondo."
        ]
    },
    {
        "question": "¿Cuál es la función técnica de collectAsState() en la integración entre un ViewModel con StateFlow y una pantalla de Jetpack Compose?",
        "options": [
            "Convierte el StateFlow del ViewModel en un objeto Bundle serializable que puede sobrevivir a la rotación de pantalla sin necesidad de SavedStateHandle.",
            "Transforma flujos reactivos de StateFlow en estados que Compose puede observar, desencadenando automáticamente la recomposición de los Composables afectados cuando el estado cambia.",
            "Establece una conexión directa entre el NavController y el StateFlow del ViewModel para sincronizar automáticamente la navegación con los cambios de estado de la aplicación.",
            "Serializa el estado actual del ViewModel a formato JSON para almacenarlo en DataStore y recuperarlo cuando el sistema operativo destruye el proceso por falta de memoria."
        ],
        "correctIndex": 1,
        "feedback": "collectAsState() es el puente entre el mundo reactivo de las corrutinas (StateFlow) y el mundo declarativo de Compose (State<T>). Cuando el ViewModel emite un nuevo estado a través del StateFlow, collectAsState() lo convierte en un State de Compose, que automáticamente desencadena la recomposición solo de los Composables que leen ese valor.",
        "distractorReasons": [
            "collectAsState() no produce ningún Bundle serializable ni está relacionado con la persistencia ante rotación; para sobrevivir a cambios de configuración se usa el ViewModel completo o SavedStateHandle.",
            null,
            "El NavController gestiona la navegación de forma independiente al StateFlow del ViewModel; collectAsState() no tiene ninguna función de coordinación de navegación.",
            "La serialización a DataStore es una operación completamente diferente que involucra corrutinas e I/O en disco; collectAsState() solo observa el StateFlow en memoria para Compose."
        ]
    },
    {
        "question": "¿Por qué el ViewModel sobrevive a la rotación de pantalla en Android, cuando la Activity es completamente destruida y recreada?",
        "options": [
            "Porque el ViewModel se persiste automáticamente en el sistema de archivos del dispositivo usando DataStore, y es recargado por el nuevo Activity tras la rotación mediante un deserializador interno.",
            "Porque Android congela el proceso completo del ViewModel en la partición de swap del kernel Linux durante la rotación, restaurándolo cuando la nueva Activity ha terminado de inflar sus recursos.",
            "Porque el ViewModelStore, que almacena las instancias del ViewModel en un HashMap en RAM, se extrae de la Activity y se guarda en un objeto NonConfigurationInstances antes de la destrucción, siendo reutilizado por la Activity recreada.",
            "Porque el ViewModel implementa la interfaz Parcelable de Android, lo que permite al sistema operativo serializarlo y transferirlo automáticamente entre la Activity vieja y la nueva durante la rotación."
        ],
        "correctIndex": 2,
        "feedback": "El mecanismo interno es: (1) El ViewModelStoreOwner (Activity) tiene un ViewModelStore (HashMap en RAM). (2) Justo antes de destruirse por rotación, la Activity guarda el ViewModelStore en NonConfigurationInstances. (3) La nueva Activity recupera el mismo ViewModelStore, encontrando el ViewModel ya instanciado. El ViewModel nunca toca disco; sobrevive en RAM.",
        "distractorReasons": [
            "El ViewModel NO se persiste en disco durante la rotación; sobrevive en RAM gracias al ViewModelStore. Para persistir ante Process Death (destrucción del proceso) sí se necesita SavedStateHandle en disco.",
            "Android no tiene un mecanismo de 'congelación de procesos en swap' para el ViewModel; la supervivencia del ViewModel es un mecanismo a nivel de framework de aplicación, no del kernel Linux.",
            null,
            "El ViewModel no implementa Parcelable ni es serializado durante la rotación; eso es precisamente su ventaja sobre otros mecanismos de persistencia como onSaveInstanceState, que sí requiere serialización."
        ]
    },
    {
        "question": "Al comparar el comportamiento ante una rotación de pantalla entre Android (Activity) e iOS (ViewController), ¿cuál es la diferencia más crítica en términos de gestión de estado?",
        "options": [
            "Android mantiene la instancia de la Activity y solo actualiza el layout, mientras iOS destruye y recrea el ViewController completo requiriendo un equivalente al ViewModel para retener el estado.",
            "iOS destruye y recrea el ViewController automáticamente al rotar, igual que Android, pero usa el mecanismo de ARC (Automatic Reference Counting) para restaurar el estado perdido sin intervención del desarrollador.",
            "Android destruye y recrea la Activity automáticamente al rotar (perdiendo variables locales), requiriendo ViewModel o SavedStateHandle; iOS mantiene la instancia del ViewController y sus variables locales persisten de forma natural.",
            "Tanto Android como iOS mantienen sus instancias durante la rotación, pero Android requiere declarar explícitamente android:configChanges en el Manifest para activar este comportamiento predeterminado."
        ],
        "correctIndex": 2,
        "feedback": "Esta es una diferencia arquitectónica fundamental: Android destruye y recrea la Activity en cada rotación para cargar recursos optimizados (layouts landscape/portrait, dimensiones). iOS, en cambio, mantiene la instancia del ViewController y solo actualiza el layout mediante viewWillTransition. Por eso en Android se necesita ViewModel; en iOS las variables locales persisten naturalmente.",
        "distractorReasons": [
            "Es exactamente al revés: Android destruye y recrea, iOS mantiene. La respuesta invierte incorrectamente el comportamiento de ambas plataformas.",
            "iOS NO destruye el ViewController en rotaciones; ARC es el mecanismo de gestión de memoria de iOS (equivalente al Garbage Collector de Android), no tiene relación con la restauración de estado ante rotaciones.",
            null,
            "android:configChanges en el Manifest es una opción avanzada que permite manejar rotaciones manualmente, pero no es el comportamiento predeterminado; por defecto Android siempre destruye y recrea la Activity."
        ]
    },
    {
        "question": "¿Cuál es el escenario crítico donde el ViewModel NO es suficiente para proteger el estado de la aplicación, y qué componente se debe usar para garantizar la resiliencia total?",
        "options": [
            "Cuando la aplicación recibe una notificación push de Firebase, ya que el ViewModel no puede procesar eventos externos iniciados desde fuera del ciclo de vida de la Activity.",
            "Cuando el sistema operativo Android destruye el proceso completo de la aplicación (Process Death) por falta de RAM, ya que el ViewModel solo sobrevive en memoria RAM y se destruye junto con el proceso.",
            "Cuando el usuario rota la pantalla más de tres veces consecutivas, ya que el ViewModelStore tiene un límite de recreaciones de instancia antes de ser vaciado automáticamente.",
            "Cuando la aplicación usa navegación tipada con @Serializable en Jetpack Compose, ya que el ViewModel no puede serializar objetos complejos para transferirlos entre destinos del NavGraph."
        ],
        "correctIndex": 1,
        "feedback": "El ViewModel sobrevive a rotaciones (destrucción/recreación de Activity) pero NO a Process Death: cuando Android necesita RAM y mata el proceso completo, el ViewModelStore desaparece con él. Para este escenario crítico se usa SavedStateHandle, que actúa como un mapa clave-valor serializado en DISCO que sobrevive incluso cuando el proceso es eliminado.",
        "distractorReasons": [
            "El ViewModel puede procesar eventos externos mediante corrutinas en viewModelScope; las notificaciones push se manejan con BroadcastReceiver o WorkManager y pueden comunicarse con el ViewModel.",
            null,
            "No existe ningún límite de recreaciones en el ViewModelStore; el ViewModel sobrevive a cualquier número de rotaciones mientras el proceso de la aplicación esté vivo en memoria.",
            "La navegación tipada con @Serializable y el ViewModel son completamente independientes; el ViewModel retiene el estado de UI mientras que la navegación tipada gestiona el paso seguro de parámetros entre pantallas."
        ]
    },
    {
        "question": "¿Qué es técnicamente el SavedStateHandle y en qué escenario específico del ciclo de vida de Android es imprescindible usarlo?",
        "options": [
            "Es una caché de red en memoria que almacena las últimas respuestas de Retrofit para evitar llamadas redundantes cuando el usuario rota la pantalla del dispositivo.",
            "Es el mecanismo que permite a un ViewModel acceder al contexto de la Activity sin crear una referencia directa, evitando así los memory leaks en rotaciones de pantalla.",
            "Es un mapa de clave-valor serializado que se guarda en disco y se inyecta en el constructor del ViewModel, siendo imprescindible para restaurar el estado de la UI cuando Android destruye el proceso completo por falta de RAM (Process Death).",
            "Es la implementación interna del patrón Repository que actúa como árbitro entre Room y Retrofit, serializando los datos en un formato binario optimizado para móviles."
        ],
        "correctIndex": 2,
        "feedback": "El instructor describe SavedStateHandle como el mecanismo que 'permite que el estado de la UI se autorepare incluso si Android destruye el proceso completo'. Opera como un Bundle serializado en disco: sobrevive a Process Death, se inyecta directamente en el constructor del ViewModel de forma transparente, y permite al ViewModel recuperar su último estado conocido al ser recreado.",
        "distractorReasons": [
            "Las cachés de red en memoria se implementan con interceptores de OkHttp o con Room como caché local; SavedStateHandle es un mecanismo de persistencia de estado de UI en disco, no una caché de red.",
            "El acceso al Context desde el ViewModel se hace con AndroidViewModel o mediante inyección de dependencias; SavedStateHandle no está relacionado con el acceso al Context ni con memory leaks.",
            null,
            "El patrón Repository es un concepto arquitectónico de Clean Architecture que abstrae el acceso a datos; no tiene relación directa con SavedStateHandle, que es un mecanismo de persistencia de estado del ViewModel."
        ]
    },
    {
        "question": "En el código del ViewModel con StateFlow, ¿qué ocurre técnicamente cuando se llama a loadData() y se produce una excepción, y por qué el uso de try-catch dentro de la corrutina es una buena práctica?",
        "options": [
            "La excepción se propaga automáticamente al NavController que redirige al usuario a una pantalla de error predefinida en el grafo de navegación, sin necesidad de capturarla manualmente.",
            "La excepción bloquea el viewModelScope permanentemente, requiriendo que el usuario reinicie la aplicación para volver a un estado funcional de la interfaz de usuario.",
            "El bloque try-catch dentro de la corrutina captura la excepción, actualiza _uiState al estado Error y libera el hilo sin bloquear el Hilo Principal, garantizando que los errores no colapsen la experiencia del usuario.",
            "La excepción activa el mecanismo de Garbage Collection de ART que libera toda la memoria del ViewModel y fuerza una recomposición completa del árbol de Composables desde el estado inicial."
        ],
        "correctIndex": 2,
        "feedback": "El patrón correcto es: dentro del viewModelScope, lanzar una corrutina con try { _uiState.value = Success(datos) } catch (e: Exception) { _uiState.value = Error }. Esto garantiza que cualquier fallo (de red, de datos, inesperado) se traduce en un estado de Error que la UI puede mostrar, sin bloquear el Hilo Principal ni colapsar la aplicación.",
        "distractorReasons": [
            "El NavController es un componente de navegación; no intercepta excepciones del ViewModel ni redirige automáticamente ante errores. La gestión de errores es responsabilidad del ViewModel mediante el UiState.",
            "Las excepciones no bloquean el viewModelScope permanentemente; las corrutinas están diseñadas para manejar fallos de forma controlada. Un error en una corrutina hija no afecta al scope padre si se usa try-catch correctamente.",
            null,
            "El Garbage Collector de ART gestiona memoria de objetos en el heap; no está relacionado con el manejo de excepciones en corrutinas ni desencadena recomposiciones de Compose."
        ]
    },
    {
        "question": "¿Cuál es la diferencia de responsabilidad técnica entre la Presentation Layer y la Data Layer en la Clean Architecture propuesta para Android?",
        "options": [
            "La Presentation Layer gestiona la persistencia en disco mediante Room y la Data Layer gestiona la visualización de los datos en Composables reactivos según el estado del sistema.",
            "La Presentation Layer captura eventos UI y renderiza estados reactivos dependiendo solo del Domain; la Data Layer implementa las interfaces del Domain con tecnologías concretas (Room, Retrofit) gestionando persistencia física y acceso a APIs.",
            "La Presentation Layer y la Data Layer tienen las mismas responsabilidades pero operan en hilos diferentes: Main para la Presentation y IO para la Data.",
            "La Presentation Layer contiene la lógica de negocio pura y los casos de uso, mientras la Data Layer actúa exclusivamente como el contenedor de los Composables y el ViewModel."
        ],
        "correctIndex": 1,
        "feedback": "La tabla del instructor es clara: Presentation Layer (depende solo del Domain) → captura eventos UI y renderiza estados reactivos. Data Layer (implementa interfaces del Domain) → persistencia física con Room y acceso a APIs externas con Retrofit. Ninguna conoce los detalles internos de la otra; toda comunicación pasa por los contratos del Domain.",
        "distractorReasons": [
            "Las responsabilidades están completamente invertidas; Room y la persistencia son de la Data Layer, mientras los Composables y la visualización son de la Presentation Layer.",
            null,
            "El hilo de ejecución (Main vs IO) es una consideración de concurrencia; no define las responsabilidades arquitectónicas de las capas de Clean Architecture. Ambas capas pueden operar en múltiples hilos según la operación.",
            "La lógica de negocio pura y los casos de uso pertenecen exclusivamente al Domain Layer (Core), no a la Presentation Layer ni a la Data Layer."
        ]
    },
    {
        "question": "Cuando el instructor describe que 'las vistas asumían el control total del flujo de datos generando clases inmanejables', ¿qué evolución arquitectónica fundamental resuelve este problema?",
        "options": [
            "La migración de XML a Jetpack Compose, que elimina los archivos de layout y unifica todo el código en funciones Kotlin, reduciendo el número de clases del proyecto.",
            "La adopción del patrón Singleton global para compartir el estado entre todas las Activities y Fragments sin necesidad de pasar datos entre componentes mediante Intents.",
            "La transición hacia arquitecturas desacopladas con flujo de datos unidireccional y reactivo, donde cada capa tiene una única responsabilidad bien definida y el estado fluye de forma predecible.",
            "La implementación de RecyclerView con DiffUtil para optimizar el renderizado de listas y reducir el número de actualizaciones innecesarias en la interfaz de usuario."
        ],
        "correctIndex": 2,
        "feedback": "El instructor describe la evolución como 'de pantallas aisladas a ecosistemas reactivos que se adaptan en tiempo real'. La solución no es solo técnica (Compose vs XML) sino arquitectónica: adoptar MVVM + Clean Architecture con UDF, donde cada capa tiene una responsabilidad única, el estado es predecible y el flujo de datos es siempre unidireccional.",
        "distractorReasons": [
            "Jetpack Compose resuelve el paradigma de UI imperativo vs declarativo, pero no es la solución arquitectónica al problema de las God Activities; una app Compose sin MVVM puede seguir siendo una God Activity.",
            "El patrón Singleton global para compartir estado entre todas las pantallas es en realidad otro antipatrón que crea acoplamiento fuerte y dificulta el testing; es el extremo opuesto de lo que se busca.",
            null,
            "RecyclerView con DiffUtil es una optimización de rendimiento de listas en el paradigma XML; no resuelve el problema arquitectónico de la separación de responsabilidades entre capas."
        ]
    },
    {
        "question": "En el contexto del 'Efecto Espagueti' como consecuencia de la God Activity, ¿qué fenómeno específico describe este término y por qué hace imposible el testing unitario?",
        "options": [
            "Describe la saturación del hilo principal por múltiples llamadas de red síncronas que bloquean el UI Thread durante más de 5 segundos, generando el error ANR en producción.",
            "Describe el problema de dependencias circulares entre múltiples archivos XML de layout que hace imposible la compilación incremental en proyectos Android grandes.",
            "Describe la interdependencia extrema del código dentro de la God Activity, donde la lógica de UI, red, datos y negocio están tan entrelazadas que es imposible probar cualquier parte de forma aislada sin instanciar el componente completo de Android.",
            "Describe el fenómeno de memory leaks causados por referencias fuertes (strong references) a objetos bitmap que el Garbage Collector de ART no puede liberar durante la rotación de pantalla."
        ],
        "correctIndex": 2,
        "feedback": "El 'Efecto Espagueti' describe código donde todo está entrelazado con todo: la lógica de UI llama directamente a la red, que llama a la BD, que modifica la UI... Al estar todo acoplado a la Activity (que depende del framework Android), es imposible ejecutar pruebas unitarias aisladas sin un dispositivo o emulador real.",
        "distractorReasons": [
            "La saturación del hilo principal por llamadas síncronas describe el error ANR, que es una consecuencia del Efecto Espagueti pero no su definición; el ANR es el síntoma visible, el espagueti es el problema estructural.",
            "Las dependencias circulares entre layouts XML son un problema de recursos de Android, completamente diferente al Efecto Espagueti que describe la interdependencia lógica del código Kotlin dentro de una God Activity.",
            null,
            "Los memory leaks por referencias a bitmaps son un problema de gestión de memoria, no de arquitectura de software; el Efecto Espagueti es un problema de acoplamiento de responsabilidades, no de gestión de objetos en el heap."
        ]
    },
    {
        "question": "¿En qué capa de la Clean Architecture se ubican los repositorios concretos (como AcademicTaskRepositoryImpl) que implementan las interfaces definidas en el Domain Layer?",
        "options": [
            "En la Presentation Layer, ya que los repositorios concretos deben estar cerca del ViewModel para minimizar la latencia de acceso a los datos durante la recomposición.",
            "En el Domain Layer, junto a la interfaz que implementan, para garantizar cohesión entre el contrato y su implementación dentro del núcleo de negocio.",
            "En la Data Layer, que es la única capa autorizada para conocer y depender de tecnologías concretas de infraestructura como Room, Retrofit o Firebase.",
            "En una capa transversal independiente llamada Infrastructure Layer que existe por encima de todas las demás capas para proveer acceso universal a los datos."
        ],
        "correctIndex": 2,
        "feedback": "Las implementaciones concretas de los repositorios (que usan Room, Retrofit, etc.) pertenecen a la Data Layer. Esta capa 'implementa las interfaces del Dominio' y es la única que puede depender de tecnologías externas. El Domain solo conoce la interfaz abstracta; nunca la implementación concreta, respetando la Regla de Dependencia.",
        "distractorReasons": [
            "La Presentation Layer solo debe conocer el Domain Layer; ubicar repositorios concretos allí violaría la Regla de Dependencia de Clean Architecture y acoplaría la UI con la infraestructura de datos.",
            "El Domain Layer solo contiene las interfaces abstractas (contratos), no las implementaciones concretas; ubicar la implementación en el Domain rompería su independencia de tecnologías externas.",
            null,
            "Clean Architecture no define una 'Infrastructure Layer' separada; la infraestructura (Room, Retrofit) está contenida dentro de la Data Layer junto con las implementaciones concretas de los repositorios."
        ]
    },
    {
        "question": "Cuando el instructor afirma que el ViewModel actúa como 'frontera que protege a la UI de las reglas de negocio y la infraestructura', ¿qué implicación práctica tiene esto en el diseño de una aplicación Android?",
        "options": [
            "Que el ViewModel debe ser el único componente que tenga acceso al sistema de permisos de Android, actuando como puerta de entrada para todas las solicitudes de permisos sensibles.",
            "Que los Composables de la UI nunca deben importar ni conocer clases del Domain Layer ni de la Data Layer; solo reciben datos ya procesados y emiten eventos hacia el ViewModel.",
            "Que el ViewModel debe contener toda la lógica de acceso a Room y Retrofit para evitar que estos detalles de infraestructura lleguen hasta los Use Cases del Domain Layer.",
            "Que la UI debe tener un ViewModel secundario que actúe como proxy entre el ViewModel principal y el NavController para gestionar de forma segura las transiciones entre pantallas."
        ],
        "correctIndex": 1,
        "feedback": "El ViewModel como 'frontera' significa que la UI solo habla con el ViewModel y nada más. Los Composables no importan Room, no conocen Retrofit, no ejecutan Use Cases directamente. Solo consumen el estado que el ViewModel expone (via StateFlow) y envían eventos al ViewModel (via lambdas o funciones). Esta separación hace la UI completamente testeable con mocks simples.",
        "distractorReasons": [
            "El sistema de permisos de Android se gestiona en la Activity o Fragment mediante launchers de ActivityResultContracts; el ViewModel no tiene ni debe tener acceso directo al sistema de permisos del SO.",
            null,
            "El ViewModel consume los Use Cases del Domain Layer (que a su vez usan los repositorios); no debe acceder directamente a Room ni Retrofit. Eso violaría la arquitectura limpia y convertiría el ViewModel en nueva God Activity.",
            "No existe el concepto de 'ViewModel secundario proxy para el NavController'; el NavController es un componente de navegación que se gestiona en la capa de Composables, independientemente del ViewModel."
        ]
    },
    {
        "question": "¿Cuál es la diferencia técnica entre el comportamiento de una 'pantalla aislada' del paradigma monolítico y un 'ecosistema reactivo' en la arquitectura moderna de Android?",
        "options": [
            "La pantalla aislada usa XML y la pantalla reactiva usa Compose; la diferencia es exclusivamente tecnológica y de sintaxis, sin implicaciones arquitectónicas adicionales.",
            "La pantalla aislada funciona sin conexión a internet mientras el ecosistema reactivo requiere conexión permanente para sincronizar el estado con servidores en la nube.",
            "La pantalla aislada controla todo su propio ciclo de vida y lógica (God Activity), mientras el ecosistema reactivo separa responsabilidades, tiene flujo de datos unidireccional, responde en tiempo real a cambios de estado y es resiliente ante cambios de configuración.",
            "La pantalla aislada usa el patrón MVC mientras el ecosistema reactivo usa el patrón MVP; ambos son equivalentes en términos de testabilidad pero con diferente nomenclatura de capas."
        ],
        "correctIndex": 2,
        "feedback": "El instructor define el ecosistema reactivo como la evolución que resuelve todos los problemas de las pantallas aisladas: (1) Separación de responsabilidades entre capas, (2) Flujo unidireccional de datos predecible, (3) Adaptación en tiempo real a cambios de estado mediante StateFlow, (4) Resiliencia ante cambios de configuración mediante ViewModel y SavedStateHandle.",
        "distractorReasons": [
            "La diferencia entre XML y Compose es de paradigma de UI (imperativo vs declarativo), pero no define por sí sola la arquitectura reactiva; una app con Compose sin MVVM puede seguir siendo monolítica.",
            "La estrategia offline-first es una característica de apps modernas pero no es la definición de ecosistema reactivo; muchas apps reactivas también requieren conectividad según su naturaleza.",
            null,
            "MVC y MVP son patrones arquitectónicos distintos; MVC (Model-View-Controller) tiene al controlador manejando eventos, MVP (Model-View-Presenter) separa la lógica en un Presenter. El ecosistema reactivo moderno usa MVVM con Clean Architecture, que es conceptualmente diferente de ambos."
        ]
    },
    {
        "question": "Dentro del Flujo Unidireccional de Datos, cuando el usuario presiona un botón 'Guardar' en la UI, ¿cuál es la secuencia correcta de acciones según el patrón MVVM con Clean Architecture?",
        "options": [
            "El Composable modifica directamente el _uiState del ViewModel mediante una referencia obtenida por inyección de dependencias, luego llama al SaveTaskUseCase y actualiza el StateFlow.",
            "El Composable notifica al NavController que debe navegar a la pantalla de confirmación, el NavController llama al ViewModel que a su vez llama al Use Case para persistir los datos en Room.",
            "El Composable ejecuta el lambda onSave() que llega como parámetro desde su padre, el padre notifica al ViewModel, el ViewModel llama al SaveTaskUseCase (Domain), el UseCase valida y llama al Repository (Data), que persiste en Room.",
            "El Composable llama directamente al método insert() del DAO de Room mediante una referencia inyectada, luego emite un Intent hacia la Activity padre que actualiza el StateFlow del ViewModel."
        ],
        "correctIndex": 2,
        "feedback": "La secuencia UDF correcta es: UI (Composable ejecuta lambda) → ViewModel (recibe evento, lanza corrutina) → Use Case (valida regla de negocio: título no vacío) → Repository Interface (Domain) → Repository Impl (Data) → Room DAO. Luego el flujo inverso: Room → Repository → ViewModel actualiza _uiState → Compose recompone. Cada capa solo conoce a la siguiente.",
        "distractorReasons": [
            "El Composable nunca debe acceder ni modificar el _uiState (MutableStateFlow privado) del ViewModel; esta violación del encapsulamiento rompería completamente el UDF y la inmutabilidad del estado expuesto.",
            "El NavController gestiona navegación, no persistencia de datos; no tiene rol en el flujo de guardado de información. Mezclar navegación con persistencia de datos viola la separación de responsabilidades.",
            null,
            "El Composable nunca debe acceder directamente al DAO de Room ni emitir Intents hacia la Activity; esas son capas completamente diferentes del sistema y su acceso directo desde la UI viola todas las capas de Clean Architecture."
        ]
    },
    {
        "question": "¿Por qué se dice que el Domain Layer es 'independiente' en la terminología de Clean Architecture, y qué consecuencia práctica tiene esta independencia para el equipo de desarrollo?",
        "options": [
            "Es independiente porque no requiere la declaración de dependencias en el archivo build.gradle.kts del módulo, compilándose de forma autónoma sin el sistema Gradle.",
            "Es independiente porque puede ejecutarse como microservicio separado en un servidor backend, compartiendo el código de negocio entre la app Android y el servidor sin modificaciones.",
            "Es independiente porque no depende de ninguna otra capa del sistema: no importa Android SDK, no conoce Room ni Retrofit, es Kotlin puro. Consecuencia: se puede probar con pruebas unitarias rápidas sin emulador, dispositivo ni ninguna dependencia del framework de Android.",
            "Es independiente porque utiliza el modificador 'sealed' para cerrar su jerarquía de clases, impidiendo que capas externas puedan extender o modificar las entidades del dominio de negocio."
        ],
        "correctIndex": 2,
        "feedback": "La independencia del Domain Layer es su mayor fortaleza: al no importar nada de Android (ni Context, ni Activity, ni Room), cualquier clase del Domain puede probarse con un test JUnit simple en la JVM, sin necesidad de emulador. Esto reduce el tiempo de los tests de minutos a milisegundos y hace el código confiable y mantenible.",
        "distractorReasons": [
            "La independencia del Domain Layer es arquitectónica, no de Gradle; sí requiere declarar dependencias en build.gradle (como la librería de corrutinas para funciones suspend), pero su independencia se refiere a no depender de otras capas del sistema.",
            "Aunque Kotlin Multiplatform permite compartir código entre plataformas, la 'independencia' del Domain Layer en Clean Architecture se refiere a la independencia de otras capas, no a la capacidad de ejecutarse como microservicio.",
            null,
            "El modificador 'sealed' se usa para jerarquías cerradas de clases (como los estados de UI o resultados de red), pero no define la independencia del Domain Layer en Clean Architecture."
        ]
    },
    {
        "question": "Considerando que en iOS las variables locales del ViewController persisten naturalmente ante una rotación de pantalla, ¿por qué esto representa una diferencia de diseño de sistema operativo significativa respecto a Android?",
        "options": [
            "Porque iOS usa Swift que es un lenguaje con garbage collection más eficiente que Kotlin, permitiendo al sistema operativo mantener más objetos en memoria durante la rotación.",
            "Porque Android eligió deliberadamente destruir y recrear la Activity en cada rotación para cargar automáticamente recursos óptimos (layouts, dimensiones, strings) específicos para cada orientación, a diferencia de iOS que mantiene la instancia y actualiza el layout mediante viewWillTransition.",
            "Porque iOS tiene más RAM disponible en sus dispositivos, lo que le permite mantener todas las instancias de ViewControllers en memoria sin destruirlas durante los cambios de orientación del dispositivo.",
            "Porque Android requiere que todas las aplicaciones soporten múltiples orientaciones obligatoriamente, mientras iOS permite que los desarrolladores bloqueen la orientación de las apps sin restricciones del sistema operativo."
        ],
        "correctIndex": 1,
        "feedback": "El instructor explica explícitamente esta diferencia: Android destruye y recrea la Activity para cargar recursos específicos de orientación (archivos en res/layout-land/, valores en res/values-sw600dp/, etc.). Este diseño es una decisión deliberada para optimizar la experiencia en miles de dispositivos Android. iOS mantiene la instancia y usa viewWillTransition para ajustar el layout.",
        "distractorReasons": [
            "Swift usa ARC (Automatic Reference Counting) que libera memoria sin Garbage Collector; Kotlin usa GC en la JVM. Sin embargo, el mecanismo de gestión de memoria no determina el comportamiento ante rotaciones de pantalla.",
            null,
            "La cantidad de RAM disponible no es el factor determinante; la diferencia es de diseño del sistema operativo. Android recrea la Activity por diseño arquitectónico, no por limitaciones de memoria.",
            "Tanto Android como iOS permiten bloquear la orientación; sin embargo, esto no explica la diferencia fundamental de comportamiento del sistema ante rotaciones que sí ocurren en apps que las permiten."
        ]
    },
    {
        "question": "¿Qué papel juega la interfaz ViewModelStoreOwner en el mecanismo de supervivencia del ViewModel ante cambios de configuración en Android?",
        "options": [
            "ViewModelStoreOwner es la interfaz que implementa el ViewModel para declarar al sistema que sus datos son persistibles y deben sobrevivir a la recreación del Activity.",
            "ViewModelStoreOwner es la interfaz que implementan las Activities y Fragments para actuar como el 'dueño' de un ViewModelStore, siendo responsables de retener y proporcionar el almacén de ViewModels entre destrucciones.",
            "ViewModelStoreOwner es la clase abstracta base de todos los ViewModels que permite a Jetpack Hilt inyectar automáticamente el SavedStateHandle sin configuración adicional.",
            "ViewModelStoreOwner es el componente de Jetpack Navigation que mantiene el ViewModelStore activo durante las transiciones entre pantallas del grafo de navegación de la aplicación."
        ],
        "correctIndex": 1,
        "feedback": "El mecanismo funciona así: Activity implementa ViewModelStoreOwner, lo que la convierte en dueña de un ViewModelStore (HashMap que almacena instancias en RAM). Cuando la Activity se va a destruir por rotación, el sistema extrae el ViewModelStore y lo guarda en NonConfigurationInstances. La nueva Activity recupera el mismo ViewModelStore con sus ViewModels intactos.",
        "distractorReasons": [
            "El ViewModel no implementa ninguna interfaz para declarar su persistibilidad; es el mecanismo del ViewModelStore el que gestiona su supervivencia, independientemente de cualquier declaración del ViewModel.",
            null,
            "ViewModelStoreOwner es una interfaz de Jetpack Lifecycle, no de Hilt; Hilt es un framework de inyección de dependencias que puede proporcionar ViewModels pero no define el mecanismo de persistencia ante rotaciones.",
            "El NavGraph de Jetpack Navigation sí puede actuar como ViewModelStoreOwner para ViewModels compartidos entre destinos, pero la definición primaria de ViewModelStoreOwner es la responsabilidad de retener el ViewModelStore, no la navegación."
        ]
    },
    {
        "question": "Cuando el instructor afirma que 'hardcodear lógica de negocio en el ViewModel es el primer paso hacia un código insostenible', ¿cuál es la alternativa correcta que propone?",
        "options": [
            "Mover toda la lógica de negocio directamente a los Composables de la UI Layer, donde Compose puede optimizar automáticamente su ejecución mediante el sistema de recomposición selectiva.",
            "Eliminar completamente el ViewModel y delegar toda la lógica al Repository de la Data Layer, que actúa como orquestador único de todas las operaciones del sistema.",
            "Extraer la lógica de negocio a Use Cases del Domain Layer, dejando al ViewModel únicamente con la responsabilidad de orquestar Use Cases y transformar sus resultados en estados de UI reactivos.",
            "Hardcodear la lógica de negocio en la clase Application de Android, que como Singleton global tiene acceso a todos los componentes del sistema y persiste durante todo el ciclo de vida de la app."
        ],
        "correctIndex": 2,
        "feedback": "La solución que propone Clean Architecture es la extracción a Use Cases: el ViewModel llama a SaveTaskUseCase, GetTasksUseCase, etc. Cada Use Case contiene exactamente una regla de negocio. El ViewModel queda limpio: solo orquesta Use Cases, gestiona el scope de corrutinas y actualiza el StateFlow. Esto hace que el ViewModel sea delgado, testeable y mantenible.",
        "distractorReasons": [
            "Mover lógica de negocio a los Composables es precisamente el antipatrón que el instructor prohíbe; la UI debe ser completamente pasiva sin ninguna lógica de decisión ni acceso a datos.",
            "Eliminar el ViewModel rompería la separación View-ViewModel-Model de MVVM; el Repository de la Data Layer no es el lugar para la lógica de orquestación de presentación.",
            null,
            "La clase Application como Singleton global para lógica de negocio es otro antipatrón; crea acoplamiento fuerte, hace el testing imposible y viola todos los principios de Clean Architecture."
        ]
    },
    {
        "question": "¿Qué problema específico resuelve el patrón NonConfigurationInstances en el ciclo de vida interno de Android para garantizar la supervivencia del ViewModel ante rotaciones?",
        "options": [
            "Serializa el ViewModel completo a un archivo JSON en disco durante la rotación y lo deserializa cuando la nueva Activity es creada, restaurando todos los StateFlows a su último valor emitido.",
            "Permite que la Activity en destrucción transfiera su ViewModelStore a la nueva Activity recreada sin pasar por el disco, manteniendo los ViewModels intactos en RAM entre destrucciones por cambios de configuración.",
            "Almacena los valores del StateFlow en SharedPreferences cifradas durante la rotación, garantizando que incluso en Process Death los datos sean recuperables por la nueva instancia del ViewModel.",
            "Congela todos los hilos del Dispatcher.IO activos durante la rotación para evitar que las corrutinas en progreso accedan a una Activity ya destruida y generen memory leaks en segundo plano."
        ],
        "correctIndex": 1,
        "feedback": "NonConfigurationInstances es una clase estática interna de Activity que el framework usa para retener referencias entre destrucciones por cambios de configuración. Cuando la Activity se destruye por rotación, el sistema extrae el ViewModelStore (con todos sus ViewModels vivos) y lo almacena en NonConfigurationInstances en RAM. La nueva Activity lo recupera, encontrando los ViewModels listos.",
        "distractorReasons": [
            "NonConfigurationInstances opera exclusivamente en RAM, no en disco; la serialización a JSON implicaría un proceso costoso en disco que violaría la velocidad requerida para las rotaciones. Para disco existe SavedStateHandle.",
            null,
            "SharedPreferences es un mecanismo de persistencia en disco para datos simples (configuración de usuario); no tiene relación con NonConfigurationInstances ni con la supervivencia del ViewModel ante rotaciones.",
            "Las corrutinas activas en Dispatcher.IO no se congelan durante la rotación; el viewModelScope continúa activo porque el ViewModel sobrevive. Las corrutinas del scope de la Activity sí se cancelan, por eso se usa viewModelScope."
        ]
    }
];

module.exports = questionsRDA3Tema9;
