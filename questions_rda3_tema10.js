const questionsRDA3Tema10 = [
    {
        "question": "¿Cuál es el rol exclusivo del Hilo Principal (UI Thread) en el modelo monohilo de Android?",
        "options": [
            "Ejecutar operaciones de red y acceso a disco en paralelo con el hilo de la base de datos.",
            "Compilar el bytecode de Kotlin a código nativo antes de renderizar el primer frame.",
            "Es el único hilo autorizado para renderizar la interfaz y atender los eventos táctiles del usuario.",
            "Coordinar los Dispatchers de las corrutinas y asignarles hilos del pool de IO."
        ],
        "correctIndex": 2,
        "feedback": "En el modelo monohilo de Android, el Hilo Principal es el ÚNICO autorizado para dibujar en pantalla y procesar eventos táctiles. Esta restricción impone que toda operación pesada (red, disco, CPU) debe ejecutarse en hilos secundarios.",
        "distractorReasons": [
            "Las operaciones de red y disco van precisamente al Dispatcher.IO para NO ejecutarse en el Hilo Principal.",
            "La compilación bytecode ocurre al instalar la app (AOT) o en tiempo de ejecución (JIT); no es tarea del Hilo Principal.",
            null,
            "Los Dispatchers asignan hilos internamente; el Hilo Principal no los coordina; ese es el rol del runtime de corrutinas."
        ]
    },
    {
        "question": "¿Cuál es el Frame Budget para una pantalla de 60 Hz según el material del instructor?",
        "options": [
            "33.33 ms por frame.",
            "16.67 ms por frame.",
            "5000 ms antes de ANR.",
            "8.33 ms por frame."
        ],
        "correctIndex": 1,
        "feedback": "A 60 Hz, el sistema genera 60 frames por segundo, lo que da exactamente 1000ms / 60 = 16.67 ms por frame. Si el Hilo Principal tarda más que esto, se produce jank (tartamudeo visible en la animación).",
        "distractorReasons": [
            "33.33 ms correspondería a 30 Hz; es el doble del presupuesto correcto a 60 Hz.",
            null,
            "5000 ms es el umbral del error ANR (Application Not Responding), no el Frame Budget de 60 Hz.",
            "8.33 ms corresponde a pantallas de 120 Hz (1000/120), no a 60 Hz."
        ]
    },
    {
        "question": "¿A partir de cuántos segundos bloqueado el Hilo Principal Android lanza el error ANR?",
        "options": [
            "Más de 5 segundos sin respuesta.",
            "Más de 16.67 ms sin respuesta.",
            "Más de 1 segundo sin respuesta.",
            "Más de 30 segundos sin respuesta."
        ],
        "correctIndex": 0,
        "feedback": "El instructor es explícito: el límite crítico del ANR (Application Not Responding) es mayor a 5 segundos de bloqueo del UI Thread. El sistema detecta que la interacción del usuario está impedida y muestra el diálogo de 'La aplicación no responde'.",
        "distractorReasons": [
            null,
            "16.67 ms es el Frame Budget de 60 Hz para evitar jank, no el umbral de ANR.",
            "1 segundo de bloqueo produce jank severo pero no ANR; el umbral del sistema es 5 segundos.",
            "30 segundos es un tiempo exageradamente alto; para entonces el sistema ya habría terminado la app hace mucho."
        ]
    },
    {
        "question": "En la analogía del cajero bancario usada por el instructor, ¿qué representa al Hilo Principal bloqueado?",
        "options": [
            "El cajero que abandona la ventanilla para ir al archivo central, paralizando toda la fila.",
            "El Dispatch.IO que espera sin procesar hasta que el Dispatcher.Main le cede el turno.",
            "El NavController que detiene la pila de navegación al no encontrar la ruta indicada.",
            "El Room Database que bloquea las consultas hasta que termina el @Transaction completo."
        ],
        "correctIndex": 0,
        "feedback": "El instructor usa la analogía: el cajero (UI Thread) se levanta para buscar un documento (operación pesada), la ventanilla queda vacía y la fila de clientes (eventos del usuario) se detiene por completo. Igual ocurre cuando el hilo principal procesa datos pesados.",
        "distractorReasons": [
            null,
            "Dispatchers.IO opera en un pool de hilos separado; no espera al Dispatcher.Main para procesar.",
            "El NavController gestiona navegación; no tiene relación con la analogía del cajero bancario.",
            "Room con @Transaction garantiza ACID en operaciones de BD; no es la analogía usada para el bloqueo del Hilo Principal."
        ]
    },
    {
        "question": "¿Qué característica hace a las corrutinas de Kotlin 'cooperativas' a diferencia de los hilos del sistema?",
        "options": [
            "Pueden pausar su ejecución voluntariamente (en puntos de suspensión) sin bloquear el hilo en que corren.",
            "Están ligadas permanentemente a un hilo del sistema operativo que les pertenece exclusivamente.",
            "Pueden ejecutarse en múltiples CPUs físicos simultáneamente sin coordinación del sistema operativo.",
            "Se compilan con el compilador LLVM en lugar del compilador K2 para mayor eficiencia de CPU."
        ],
        "correctIndex": 0,
        "feedback": "Las corrutinas son cooperativas porque la suspensión es voluntaria: en cada punto `suspend`, la corrutina cede el control del hilo sin bloquearlo, permitiendo que ese mismo hilo ejecute otras tareas. Esto es fundamentalmente diferente al bloqueo de hilos tradicionales.",
        "distractorReasons": [
            null,
            "Las corrutinas NO están ligadas a un hilo exclusivo; pueden resumirse en un hilo diferente al que las suspendió.",
            "Las corrutinas no ejecutan en múltiples CPUs directamente; el paralelismo real requiere Dispatchers.Default en hardware multi-núcleo.",
            "Las corrutinas se compilan con el compilador de Kotlin (K2); no usan LLVM; esa afirmación es técnicamente incorrecta."
        ]
    },
    {
        "question": "¿Qué significa que las corrutinas sean 'hilos ligeros' (lightweight)?",
        "options": [
            "Que no están ligadas a recursos pesados del hardware y permiten ejecutar miles simultáneamente sin el alto costo de los hilos tradicionales.",
            "Que el compilador las convierte en funciones inline para eliminar el overhead de invocación.",
            "Que solo pueden ejecutar operaciones de menos de 16 ms para no exceder el Frame Budget.",
            "Que consumen menos batería porque se ejecutan en los núcleos de eficiencia (efficiency cores) del procesador."
        ],
        "correctIndex": 0,
        "feedback": "El instructor explica: las corrutinas son hilos ligeros porque no están atadas a recursos pesados del sistema operativo. Se pueden crear miles simultáneamente sin el alto costo de memoria que implicaría crear miles de hilos tradicionales del SO.",
        "distractorReasons": [
            null,
            "El modificador inline es para funciones de orden superior lambda; no tiene relación con la naturaleza ligera de las corrutinas.",
            "Las corrutinas no tienen límite de 16 ms; pueden ejecutar operaciones largas en background gracias precisamente a su naturaleza suspendible.",
            "El consumo de batería por núcleos de eficiencia es una característica de hardware (big.LITTLE); no define qué hace una corrutina 'ligera'."
        ]
    },
    {
        "question": "¿Qué hace el modificador `suspend` en una función de Kotlin?",
        "options": [
            "Cancela la ejecución de la función cuando el ViewModel se destruye.",
            "Convierte la función en una función inline que el compilador expande en el lugar de la llamada.",
            "Indica que la función puede pausar su ejecución y esperar una operación asíncrona sin bloquear el hilo.",
            "Marca la función para que solo pueda llamarse desde el Dispatcher.IO."
        ],
        "correctIndex": 2,
        "feedback": "El modificador `suspend` indica que la función puede pausar (suspender) su ejecución en ese punto para esperar una operación asíncrona, liberando el hilo actual inmediatamente para que el sistema procese otras tareas. Solo puede llamarse desde otra función suspend o desde una corrutina.",
        "distractorReasons": [
            "La cancelación de corrutinas al destruir el ViewModel es responsabilidad del viewModelScope, no del modificador suspend.",
            "Las funciones inline expanden su cuerpo en el lugar de llamada; suspend transforma la función en una máquina de estados internamente.",
            null,
            "Una función suspend puede llamarse desde cualquier Dispatcher (Main, IO, Default); no está restringida a IO."
        ]
    },
    {
        "question": "¿Cuándo se debe usar Dispatchers.Main en una corrutina?",
        "options": [
            "Para actualizar la interfaz gráfica o interactuar con componentes de la UI.",
            "Para operaciones de red pesadas que requieren alta velocidad de transferencia.",
            "Para cálculos intensivos de CPU como ordenamiento de grandes conjuntos de datos.",
            "Para operaciones de lectura y escritura en la base de datos Room."
        ],
        "correctIndex": 0,
        "feedback": "Dispatchers.Main es el hilo principal de Android, el único autorizado para actualizar la UI. Se usa cuando la corrutina necesita emitir un nuevo estado al StateFlow que la UI observa, o cuando manipula directamente componentes de la interfaz.",
        "distractorReasons": [
            null,
            "Las operaciones de red van a Dispatchers.IO (optimizado para entrada/salida de red y disco), no a Dispatchers.Main.",
            "Los cálculos intensivos de CPU van a Dispatchers.Default (uso de múltiples núcleos), no a Dispatchers.Main.",
            "Room opera en Dispatchers.IO; ejecutar Room en Dispatchers.Main bloquearía la interfaz y causaría ANR."
        ]
    },
    {
        "question": "¿Para qué tipo de operaciones está optimizado Dispatchers.IO?",
        "options": [
            "Para cálculos matemáticos intensivos que saturan múltiples núcleos del procesador.",
            "Para lanzar nuevas corrutinas hijas dentro del alcance del viewModelScope.",
            "Para renderizar animaciones complejas y transformaciones visuales en Compose.",
            "Para operaciones de red, archivos y base de datos (entrada/salida)."
        ],
        "correctIndex": 3,
        "feedback": "El instructor define: Dispatchers.IO está optimizado para red, archivos y BD. Es el contexto apropiado para llamadas a APIs REST con Retrofit y operaciones de Room, ya que estas operaciones involucran espera de I/O, no cómputo intensivo de CPU.",
        "distractorReasons": [
            "Los cálculos matemáticos intensivos que saturan CPU van a Dispatchers.Default, no a Dispatchers.IO.",
            "Lanzar corrutinas hijas es una operación estructural del scope; no depende del tipo de Dispatcher usado.",
            "Las animaciones y transformaciones visuales en Compose se ejecutan en el hilo principal (Dispatchers.Main), no en IO.",
            null
        ]
    },
    {
        "question": "¿Para qué está diseñado Dispatchers.Default?",
        "options": [
            "Para ejecutar código en el Hilo Principal cuando la UI necesita actualizarse.",
            "Para gestionar la persistencia en disco de SavedStateHandle entre rotaciones.",
            "Para operaciones de red que requieren múltiples conexiones simultáneas con el servidor.",
            "Para tareas intensivas de CPU como procesamiento de imágenes, ordenamiento o cálculos complejos."
        ],
        "correctIndex": 3,
        "feedback": "Dispatchers.Default está diseñado para tareas intensivas de CPU. Usa un pool de hilos equivalente al número de núcleos del procesador, optimizando el uso del hardware para cálculos complejos sin bloquear la UI.",
        "distractorReasons": [
            "El Hilo Principal de UI es Dispatchers.Main, no Dispatchers.Default.",
            "SavedStateHandle persiste en disco; eso es una operación de I/O que correspondería a Dispatchers.IO.",
            "Las conexiones de red van a Dispatchers.IO; Default no es el Dispatcher indicado para operaciones de entrada/salida.",
            null
        ]
    },
    {
        "question": "¿Qué es viewModelScope y qué ventaja arquitectónica aporta?",
        "options": [
            "Un objeto que inyecta el Repository en el ViewModel durante su inicialización.",
            "El CoroutineScope vinculado al ciclo de vida del ViewModel que cancela automáticamente sus corrutinas al destruirse.",
            "Un anotador que marca el ViewModel para que Room pueda persistirlo durante las rotaciones.",
            "La función que transforma el StateFlow del ViewModel en un State<T> observable por Compose."
        ],
        "correctIndex": 1,
        "feedback": "viewModelScope es el CoroutineScope vinculado al ciclo de vida del ViewModel. Su ventaja clave: cancela automáticamente todas las corrutinas en curso cuando el ViewModel se destruye, evitando memory leaks y operaciones huérfanas.",
        "distractorReasons": [
            "La inyección del Repository se hace manualmente en el constructor o con Hilt; viewModelScope no cumple esa función.",
            null,
            "No existe ningún anotador que haga a Room persistir el ViewModel; ese mecanismo lo gestiona el ViewModelStore.",
            "collectAsState() es la función que transforma StateFlow en State<T> para Compose; eso lo hace en la View, no viewModelScope."
        ]
    },
    {
        "question": "¿Qué diferencia fundamental existe entre Concurrencia y Paralelismo?",
        "options": [
            "La concurrencia es la alternancia (intercalación) de tareas; el paralelismo es la ejecución física simultánea en múltiples núcleos.",
            "La concurrencia requiere hardware multi-núcleo; el paralelismo puede ocurrir en un solo núcleo.",
            "La concurrencia ocurre en el Dispatcher.Main; el paralelismo ocurre en el Dispatcher.Default.",
            "El paralelismo es una técnica de software; la concurrencia es exclusivamente una capacidad del hardware."
        ],
        "correctIndex": 0,
        "feedback": "El instructor define: la Concurrencia estructura el software para gestionar múltiples procesos mediante intercalación de tareas (viable en un solo núcleo). El Paralelismo es ejecución física simultánea que exige hardware multi-núcleo para distribuir cargas.",
        "distractorReasons": [
            null,
            "Es exactamente al revés: la concurrencia puede ocurrir en un solo núcleo; el paralelismo requiere múltiples núcleos físicos.",
            "Ambas pueden ocurrir en cualquier Dispatcher; no están atadas a Dispatchers.Main ni Dispatchers.Default exclusivamente.",
            "Ambas son tanto conceptos de hardware como de software; esta división es incorrecta."
        ]
    },
    {
        "question": "¿Qué es la arquitectura big.LITTLE en el contexto de hardware móvil?",
        "options": [
            "Un sistema de archivos dual que separa los datos de las aplicaciones instaladas de los datos de usuario.",
            "Un patrón de diseño de software donde los ViewModels grandes delegan tareas a ViewModels pequeños.",
            "Una arquitectura que combina núcleos de alto rendimiento (big) con núcleos de eficiencia energética (LITTLE) para optimizar potencia y batería.",
            "El sistema de caché en dos niveles (L1 y L2) del procesador ARM que optimiza el acceso a memoria."
        ],
        "correctIndex": 2,
        "feedback": "big.LITTLE es la arquitectura de procesadores ARM que combina núcleos de alto rendimiento (big cores, para carga máxima) con núcleos de eficiencia energética (LITTLE cores, para tareas livianas). Esto es fundamental para entender cómo el paralelismo móvil optimiza energía.",
        "distractorReasons": [
            "Un sistema de archivos dual no existe como tal en Android; big.LITTLE es una arquitectura de procesador, no de almacenamiento.",
            "big.LITTLE es un término de hardware de ARM; no existe ningún patrón de software de ViewModels con ese nombre.",
            null,
            "L1 y L2 son niveles de caché del procesador, independientes de la arquitectura big.LITTLE de núcleos de CPU."
        ]
    },
    {
        "question": "¿Cuál de las siguientes es una causa principal de un error ANR según el material del instructor?",
        "options": [
            "Declarar un ViewModel sin la anotación @HiltViewModel.",
            "Ejecutar una llamada síncrona a una API de red en el Hilo Principal.",
            "Tener múltiples NavControllers en el mismo NavHost.",
            "Usar `collectAsState()` en lugar de `observeAsState()` en un Composable."
        ],
        "correctIndex": 1,
        "feedback": "El instructor lista las causas principales de ANR: Red (llamadas síncronas a APIs en el UI Thread), Disco (lectura/escritura pesada en el hilo principal), y CPU (procesamiento complejo en el hilo UI). Ejecutar una red síncrona en Main es el ejemplo más común.",
        "distractorReasons": [
            "No usar @HiltViewModel es un error de inyección de dependencias, no una causa de ANR.",
            null,
            "Múltiples NavControllers causan comportamientos de navegación impredecibles, no ANR del Hilo Principal.",
            "collectAsState() y observeAsState() son equivalentes; usar uno u otro no produce ANR."
        ]
    },
    {
        "question": "¿A qué se refiere el instructor al comparar una corrutina con 'una pestaña del navegador vs una ventana del sistema operativo'?",
        "options": [
            "Una ventana de OS (hilo) es pesada y exclusiva; una pestaña (corrutina) es ligera y vive dentro del mismo proceso.",
            "Las ventanas del OS son más eficientes que las pestañas del navegador para tareas de red.",
            "Las corrutinas compilan HTML igual que un navegador compila páginas web para renderizarlas.",
            "Las corrutinas requieren un navegador web instalado para ejecutarse, igual que las pestañas."
        ],
        "correctIndex": 0,
        "feedback": "La analogía del instructor: una ventana del OS (hilo del sistema) es pesada, con su propio stack y recursos; una pestaña (corrutina) es ligera, vive dentro de la misma ventana/proceso, y miles pueden coexistir sin el costo que implicaría abrir miles de ventanas.",
        "distractorReasons": [
            null,
            "La eficiencia de pestañas vs ventanas no es el punto de la analogía; es sobre el costo de recursos de creación.",
            "Las corrutinas compilan a máquinas de estados de Kotlin, no tienen relación con la compilación de HTML.",
            "Las corrutinas no tienen ninguna relación con navegadores web; la analogía es metafórica, no técnica."
        ]
    },
    {
        "question": "¿Qué ocurre internamente cuando el compilador de Kotlin encuentra el modificador `suspend`?",
        "options": [
            "Genera un bloque synchronized() automático para garantizar thread-safety.",
            "Convierte la función en una función inline para eliminar el overhead de invocación.",
            "Agrega una anotación @JvmSuspend en el bytecode para que la JVM la gestione como hilo ligero.",
            "Transforma la función en una máquina de estados mediante la técnica CPS (Continuation Passing Style)."
        ],
        "correctIndex": 3,
        "feedback": "Internamente, el compilador transforma cada función `suspend` usando CPS (Continuation Passing Style): genera una máquina de estados donde cada punto de suspensión representa un estado. El runtime puede pausar y reanudar la ejecución navegando entre estos estados.",
        "distractorReasons": [
            "synchronized() es para exclusión mutua entre hilos; suspend no genera ningún bloque de sincronización automático.",
            "Las funciones inline eliminan el overhead de lambdas; suspend transforma la función en máquina de estados, son mecanismos distintos.",
            "No existe la anotación @JvmSuspend; el mecanismo es interno del compilador de Kotlin, no una anotación de la JVM.",
            null
        ]
    },
    {
        "question": "¿Cuál es el Frame Budget para una pantalla de 120 Hz?",
        "options": [
            "16.67 ms por frame.",
            "5.00 ms por frame.",
            "33.33 ms por frame.",
            "8.33 ms por frame."
        ],
        "correctIndex": 3,
        "feedback": "A 120 Hz, el sistema genera 120 frames por segundo: 1000ms / 120 = 8.33 ms por frame. Las pantallas de alta frecuencia de refresco exigen que el Hilo Principal procese cada frame en menos de la mitad del tiempo que a 60 Hz.",
        "distractorReasons": [
            "16.67 ms es el Frame Budget de 60 Hz; a 120 Hz el presupuesto se reduce a la mitad.",
            "5 ms sería 200 Hz; ninguna pantalla móvil comercial opera a esa frecuencia actualmente.",
            "33.33 ms correspondería a 30 Hz; es más del cuádruple del presupuesto a 120 Hz.",
            null
        ]
    },
    {
        "question": "¿Por qué el instructor dice que las corrutinas ofrecen 'asincronía sin bloquear el UI Thread'?",
        "options": [
            "Porque usan la memoria de la GPU en lugar de la RAM del sistema para sus operaciones.",
            "Porque se compilan como bytecode nativo ARM que no pasa por el Hilo Principal durante su ejecución.",
            "Porque la función suspend libera el hilo actual inmediatamente al pausarse, permitiendo que ese hilo siga procesando otras tareas.",
            "Porque se ejecutan en un proceso de sistema separado que no comparte memoria con la app."
        ],
        "correctIndex": 2,
        "feedback": "El instructor explica: cuando una corrutina alcanza un punto `suspend`, libera el hilo actual inmediatamente. Ese hilo queda libre para procesar otros eventos (como toques de pantalla), y la corrutina se reanuda más tarde cuando la operación asíncrona completa.",
        "distractorReasons": [
            "Las corrutinas usan la RAM del dispositivo como cualquier otro código; no tienen acceso especial a la memoria de la GPU.",
            "Las corrutinas se compilan por el compilador de Kotlin a bytecode JVM normal; no son código nativo ARM que evite el Hilo Principal.",
            null,
            "Las corrutinas corren dentro del mismo proceso de la app; no son procesos separados del sistema operativo."
        ]
    },
    {
        "question": "En el contexto de concurrencia estructurada, ¿qué garantiza el CoroutineScope?",
        "options": [
            "Que las corrutinas del scope se ejecuten secuencialmente para evitar condiciones de carrera.",
            "Que el StateFlow emitido dentro del scope sea automáticamente observado por los Composables.",
            "Que todas las corrutinas del scope comparten el mismo Dispatcher asignado en la creación.",
            "Que las corrutinas hijas se cancelen automáticamente cuando el scope padre se cancela, garantizando la liberación de recursos."
        ],
        "correctIndex": 3,
        "feedback": "El CoroutineScope delimita el ciclo de vida de las corrutinas: cuando el scope se cancela (ej: viewModelScope al destruirse el ViewModel), TODAS las corrutinas hijas se cancelan automáticamente. Esto garantiza la liberación de recursos sin memory leaks.",
        "distractorReasons": [
            "Las corrutinas dentro de un scope no son necesariamente secuenciales; pueden lanzarse en paralelo con launch{}.",
            "La observación del StateFlow en Compose depende de collectAsState(); no es automática por el scope.",
            "Las corrutinas dentro de un scope pueden usar diferentes Dispatchers; no están obligadas a compartir el mismo.",
            null
        ]
    },
    {
        "question": "¿Cuál es la diferencia principal entre las Corrutinas de Kotlin y los Threads tradicionales del sistema operativo?",
        "options": [
            "Las corrutinas requieren la anotación @Thread para funcionar; los Threads se crean sin anotaciones.",
            "Los Threads pueden ejecutar código suspend; las corrutinas no pueden bloquear un Thread.",
            "Las corrutinas son gestionadas por el runtime de Kotlin y no están atadas a un Thread físico del OS, siendo mucho más baratas de crear.",
            "Los Threads son más eficientes en dispositivos ARM big.LITTLE; las corrutinas solo funcionan en núcleos de eficiencia."
        ],
        "correctIndex": 2,
        "feedback": "La diferencia clave: los Threads son recursos del SO (costosos, ligados al hardware). Las corrutinas son entidades del runtime de Kotlin: no están atadas a un Thread físico, son baratas de crear, y pueden pausarse/resumirse en diferentes Threads del pool.",
        "distractorReasons": [
            "No existe la anotación @Thread; los Threads se crean con Thread {} o Executors; las corrutinas con launch{}.",
            "Los Threads NO pueden ejecutar funciones suspend directamente; eso requiere un scope de corrutinas.",
            null,
            "Las corrutinas funcionan con cualquier arquitectura de procesador; no hay restricción a núcleos big.LITTLE."
        ]
    },
    {
        "question": "¿Por qué el instructor menciona la arquitectura big.LITTLE en el contexto de Concurrencia vs Paralelismo?",
        "options": [
            "Para explicar por qué las apps Android deben compilarse con soporte para ARM64 y x86.",
            "Porque los núcleos de eficiencia (LITTLE) ejecutan las corrutinas suspend y los núcleos de rendimiento (big) ejecutan Dispatchers.Main.",
            "Para ilustrar cómo el hardware móvil moderno puede ejecutar paralelismo real distribuyendo cargas en sus diferentes núcleos físicos.",
            "Para demostrar que el Dispatcher.Default usa los núcleos big y el Dispatcher.IO usa los núcleos LITTLE."
        ],
        "correctIndex": 2,
        "feedback": "El instructor menciona big.LITTLE para ilustrar la diferencia entre concurrencia y paralelismo: big.LITTLE es hardware diseñado para paralelismo real (ejecución simultánea en múltiples núcleos físicos). La concurrencia, en cambio, puede ocurrir en un solo núcleo mediante intercalación.",
        "distractorReasons": [
            "El soporte para ARM64/x86 es un tema de compatibilidad de compilación; no es el punto de la mención de big.LITTLE.",
            "No existe una asignación fija donde los núcleos LITTLE ejecuten suspend y los big ejecuten Main; el scheduler del OS decide.",
            null,
            "No existe ninguna asignación directa entre Dispatchers específicos y tipos de núcleos big.LITTLE en el runtime de Kotlin."
        ]
    },
    {
        "question": "¿Qué problema específico resuelve el uso de `viewModelScope.launch { }` para las llamadas a Retrofit?",
        "options": [
            "Permite que la llamada de red se ejecute en un hilo secundario sin bloquear el Hilo Principal, y se cancela si el ViewModel se destruye.",
            "Encripta las cabeceras HTTP de la solicitud para cumplir con los requisitos de seguridad de Android.",
            "Gestiona los reintentos automáticos si la llamada falla por timeout de red.",
            "Convierte automáticamente el JSON de la respuesta al modelo de datos Kotlin sin Gson ni Moshi."
        ],
        "correctIndex": 0,
        "feedback": "viewModelScope.launch {} resuelve dos problemas: (1) ejecuta la llamada en un contexto secundario (con withContext(Dispatchers.IO)) sin bloquear el Hilo Principal, y (2) cancela automáticamente la operación si el ViewModel se destruye, evitando leaks.",
        "distractorReasons": [
            null,
            "La encriptación de cabeceras HTTP se configura en el OkHttpClient con interceptores; no es función del viewModelScope.",
            "Los reintentos automáticos son responsabilidad de la librería de red (OkHttp retry, Retrofit) o de lógica personalizada; no del scope.",
            "La deserialización JSON requiere Gson, Moshi o Kotlinx; el scope de corrutinas no hace eso automáticamente."
        ]
    }
];
module.exports = questionsRDA3Tema10;
