const questionsRDA3Tema10 = [
    {
        "question": "En el modelo de ejecución monohilo de Android, ¿cuál es el rol exclusivo e irrenunciable del Hilo Principal (UI Thread) y qué consecuencia arquitectónica fundamental impone esta restricción?",
        "options": [
            "El Hilo Principal es el único autorizado para renderizar la interfaz gráfica de usuario, lo que impone la regla fundamental de que NINGUNA operación larga (red, disco, CPU intensiva) debe ejecutarse en él.",
            "El Hilo Principal gestiona exclusivamente las peticiones de red mediante Retrofit, mientras los hilos secundarios del Dispatcher.IO se encargan del renderizado visual de los Composables en pantalla.",
            "El Hilo Principal coordina la sincronización entre la base de datos Room local y las respuestas de la API remota, dejando el renderizado de UI a un hilo de composición independiente de Jetpack Compose.",
            "El Hilo Principal ejecuta en paralelo tanto el renderizado de UI como las operaciones de red, ya que el Android Runtime ART optimiza automáticamente su distribución entre los núcleos del procesador."
        ],
        "correctIndex": 0,
        "feedback": "El Hilo Principal es el único que puede tocar la UI; esta es una restricción del sistema de renderizado de Android. Como consecuencia, toda operación que pueda tomar tiempo (llamadas de red, lectura de disco, algoritmos pesados) debe ejecutarse en hilos secundarios (corrutinas con Dispatchers.IO o Dispatchers.Default), dejando el Hilo Principal libre para el frame budget.",
        "distractorReasons": [
            null,
            "Es exactamente al contrario: el Hilo Principal renderiza la UI y los hilos secundarios (Dispatcher.IO) gestionan las operaciones de red. Que Retrofit opere en el Hilo Principal causaría ANR.",
            "Room y Retrofit deben operar exclusivamente en hilos secundarios; el Hilo Principal no coordina operaciones de datos. Es precisamente porque sincronizar datos en el Hilo Principal congela la UI.",
            "ART no distribuye automáticamente el trabajo del Hilo Principal entre núcleos; el renderizado de UI siempre ocurre en el Hilo Principal y el desarrollador debe explícitamente mover el trabajo pesado a otros hilos."
        ]
    },
    {
        "question": "¿Qué significa técnicamente el concepto de 'Frame Budget' (Presupuesto de Cuadros) en el contexto del Hilo Principal de Android y cuándo se produce el fenómeno conocido como 'jank'?",
        "options": [
            "El Frame Budget es el límite máximo de megabytes que el Hilo Principal puede consumir por segundo de renderizado, y el jank ocurre cuando el Garbage Collector de ART supera ese límite liberando memoria.",
            "El Frame Budget es el tiempo máximo disponible por frame para que el Hilo Principal procese todo su trabajo: 16.67ms a 60Hz o 8.33ms a 120Hz. El jank (tirones visuales) ocurre cuando el Hilo Principal no termina su trabajo en ese tiempo.",
            "El Frame Budget es el número máximo de Composables que pueden existir simultáneamente en el árbol de composición, y el jank ocurre cuando se supera ese límite durante una recomposición masiva.",
            "El Frame Budget es la cantidad de corrutinas que viewModelScope puede ejecutar de forma simultánea antes de degradar el rendimiento visual de la interfaz de usuario en dispositivos de gama baja."
        ],
        "correctIndex": 1,
        "feedback": "El instructor es preciso: a 60Hz el sistema produce 60 frames por segundo, dando al Hilo Principal exactamente 16.67ms por frame. A 120Hz (pantallas de alta frecuencia) ese tiempo se reduce a 8.33ms. Si el Hilo Principal realiza trabajo que tarda más que ese presupuesto, pierde frames y el usuario percibe el 'jank': animaciones entrecortadas y UI poco fluida.",
        "distractorReasons": [
            "El Frame Budget mide tiempo (milisegundos por frame), no megabytes de memoria; el Garbage Collector puede causar pauses que consuman parte del budget, pero el jank no se define en términos de memoria sino de tiempo de renderizado.",
            null,
            "El árbol de composición no tiene un límite fijo de Composables; el jank no está relacionado con la cantidad de nodos sino con el tiempo que el Hilo Principal tarda en procesar cada frame.",
            "viewModelScope gestiona el alcance de las corrutinas del ViewModel y no tiene un límite fijo de corrutinas simultáneas; además el jank es un problema del Hilo Principal de UI, no del scope de corrutinas en hilos secundarios."
        ]
    },
    {
        "question": "¿Qué es técnicamente el error ANR (Application Not Responding) en Android, cuál es su límite crítico y cuáles son sus tres causas principales según el material del instructor?",
        "options": [
            "Es un error de compilación que ocurre cuando el ViewModel intenta emitir un estado nulo al StateFlow, con un límite de 3 intentos antes de que el sistema genere un reporte de crash al Play Console.",
            "Es una excepción lanzada por el Android Runtime (ART) cuando el Garbage Collector detecta una referencia circular entre la Activity y el ViewModel que supera los 2 segundos de resolución.",
            "Es el estado donde el sistema detecta que el UI Thread lleva bloqueado más de 5 segundos sin responder a eventos del usuario (pantalla congelada). Sus causas principales son: llamadas síncronas a APIs de red, lectura/escritura pesada en disco (I/O), y procesamiento intensivo de CPU en el hilo UI.",
            "Es el mecanismo por el cual Android fuerza el cierre de apps que consumen más del 80% de la CPU durante más de 10 segundos continuos, mostrando un diálogo de error al usuario final."
        ],
        "correctIndex": 2,
        "feedback": "ANR es el 'Application Not Responding': cuando el sistema detecta que el Hilo Principal lleva bloqueado más de 5 segundos, muestra el diálogo de ANR al usuario. Las tres causas del instructor son precisas: (1) Red síncrona (llamada HTTP en el Hilo Principal), (2) Disco pesado (I/O en el Hilo Principal), (3) CPU intensiva (cálculos complejos en el Hilo Principal). La solución a todas: corrutinas.",
        "distractorReasons": [
            "ANR no es un error de compilación; ocurre en tiempo de ejecución cuando el Hilo Principal se bloquea. Los errores de StateFlow con nulos se manejan con null-safety de Kotlin, no generan ANR.",
            "ANR no es una excepción del Garbage Collector; el GC puede causar pauses breves pero no ANRs. Las referencias circulares entre Activity y ViewModel se previenen con el mecanismo del ViewModelStore, no generan ANR.",
            null,
            "El límite de ANR es 5 segundos, no 10; y no es un umbral de consumo de CPU sino de tiempo sin respuesta del Hilo Principal. El 80% de CPU no tiene relación con el mecanismo de ANR."
        ]
    },
    {
        "question": "La analogía del 'cajero de banco' que usa el instructor para explicar el ANR describe una situación donde el cajero abandona la ventanilla para buscar un documento. ¿Qué elemento de Android representa cada parte de esta analogía?",
        "options": [
            "El cajero representa al ViewModel, la ventanilla representa el StateFlow, el documento largo representa el Use Case del Domain Layer, y la fila de clientes representa el Back Stack de navegación.",
            "El cajero representa el UI Thread (Hilo Principal), la ventanilla vacía representa la interfaz congelada sin respuesta, el documento largo representa una operación pesada (red/disco/CPU), y la fila de clientes que se detiene representa los eventos del usuario sin procesar.",
            "El cajero representa el Dispatcher.IO, la ventanilla representa el NavHost, el documento largo representa una transacción de Room, y la fila de clientes representa las corrutinas en espera del viewModelScope.",
            "El cajero representa el Android Runtime (ART), la ventanilla representa el Frame Budget, el documento largo representa el Garbage Collector en ejecución, y la fila de clientes son los frames pendientes de renderizado."
        ],
        "correctIndex": 1,
        "feedback": "El instructor usa esta analogía precisamente: si el único cajero (UI Thread) se va a buscar un documento largo (operación pesada como llamada a red o lectura de disco), la ventanilla queda vacía (UI congelada) y la fila de clientes se detiene (los toques del usuario no se procesan). Exactamente igual ocurre cuando el UI Thread ejecuta trabajo pesado: la interfaz deja de responder.",
        "distractorReasons": [
            "El ViewModel es el mediador reactivo entre UI y datos; no es el 'cajero' (el que atiende directamente al usuario). El cajero representa al Hilo Principal que procesa directamente los eventos de la UI.",
            null,
            "El Dispatcher.IO es el hilo optimizado para operaciones de I/O; es precisamente el 'documento' donde debería ir a buscar la información sin abandonar la ventanilla, no el cajero en sí.",
            "El Android Runtime gestiona la ejecución de código compilado; no es el 'cajero'. El Frame Budget es el tiempo disponible por frame, no la ventanilla. Esta opción mezcla conceptos técnicos sin coherencia con la analogía."
        ]
    },
    {
        "question": "¿Cuál es la definición técnica precisa de una Corrutina de Kotlin y qué las diferencia fundamentalmente de los hilos tradicionales del sistema operativo?",
        "options": [
            "Las corrutinas son funciones asíncronas que se ejecutan en el kernel de Linux mediante llamadas al sistema (syscalls), siendo más eficientes que los hilos Java porque acceden directamente al hardware sin pasar por la JVM.",
            "Las corrutinas son objetos Thread optimizados por el compilador K2 que se asignan automáticamente a los núcleos de procesador disponibles mediante el scheduler del sistema operativo Android.",
            "Las corrutinas son hilos ligeros cooperativos gestionados por el runtime de Kotlin (no por el SO), que pueden ejecutarse en miles simultáneamente sin el alto costo de memoria de los hilos del sistema, y cuyo superpoder es poder pausar su ejecución sin bloquear el hilo en que corren.",
            "Las corrutinas son callbacks asíncronos similares a las Promises de JavaScript, que se ejecutan en el Dispatcher.Main para garantizar que todos los resultados lleguen al Hilo Principal sin necesidad de sincronización adicional."
        ],
        "correctIndex": 2,
        "feedback": "El instructor define las corrutinas como 'hilos ligeros cooperativos'. A diferencia de los threads del SO (que consumen MB de memoria de pila y recursos del kernel), una corrutina es gestionada por el runtime de Kotlin y consume muy pocos recursos. Se pueden crear miles simultáneamente. Su superpoder es la SUSPENSIÓN: pausan su ejecución esperando un resultado asíncrono sin bloquear el hilo subyacente.",
        "distractorReasons": [
            "Las corrutinas NO realizan syscalls al kernel de Linux ni acceden directamente al hardware; son abstracciones del runtime de Kotlin que se ejecutan sobre hilos del JVM, siendo transparentes al sistema operativo.",
            "Las corrutinas no son 'threads optimizados'; son una abstracción completamente diferente. Los threads son gestionados por el SO, las corrutinas por el runtime de Kotlin. El compilador K2 no las convierte en threads.",
            null,
            "Las corrutinas no son callbacks ni Promises; son una abstracción de concurrencia estructurada con sintaxis secuencial. No se ejecutan exclusivamente en Dispatcher.Main; pueden cambiar de dispatcher con withContext()."
        ]
    },
    {
        "question": "El instructor afirma que 'la suspensión es el superpoder de las corrutinas'. ¿Qué ocurre exactamente cuando una función suspend llega a un punto de suspensión durante su ejecución?",
        "options": [
            "La función suspend bloquea el hilo en que se ejecuta durante el tiempo que tarda la operación asíncrona, luego el sistema la reanuda automáticamente en el mismo hilo cuando el resultado está disponible.",
            "La función suspend libera el hilo en que se ejecuta inmediatamente, permitiendo que ese hilo procese otras tareas. Cuando la operación asíncrona termina, la corrutina se reanuda (posiblemente en el mismo u otro hilo) desde exactamente donde se suspendió.",
            "La función suspend crea un nuevo hilo del sistema operativo para ejecutar la operación asíncrona en paralelo, luego destruye ese hilo cuando la operación termina para liberar los recursos del kernel.",
            "La función suspend serializa su estado interno a un Bundle de Android y lo almacena en el SavedStateHandle, reanudando la ejecución desde ese Bundle cuando el resultado asíncrono está disponible."
        ],
        "correctIndex": 1,
        "feedback": "Esta es la diferencia clave entre 'suspensión' y 'bloqueo': cuando una corrutina llega a una función suspend (como una llamada de red), LIBERA el hilo subyacente inmediatamente. Ese hilo queda libre para procesar otros trabajos. Cuando la respuesta llega, el runtime reanuda la corrutina (en el dispatcher apropiado) desde exactamente donde se detuvo, sin haber bloqueado ningún hilo durante la espera.",
        "distractorReasons": [
            "Bloquear el hilo durante la espera es exactamente lo que ocurre con las llamadas SÍNCRONAS tradicionales (que producen ANR si están en el UI Thread). La suspensión es lo opuesto: libera el hilo en lugar de bloquearlo.",
            null,
            "Las corrutinas NO crean nuevos hilos del sistema operativo; esa es precisamente su ventaja. Reutilizan un pool fijo de hilos (gestionados por los Dispatchers) sin el costo de creación y destrucción de threads del kernel.",
            "El SavedStateHandle es un mecanismo de persistencia en disco para el estado de UI ante Process Death; no tiene ningún rol en el mecanismo de suspensión y reanudación de corrutinas."
        ]
    },
    {
        "question": "¿Cuál es la analogía que usa el instructor para explicar la relación entre una corrutina y un hilo del sistema operativo?",
        "options": [
            "Una corrutina es a un hilo lo que un proceso de Linux es a un daemon del sistema: ambos son independientes pero uno tiene mayor prioridad de ejecución según el scheduler del kernel.",
            "Una corrutina es a un hilo lo que una pestaña del navegador es a una ventana del sistema operativo: múltiples pestañas (corrutinas) pueden existir dentro de una sola ventana (hilo), siendo mucho más ligeras individualmente.",
            "Una corrutina es a un hilo lo que un Fragment es a una Activity en Android: una unidad de trabajo más pequeña y reutilizable que puede existir de forma independiente o dentro de una unidad mayor.",
            "Una corrutina es a un hilo lo que un StateFlow es a un LiveData: una versión más moderna y eficiente que reemplaza completamente a su predecesor sin ninguna pérdida de funcionalidad."
        ],
        "correctIndex": 1,
        "feedback": "El instructor usa esta analogía precisa: igual que múltiples pestañas del navegador pueden coexistir dentro de una sola ventana del SO (siendo cada pestaña mucho más ligera que una ventana completa), múltiples corrutinas pueden ejecutarse dentro de un único hilo sin el costo de memoria de crear threads del SO independientes. Es una relación de muchos-a-uno muy eficiente.",
        "distractorReasons": [
            "Los daemons de Linux son procesos del sistema que corren en segundo plano; no guardan relación conceptual con la relación corrutina-hilo en Kotlin. Esta analogía no proviene del material del instructor.",
            null,
            "Fragment-Activity es una analogía de componentes de UI de Android, no de concurrencia. Aunque Fragment dentro de Activity guarda cierta similitud jerárquica, no captura la esencia de 'múltiples unidades ligeras en un mismo hilo'.",
            "StateFlow-LiveData es una comparativa de APIs reactivas de Jetpack, completamente ajena al concepto de concurrencia y la relación entre corrutinas y hilos del sistema operativo."
        ]
    },
    {
        "question": "¿Cuál es el propósito exacto del modificador 'suspend' en una función de Kotlin y qué ocurre en el hilo actual cuando esa función encuentra su primera operación asíncrona?",
        "options": [
            "El modificador suspend indica que la función puede ejecutarse en múltiples hilos simultáneamente mediante paralelismo automático, distribuyendo su carga de trabajo entre los núcleos disponibles del procesador.",
            "El modificador suspend marca la función como de alta prioridad para el scheduler del Android Runtime, garantizando que se ejecute antes que cualquier otra función normal dentro del mismo CoroutineScope.",
            "El modificador suspend indica que la función puede pausar su ejecución en un punto de suspensión, liberando el hilo actual inmediatamente para que el sistema lo use en otras tareas, sin bloqueos físicos, hasta que la operación asíncrona complete.",
            "El modificador suspend es equivalente al modificador @WorkerThread de las anotaciones de Android Threading: documenta que la función no debe llamarse desde el Hilo Principal, generando un error en tiempo de compilación si se incumple."
        ],
        "correctIndex": 2,
        "feedback": "El modificador 'suspend' tiene dos funciones: (1) Marca la función como 'suspendible', indicando que puede pausar en puntos de suspensión (llamadas de red, consultas de BD, delays). (2) Cuando ejecuta una operación asíncrona, el hilo se libera inmediatamente para otras tareas. Solo otra función suspend o una corrutina puede llamarla, garantizando que siempre corra en un contexto de corrutinas.",
        "distractorReasons": [
            "El modificador suspend no habilita paralelismo automático ni distribución entre núcleos; eso es responsabilidad del Dispatcher. 'suspend' solo indica que la función puede pausarse cooperativamente.",
            "El modificador suspend no otorga prioridad de ejecución; el scheduler de corrutinas no funciona con prioridades como el scheduler del SO. Las corrutinas son cooperativas, no preemptivas.",
            null,
            "El modificador suspend no es equivalente a @WorkerThread; @WorkerThread es solo una anotación de documentación que no genera errores de compilación. 'suspend' sí tiene semántica real: solo puede llamarse desde corrutinas o funciones suspend."
        ]
    },
    {
        "question": "¿Cuándo se debe usar Dispatchers.IO versus Dispatchers.Default en las corrutinas de Kotlin, y qué los diferencia técnicamente?",
        "options": [
            "Dispatchers.IO se usa para operaciones de interfaz de usuario que requieren alta precisión visual, y Dispatchers.Default se usa para tareas en segundo plano sin restricciones de tiempo real.",
            "Dispatchers.IO se usa para operaciones de red, archivos y base de datos (I/O-bound, muchos hilos en espera), optimizado para manejar muchas operaciones bloqueantes simultáneas. Dispatchers.Default se usa para tareas intensivas de CPU (algoritmos, cálculos complejos), optimizado para núcleos disponibles.",
            "Dispatchers.IO ejecuta las operaciones en el Hilo Principal con prioridad baja para no interferir con el renderizado, y Dispatchers.Default las ejecuta en un hilo de baja prioridad del sistema operativo Android.",
            "Dispatchers.IO y Dispatchers.Default son intercambiables en la práctica; la diferencia es solo de nomenclatura heredada de versiones antiguas de las corrutinas de Kotlin sin impacto en el rendimiento."
        ],
        "correctIndex": 1,
        "feedback": "El instructor define cada Dispatcher con precisión: Main (UI thread, solo para UI), IO (optimizado para operaciones I/O-bound: tiene un pool grande de hilos porque las operaciones de red/disco pasan mucho tiempo esperando), Default (optimizado para CPU-bound: tiene tantos hilos como núcleos del procesador, ya que siempre están activos haciendo cálculos). Elegir el Dispatcher correcto es crucial para el rendimiento.",
        "distractorReasons": [
            "Dispatchers.IO no es para operaciones de UI; eso es exclusivamente Dispatchers.Main. Usar IO para UI causaría excepciones de acceso no autorizado al sistema de vistas de Android.",
            null,
            "Ninguno de los dos Dispatchers ejecuta en el Hilo Principal; Dispatchers.Main es el único que opera en el UI Thread. Tanto IO como Default usan hilos de fondo del pool de Kotlin.",
            "IO y Default no son intercambiables: IO tiene un pool grande (hasta 64 hilos o núcleos, lo que sea mayor) para operaciones que esperan mucho, mientras Default tiene tantos hilos como núcleos para operaciones que usan CPU activamente. Usarlos incorrectamente degrada el rendimiento."
        ]
    },
    {
        "question": "¿Cuál es el propósito del CoroutineScope y por qué el viewModelScope es el scope recomendado para lanzar corrutinas en el ViewModel?",
        "options": [
            "El CoroutineScope define el Dispatcher por defecto de las corrutinas, y viewModelScope usa Dispatchers.IO como dispatcher por defecto para garantizar que todas las operaciones del ViewModel ocurran en segundo plano.",
            "El CoroutineScope actúa como el contenedor de dependencias para las corrutinas (similar a Hilt), y viewModelScope inyecta automáticamente el Repository en cada corrutina lanzada desde el ViewModel.",
            "El CoroutineScope delimita el ciclo de vida y el alcance de las corrutinas. viewModelScope está vinculado al ciclo de vida del ViewModel y cancela automáticamente TODAS sus corrutinas cuando el ViewModel se destruye, evitando fugas de memoria y operaciones huérfanas.",
            "El CoroutineScope es el hilo virtual donde se ejecutan las corrutinas, y viewModelScope utiliza el Hilo Principal de Android para garantizar que los resultados de las corrutinas puedan actualizar directamente la UI sin withContext()."
        ],
        "correctIndex": 2,
        "feedback": "El instructor es preciso: 'viewModelScope cancela automáticamente las tareas cuando el ViewModel se destruye'. El CoroutineScope garantiza que las corrutinas no queden huérfanas: si el usuario abandona la pantalla, el ViewModel se destruye y viewModelScope cancela todas las corrutinas en progreso. Sin scope, las corrutinas podrían continuar ejecutándose y actualizar una UI ya destruida (memory leak).",
        "distractorReasons": [
            "viewModelScope usa Dispatchers.Main como dispatcher por defecto, no Dispatchers.IO; el cambio a IO se hace explícitamente con withContext(Dispatchers.IO) dentro de la corrutina cuando se necesita.",
            "El CoroutineScope no es un contenedor de dependencias; Hilt/Koin son los frameworks de DI en Android. El scope solo gestiona el ciclo de vida de las corrutinas.",
            null,
            "viewModelScope no ejecuta en el Hilo Principal de forma exclusiva; lanza las corrutinas en Main pero con withContext() pueden cambiar a IO o Default. Si todas las operaciones fueran en Main, seguiríamos bloqueando la UI."
        ]
    },
    {
        "question": "¿Cuál es la diferencia fundamental entre Concurrencia y Paralelismo, y cuál de los dos es viable en un dispositivo con un único núcleo de procesador?",
        "options": [
            "La Concurrencia requiere hardware multi-núcleo para distribuir tareas físicamente en simultáneo, y el Paralelismo es la ilusión de simultaneidad mediante intercalación de tareas en un único núcleo.",
            "La Concurrencia es una propiedad exclusiva de las corrutinas de Kotlin, y el Paralelismo es una propiedad exclusiva de los hilos del sistema operativo; ambos requieren al menos dos núcleos de CPU.",
            "La Concurrencia es la capacidad de gestionar múltiples procesos mediante intercalación de tareas, siendo viable en un único núcleo. El Paralelismo es la ejecución física simultánea que exige hardware multi-núcleo para distribuir cargas en procesadores independientes.",
            "Concurrencia y Paralelismo son sinónimos técnicos en el contexto de Android; ambos términos describen la ejecución de código fuera del Hilo Principal mediante el mecanismo de Dispatchers de las corrutinas de Kotlin."
        ],
        "correctIndex": 2,
        "feedback": "El instructor distingue precisamente: Concurrencia = intercalación inteligente (el procesador alterna entre tareas tan rápido que parece simultaneidad, viable con un solo núcleo). Paralelismo = ejecución físicamente simultánea en el mismo instante (requiere múltiples núcleos reales). Las corrutinas permiten concurrencia eficiente; el hardware multi-núcleo (como la arquitectura big.LITTLE) permite paralelismo real.",
        "distractorReasons": [
            "La definición está invertida: es el Paralelismo el que requiere multi-núcleo para ser físicamente simultáneo, y la Concurrencia la que funciona mediante intercalación en un único núcleo.",
            "La Concurrencia y el Paralelismo no son propiedades exclusivas de corrutinas y threads respectivamente; son conceptos de diseño de sistemas que pueden implementarse con diferentes mecanismos.",
            null,
            "Concurrencia y Paralelismo no son sinónimos; son conceptos distintos y el instructor los diferencia explícitamente. Tratarlos como equivalentes confunde el diseño de sistemas concurrentes."
        ]
    },
    {
        "question": "En la arquitectura big.LITTLE de los procesadores móviles modernos, ¿cuál es la estrategia de optimización que implementan y cómo se relaciona con los conceptos de Concurrencia y Paralelismo?",
        "options": [
            "La arquitectura big.LITTLE asigna los núcleos grandes (big) exclusivamente al Dispatcher.Main de Android y los núcleos pequeños (LITTLE) al Dispatcher.IO, distribuyendo automáticamente las corrutinas según su tipo.",
            "La arquitectura big.LITTLE combina núcleos de alto rendimiento (big) para tareas intensivas de CPU (Dispatcher.Default) y núcleos eficientes energéticamente (LITTLE) para tareas de fondo, habilitando Paralelismo real con optimización energética y térmica.",
            "La arquitectura big.LITTLE replica el modelo del ViewModelStore: los núcleos big almacenan los ViewModels activos y los núcleos LITTLE retienen los NonConfigurationInstances durante los cambios de configuración.",
            "La arquitectura big.LITTLE es el nombre del patrón de diseño que usa Android para combinar Room (almacenamiento grande/big) con SharedPreferences (almacenamiento pequeño/LITTLE) en la estrategia offline-first."
        ],
        "correctIndex": 1,
        "feedback": "big.LITTLE es la arquitectura de procesadores ARM que combina núcleos de alto rendimiento (big cores, para Dispatcher.Default y tareas CPU-intensivas) con núcleos de eficiencia energética (LITTLE cores, para tareas ligeras de fondo). Esto habilita Paralelismo real (varias tareas simultáneas en diferentes núcleos) con optimización de batería y temperatura, crucial en dispositivos móviles.",
        "distractorReasons": [
            "Android no asigna automáticamente corrutinas a núcleos específicos según big/LITTLE; los Dispatchers gestionan pools de hilos que el SO asigna a núcleos según su scheduler, sin mapeo directo al hardware.",
            null,
            "Esta descripción mezcla conceptos de hardware de CPU con el mecanismo de persistencia de ViewModel del framework de Android; no tienen ninguna relación entre sí.",
            "big.LITTLE es una arquitectura de procesadores ARM (Advanced RISC Machine), no un patrón de diseño de software. Room y SharedPreferences son tecnologías de persistencia de datos completamente diferentes entre sí."
        ]
    },
    {
        "question": "¿Por qué se dice que 'nunca bloquees el hilo principal con operaciones de larga duración' es una regla de oro en el desarrollo móvil moderno?",
        "options": [
            "Porque el Hilo Principal tiene un límite de 100 instrucciones de Kotlin por segundo establecido por el Android Runtime, y superarlo activa el sistema de throttling de CPU del kernel Linux.",
            "Porque bloquear el Hilo Principal con operaciones largas consume el Frame Budget (16.67ms/8.33ms), produce jank visible para el usuario, y si el bloqueo supera los 5 segundos genera un ANR que congela completamente la aplicación y puede terminar en cierre forzado.",
            "Porque el compilador K2 de Kotlin detecta automáticamente las operaciones bloqueantes en el Hilo Principal y lanza una excepción NetworkOnMainThreadException para cualquier tipo de operación larga, no solo de red.",
            "Porque el sistema de recomposición de Jetpack Compose requiere que el Hilo Principal esté disponible cada 500 milisegundos para actualizar el árbol de composición y detectar cambios en los StateFlows observados."
        ],
        "correctIndex": 1,
        "feedback": "La regla tiene consecuencias en cascada: (1) Cualquier operación larga en el Hilo Principal consume el Frame Budget de 16.67ms, causando frames perdidos y jank. (2) Si la operación dura más, el usuario nota la UI congelada. (3) Si supera 5 segundos, el sistema genera ANR. (4) El usuario puede forzar el cierre, perdiendo datos y dando una reseña de 1 estrella. Las corrutinas con Dispatchers resuelven esto.",
        "distractorReasons": [
            "No existe ningún límite de 100 instrucciones por segundo en el Android Runtime; el Hilo Principal puede ejecutar cualquier número de instrucciones dentro del Frame Budget de tiempo (ms), no de cantidad.",
            null,
            "NetworkOnMainThreadException sí es lanzada por Android para llamadas de red síncronas en el Hilo Principal, pero no es el compilador K2 quien la detecta; es el sistema en tiempo de ejecución. Además, no abarca todas las operaciones largas (I/O de disco o CPU no lanzan esa excepción específica).",
            "Jetpack Compose no tiene un ciclo de actualización fijo de 500ms; se actualiza reactivamente cuando los StateFlows o States que observa cambian de valor, sin un intervalo fijo predeterminado."
        ]
    },
    {
        "question": "Cuando se llama a una función suspend desde una corrutina lanzada en viewModelScope con Dispatchers.Main, ¿cómo se cambia al contexto correcto para ejecutar una operación de base de datos Room sin bloquear la UI?",
        "options": [
            "Room detecta automáticamente que se llama desde el Hilo Principal y cambia internamente el contexto de ejecución al Dispatcher.IO sin ninguna intervención del desarrollador.",
            "El compilador de Kotlin K2 analiza el tipo de retorno de la función DAO y automáticamente envuelve la llamada en withContext(Dispatchers.IO) durante la compilación del bytecode.",
            "Se usa withContext(Dispatchers.IO) { } para cambiar el Dispatcher dentro de la misma corrutina: el Hilo Principal se libera, la operación de Room corre en el pool de IO, y al terminar el resultado regresa automáticamente al contexto original (Main).",
            "Se lanza una nueva corrutina independiente con GlobalScope.launch(Dispatchers.IO) para acceder a Room, y se usa un canal (Channel) de Kotlin para transferir el resultado de vuelta al viewModelScope en el Hilo Principal."
        ],
        "correctIndex": 2,
        "feedback": "withContext(Dispatchers.IO) es el mecanismo idiomático: dentro de la corrutina del viewModelScope (que corre en Main por defecto), se envuelve la llamada a Room con withContext(Dispatchers.IO) { dao.getAll() }. Esto suspende la corrutina en Main, ejecuta el bloque en IO, y cuando termina, resume la corrutina en Main automáticamente. Un solo hilo de Main, sin bloqueos.",
        "distractorReasons": [
            "Las funciones DAO de Room que usan 'suspend' sí requieren llamarse desde corrutinas, pero Room NO cambia automáticamente el Dispatcher; el desarrollador debe especificar withContext(Dispatchers.IO) explícitamente.",
            "El compilador K2 no inserta withContext automáticamente; es responsabilidad del desarrollador especificar el Dispatcher correcto. Room puede detectar y lanzar excepción si se usa en el Main thread sin corrutina, pero no resuelve el contexto.",
            null,
            "GlobalScope.launch crea corrutinas sin ciclo de vida vinculado a nada (memory leaks potenciales); se prefiere viewModelScope. Además, withContext es más simple y eficiente que crear una corrutina separada con Channel para pasar el resultado."
        ]
    },
    {
        "question": "¿Qué es internamente el mecanismo CPS (Continuation Passing Style) y cómo lo usa el compilador de Kotlin para implementar las corrutinas como máquinas de estados?",
        "options": [
            "CPS es el protocolo de comunicación entre el ViewModel y el DAO de Room que permite transmitir consultas SQL de forma asíncrona sin bloquear el pool de hilos del Dispatcher.IO.",
            "CPS es una técnica donde el compilador de Kotlin transforma las funciones suspend en máquinas de estados finitos: en cada punto de suspensión, el estado actual se guarda en un objeto Continuation, permitiendo reanudar la ejecución desde ese punto cuando la operación asíncrona completa.",
            "CPS es el sistema de cacheo predictivo del Android Runtime que almacena los resultados de las llamadas a funciones suspend en memoria para evitar repetir operaciones de red idénticas en el mismo CoroutineScope.",
            "CPS es el mecanismo por el cual Jetpack Compose pasa el estado actual del árbol de composición entre recomposiciones sucesivas, garantizando que solo los nodos afectados sean redibujados en el Hilo Principal."
        ],
        "correctIndex": 1,
        "feedback": "El instructor menciona CPS como el mecanismo interno. El compilador de Kotlin transforma las funciones suspend: en cada punto de suspensión (cada llamada a otra función suspend), genera una 'continuación' que captura el estado actual (variables locales, posición en el código). Cuando la operación asíncrona completa, se reanuda desde esa continuación. Esto hace que las corrutinas parezcan código secuencial pero sean máquinas de estados internamente.",
        "distractorReasons": [
            "CPS no es un protocolo de comunicación entre ViewModel y Room; es un patrón de programación funcional que el compilador de Kotlin usa internamente para transformar funciones suspend en código de máquina de estados.",
            null,
            "No existe un sistema de cacheo automático de resultados suspend en ART llamado CPS; la caché de llamadas de red se implementa manualmente con interceptores de OkHttp o con la estrategia offline-first usando Room.",
            "El mecanismo de recomposición selectiva de Compose no se llama CPS; Compose usa un árbol de composición con invalidaciones selectivas para saber qué Composables redibujar. CPS es un concepto de programación de corrutinas."
        ]
    },
    {
        "question": "Si una app de Android intenta realizar una llamada HTTP síncrona (sin corrutinas) directamente en el Hilo Principal, ¿qué respuesta dará el sistema Android en tiempo de ejecución?",
        "options": [
            "El sistema ejecutará la llamada en un hilo de baja prioridad automáticamente, limitando su velocidad para evitar la saturación del Hilo Principal durante el renderizado de la interfaz.",
            "El sistema lanzará una NetworkOnMainThreadException en tiempo de ejecución, deteniendo inmediatamente la ejecución en el Hilo Principal e impidiendo que la operación de red se complete.",
            "El sistema permitirá la operación de red pero mostrará una advertencia en Logcat recomendando migrar a corrutinas, sin interrumpir la ejecución para garantizar compatibilidad con código legado.",
            "El sistema redirigirá automáticamente la llamada HTTP al Dispatcher.IO mediante el mecanismo de intercepción de OkHttp, completando la operación de forma transparente sin bloquear la UI."
        ],
        "correctIndex": 1,
        "feedback": "Android tiene una protección explícita: si se intenta hacer una operación de red síncrona en el UI Thread, el sistema lanza NetworkOnMainThreadException inmediatamente. Esto es una política de seguridad de Android para prevenir ANRs causados por red síncrona. La solución son las corrutinas con Dispatchers.IO, que mueven la operación a un hilo secundario respetando el Frame Budget.",
        "distractorReasons": [
            "Android no tiene un mecanismo de 'baja prioridad automática' para operaciones bloqueantes en el UI Thread; la protección es mediante excepción, no mediante throttling o reprogramación automática.",
            null,
            "Android no muestra solo una advertencia; lanza una excepción real que termina la ejecución. No existe modo de compatibilidad para código legado con red síncrona en el UI Thread.",
            "OkHttp no redirige automáticamente las llamadas al Dispatcher.IO; Retrofit con corrutinas sí ejecuta en IO cuando el desarrollador marca la función de la interfaz como suspend, pero eso no es automático para llamadas síncronas."
        ]
    },
    {
        "question": "Cuando se usa 'launch' en viewModelScope para lanzar una corrutina, ¿qué ocurre con esa corrutina si el usuario navega hacia atrás y el ViewModel es destruido mientras la corrutina está en progreso?",
        "options": [
            "La corrutina continúa ejecutándose en segundo plano hasta completar su operación actual, ya que el Dispatcher.IO tiene su propio ciclo de vida independiente del ViewModel.",
            "La corrutina es adoptada automáticamente por el NavController que actúa como nuevo scope padre, garantizando que las operaciones en progreso lleguen a completarse sin memory leaks.",
            "viewModelScope cancela automáticamente todas sus corrutinas hijas cuando el ViewModel se destruye. La corrutina en progreso recibe una CancellationException y se detiene de forma cooperativa, liberando todos sus recursos.",
            "La corrutina lanza una IllegalStateException indicando que el ViewModel ya no está disponible, y Android la reinicia automáticamente con un nuevo ViewModel cuando el usuario vuelva a la pantalla."
        ],
        "correctIndex": 2,
        "feedback": "Esta es una de las ventajas principales de viewModelScope: implementa el principio de 'concurrencia estructurada'. Cuando el ViewModel se destruye (porque la pantalla se cierra), el scope cancela automáticamente todas sus corrutinas hijas. La corrutina recibe una CancellationException (que no es un error, es una señal de cancelación), libera recursos y termina limpiamente, sin memory leaks.",
        "distractorReasons": [
            "El Dispatcher.IO no tiene ciclo de vida propio vinculado al ViewModel; es solo un pool de hilos. Si se usara GlobalScope en lugar de viewModelScope, la corrutina sí continuaría, pero eso sería un memory leak.",
            "El NavController gestiona la pila de navegación; no adopta corrutinas ni actúa como scope padre de operaciones asíncronas del ViewModel. Cada ViewModel tiene su propio scope independiente.",
            null,
            "No existe una IllegalStateException automática ni un reinicio de corrutinas por parte de Android; la cancelación del scope es el mecanismo correcto y cooperativo para terminar corrutinas ante la destrucción del ViewModel."
        ]
    },
    {
        "question": "¿En qué escenario específico se debe usar Dispatchers.Default en lugar de Dispatchers.IO, y por qué el uso incorrecto entre ambos puede degradar el rendimiento de la aplicación?",
        "options": [
            "Dispatchers.Default se usa para actualizar directamente la UI de Compose sin pasar por el Hilo Principal, siendo más eficiente que Dispatchers.Main para actualizaciones frecuentes de StateFlow.",
            "Dispatchers.Default se usa para tareas intensivas de CPU (como ordenar listas grandes, procesar imágenes, calcular rutas) que mantienen la CPU activa. Usar IO para estas tareas desperdiciaría hilos bloqueados esperando I/O que nunca llega, y usar Default para operaciones I/O desaprovecharía su pool especializado.",
            "Dispatchers.Default se usa exclusivamente para pruebas unitarias de corrutinas, ya que corre de forma determinista en un único hilo sin paralelismo real, facilitando la reproducción de errores de concurrencia.",
            "Dispatchers.Default y Dispatchers.IO son intercambiables para operaciones de red con Retrofit, siendo Default más eficiente cuando la respuesta JSON supera los 100KB de tamaño de payload."
        ],
        "correctIndex": 1,
        "feedback": "El instructor define cada Dispatcher por su naturaleza de trabajo: IO tiene un pool grande (hasta 64 hilos) porque las operaciones I/O pasan mucho tiempo esperando (no usan CPU activamente). Default tiene tantos hilos como núcleos del procesador porque las tareas CPU-intensivas siempre están calculando. Mezclarlos degrada: usar IO para CPU limita los núcleos disponibles; usar Default para I/O agota el pool con hilos bloqueados esperando.",
        "distractorReasons": [
            "Dispatchers.Default nunca debe usarse para actualizar la UI de Compose; eso es exclusivo de Dispatchers.Main. Actualizar UI desde un hilo no-Main lanzaría una excepción en Android.",
            null,
            "No existe un Dispatcher especial para pruebas unitarias llamado Default; para testing de corrutinas se usa TestCoroutineDispatcher o UnconfinedTestDispatcher de la librería kotlinx-coroutines-test.",
            "Dispatchers.Default y Dispatchers.IO no son intercambiables para operaciones de red; el tamaño del payload JSON no determina qué Dispatcher usar. La red siempre es I/O-bound y debe usar Dispatchers.IO."
        ]
    },
    {
        "question": "Considerando que tanto ViewModel como SavedStateHandle son mecanismos de persistencia de estado, ¿cuál es el escenario técnico exacto donde SavedStateHandle es imprescindible y el ViewModel solo no es suficiente?",
        "options": [
            "SavedStateHandle es imprescindible cuando la aplicación necesita compartir estado entre dos ViewModels de pantallas diferentes, ya que el ViewModel solo puede compartir datos dentro de la misma pantalla.",
            "SavedStateHandle es imprescindible en el Process Death: cuando Android necesita RAM y mata el proceso completo de la app, el ViewModel se destruye con él (ya que vive en RAM), pero SavedStateHandle serializa el estado en el disco del sistema y lo restaura cuando el usuario regresa.",
            "SavedStateHandle es imprescindible únicamente en aplicaciones que usan bases de datos cifradas con SQLCipher, ya que el ViewModel no puede retener referencias a recursos criptográficos durante la rotación de pantalla.",
            "SavedStateHandle es imprescindible cuando la aplicación se ejecuta en dispositivos Android Go (edición de bajo costo), ya que estos dispositivos tienen un límite de 128MB de RAM que el ViewModel excede regularmente."
        ],
        "correctIndex": 1,
        "feedback": "El instructor es preciso: 'SavedStateHandle sobrevive a la Muerte del Proceso iniciada por el sistema por falta de RAM.' Cuando Android mata el proceso (no solo recrea la Activity): el ViewModel desaparece con él porque vive en RAM. SavedStateHandle usa el mecanismo onSaveInstanceState del sistema para serializar en disco los valores registrados, restaurándolos cuando el usuario vuelve a la app.",
        "distractorReasons": [
            "Para compartir estado entre ViewModels de diferentes pantallas se usa un ViewModel compartido a nivel del NavGraph o del Activity; SavedStateHandle no es el mecanismo para compartir estado entre pantallas.",
            null,
            "SQLCipher y la encriptación de bases de datos no tienen relación con el mecanismo de SavedStateHandle; este es un mecanismo de persistencia de estado UI ligero, no un gestor de recursos criptográficos.",
            "SavedStateHandle es necesario en TODOS los dispositivos Android, independientemente de su cantidad de RAM; Process Death puede ocurrir en cualquier dispositivo cuando el sistema necesita liberar memoria."
        ]
    },
    {
        "question": "En la comparativa de modelos de concurrencia entre Android e iOS que presenta el instructor, ¿hacia qué convergencia señala el material como tendencia del ecosistema móvil moderno?",
        "options": [
            "Android e iOS convergen hacia el abandono completo del modelo multi-hilo en favor de procesamiento asíncrono exclusivamente basado en WebAssembly y workers del navegador web embebido.",
            "Android e iOS convergen hacia modelos de concurrencia estructurada para hardware móvil: Android con corrutinas de Kotlin y iOS con Swift Concurrency (async/await y Actors), ambos diseñados para concurrencia cooperativa sin bloquear el hilo principal.",
            "Android e iOS convergen hacia el uso exclusivo de Kotlin Multiplatform como único lenguaje de programación para ambas plataformas, compartiendo el 100% del código de concurrencia sin diferencias de API.",
            "Android e iOS convergen hacia el modelo de concurrencia basado en callbacks de JavaScript mediante el motor V8 de Google, unificando el desarrollo móvil con el ecosistema de React Native."
        ],
        "correctIndex": 1,
        "feedback": "El instructor concluye que 'Android e iOS convergen hacia modelos de concurrencia estructurada para hardware móvil'. Android usa corrutinas de Kotlin (con viewModelScope, Dispatchers, suspend), iOS usa Swift Concurrency (async/await, Actors). Ambos son sistemas de concurrencia cooperativa que evitan bloquear el hilo de UI principal y gestionan automáticamente el ciclo de vida de las tareas asíncronas.",
        "distractorReasons": [
            "WebAssembly es una tecnología de ejecución en navegadores web; no es el modelo de concurrencia hacia el que convergen los sistemas operativos móviles nativos Android e iOS.",
            null,
            "Kotlin Multiplatform permite compartir código de negocio entre plataformas, pero cada plataforma mantiene su propio modelo de concurrencia nativo (corrutinas en Android, Swift Concurrency en iOS); no es el 100% del código compartido.",
            "V8 y React Native son tecnologías de desarrollo web/híbrido; el material del instructor se enfoca en desarrollo nativo. La convergencia es en el paradigma de concurrencia estructurada, no en tecnologías web."
        ]
    },
    {
        "question": "¿Por qué el instructor afirma que las corrutinas de Kotlin ofrecen 'asincronía sin bloquear el UI Thread mediante CPS y máquinas de estados'?",
        "options": [
            "Porque las corrutinas de Kotlin se compilan a código nativo mediante LLVM que ejecuta en un co-procesador dedicado del SoC móvil, separado físicamente del núcleo que ejecuta el Hilo Principal.",
            "Porque el compilador de Kotlin transforma el código aparentemente secuencial de las funciones suspend en máquinas de estados que el runtime ejecuta cooperativamente: cuando el Hilo Principal encuentra un punto de suspensión, guarda el estado (Continuation) y libera el hilo, sin bloqueos físicos.",
            "Porque Jetpack Compose implementa un scheduler de corrutinas integrado en el árbol de composición que redistribuye automáticamente las cargas de trabajo entre el Hilo Principal y los hilos secundarios sin intervención del desarrollador.",
            "Porque el Android Runtime ART incluye un intérprete de bytecode especializado para funciones suspend que las ejecuta en microsegundos sin necesitar hilos secundarios, siendo más eficiente que cualquier implementación de threads tradicionales."
        ],
        "correctIndex": 1,
        "feedback": "El instructor menciona explícitamente CPS y máquinas de estados en las conclusiones. El proceso es: (1) El compilador transforma la función suspend en una máquina de estados (cada punto de suspensión es un estado). (2) Cuando se llega a un punto de suspensión, el estado actual se guarda en una Continuation. (3) El hilo se libera. (4) Cuando la operación asíncrona completa, la máquina de estados reanuda desde donde se pausó. Sin bloqueos reales.",
        "distractorReasons": [
            "Las corrutinas de Kotlin no se compilan a código LLVM ni usan co-procesadores especiales; el compilador de Kotlin genera bytecode JVM (o código nativo con K/N), que corre en la JVM/ART del dispositivo estándar.",
            null,
            "Compose no tiene un scheduler de corrutinas integrado; viewModelScope, lifecycleScope y rememberCoroutineScope son los scopes disponibles en el contexto Compose, pero son mecanismos de Kotlin/Lifecycle, no de Compose.",
            "ART no tiene un intérprete especializado para funciones suspend; CPS es una transformación del compilador de Kotlin que genera código de máquina de estados normal en bytecode JVM, sin ningún soporte especial del runtime."
        ]
    },
    {
        "question": "En un escenario donde se necesita cargar datos de una API REST y luego guardarlos en Room, ¿cuál es la secuencia correcta de Dispatchers a usar dentro de una corrutina de viewModelScope?",
        "options": [
            "Todo el flujo debe ejecutarse en Dispatchers.Main para garantizar que tanto la llamada de red como la escritura en Room tengan acceso directo al contexto de UI y puedan actualizar el StateFlow sin withContext adicionales.",
            "La llamada de red debe ejecutarse en Dispatchers.Default (CPU-intensiva) y la escritura en Room en Dispatchers.IO (disco), cambiando de Dispatcher con withContext() en cada paso del flujo de datos.",
            "Ambas operaciones (red y Room) se ejecutan en Dispatchers.IO mediante withContext(Dispatchers.IO) ya que tanto las llamadas de red como el acceso a base de datos son operaciones I/O-bound que el pool de IO gestiona de forma óptima.",
            "La llamada de red debe lanzarse con un GlobalScope.launch separado para evitar que la operación de Room cancele la solicitud HTTP si el ViewModel se destruye antes de que el servidor responda."
        ],
        "correctIndex": 2,
        "feedback": "Tanto las llamadas de red (HTTP via Retrofit) como las operaciones de base de datos (Room) son operaciones I/O-bound: pasan tiempo esperando respuestas externas sin usar CPU activamente. Por eso ambas van en Dispatchers.IO. El flujo idiomático es: viewModelScope.launch { withContext(Dispatchers.IO) { val data = apiService.getData(); dao.insert(data) } }. Solo se regresa a Main para actualizar el StateFlow.",
        "distractorReasons": [
            "Ejecutar red y Room en Dispatchers.Main bloquearía el Hilo Principal, causando jank y potencialmente ANR; es exactamente lo que se debe evitar con el modelo de corrutinas.",
            "Las llamadas de red no son CPU-intensivas; son I/O-bound. Usar Dispatchers.Default para red desperdiciaría el pool de CPU con hilos esperando respuestas de servidor sin hacer cálculos.",
            null,
            "GlobalScope crea corrutinas sin ciclo de vida vinculado, generando memory leaks potenciales. viewModelScope es preferido precisamente porque cancela las operaciones cuando el ViewModel muere, incluyendo operaciones de red a medias."
        ]
    },
    {
        "question": "¿Cuál de los siguientes ejemplos ilustra correctamente el uso del modificador 'suspend' con el Dispatcher correcto para una consulta a Room Database?",
        "options": [
            "fun getAllTasks(): List<Task> { return dao.getAll() } ejecutada directamente en el Hilo Principal desde un Composable.",
            "suspend fun getAllTasks(): List<Task> = withContext(Dispatchers.Main) { dao.getAll() } para garantizar que el resultado esté disponible en el hilo de UI.",
            "suspend fun getAllTasks(): List<Task> = withContext(Dispatchers.IO) { dao.getAll() } ejecutada desde una corrutina en viewModelScope, liberando el Hilo Principal durante la consulta.",
            "fun getAllTasks(): Flow<List<Task>> = GlobalScope.async(Dispatchers.IO) { dao.getAllFlow() }.await() para convertir el Flow en un resultado inmediato usable desde cualquier contexto."
        ],
        "correctIndex": 2,
        "feedback": "El patrón correcto es: función suspend + withContext(Dispatchers.IO) + dao method. Esto garantiza: (1) Solo puede llamarse desde corrutinas (suspend). (2) La operación de BD corre en el pool I/O sin bloquear el Main. (3) El resultado regresa automáticamente al contexto del llamante (Main) cuando termina. Es el patrón exacto que muestra el instructor para funciones DAO one-shot.",
        "distractorReasons": [
            "Una función sin suspend que llama directamente a Room en el Hilo Principal lanzaría una IllegalStateException (si está en el thread principal sin corrutina) o bloquearía el UI Thread causando jank/ANR.",
            "withContext(Dispatchers.Main) para acceder a Room ejecutaría la consulta de BD en el Hilo Principal, bloqueándolo durante la consulta y potencialmente causando ANR. Room está diseñado para correr en IO.",
            null,
            "GlobalScope.async crea corrutinas sin ciclo de vida vinculado (memory leaks); además .await() en el hilo que llama bloquearía ese hilo si no está en una corrutina. Para flujos observables de Room se usa Flow<T> directamente sin async/await."
        ]
    },
    {
        "question": "Considerando el concepto del Frame Budget y la regla de oro del Hilo Principal, ¿qué impacto tiene un Garbage Collector (GC) pause del ART en la experiencia del usuario?",
        "options": [
            "Un GC pause del ART no tiene ningún impacto en el Frame Budget ya que el Garbage Collector opera exclusivamente en un hilo secundario dedicado que nunca interfiere con el renderizado de la interfaz.",
            "Un GC pause puede consumir milisegundos del Frame Budget disponible (16.67ms a 60Hz), reduciendo el tiempo que el Hilo Principal tiene para procesar eventos y renderizar el frame. Si la pausa es larga, el frame se pierde y el usuario percibe jank.",
            "Un GC pause del ART siempre dura exactamente 16ms, lo que provoca sistemáticamente la pérdida de un frame completo en dispositivos de 60Hz pero no afecta a los de 120Hz que tienen mayor margen de tiempo.",
            "Un GC pause activa automáticamente el modo de Parallelism real en la arquitectura big.LITTLE, distribuyendo la carga del Garbage Collector entre todos los núcleos disponibles sin impactar el Frame Budget del Hilo Principal."
        ],
        "correctIndex": 1,
        "feedback": "El Garbage Collector de ART puede causar 'stop-the-world pauses' (aunque ART los minimiza con GC concurrente). Estas pausas consumen parte del Frame Budget: si el GC tarda 5ms y el renderizado necesita otros 15ms, en 60Hz (16.67ms presupuesto) se pierde el frame y aparece jank. Por eso se recomienda evitar crear objetos innecesarios en bucles de animación o en el Hilo Principal.",
        "distractorReasons": [
            "El Garbage Collector de ART puede, en algunas situaciones, pausar brevemente el Hilo Principal; aunque ART implementa GC concurrente mayoritariamente, las pausas de sincronización no son siempre cero en el Hilo Principal.",
            null,
            "Las pausas del GC no tienen una duración fija de 16ms; varían según la cantidad de objetos a recoger y el tipo de colección. ART implementa diferentes tipos de GC (Concurrent Mark-Sweep, Concurrent Copying) con duraciones variables.",
            "El GC no activa un modo especial de paralelismo en big.LITTLE; ART gestiona el GC en sus propios hilos. El GC concurrente de ART reduce las pausas pero no distribuye la carga entre núcleos de forma transparente al Frame Budget."
        ]
    }
];

module.exports = questionsRDA3Tema10;
