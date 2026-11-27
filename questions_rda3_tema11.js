const questionsRDA3Tema11 = [
    {
        "question": "¿Cuál es la premisa fundamental de la estrategia 'Offline-First' en el diseño de aplicaciones móviles modernas y qué problema histórico resuelve?",
        "options": [
            "Offline-First significa que la aplicación no requiere permisos de internet en el AndroidManifest.xml, operando exclusivamente con datos estáticos embebidos en el APK sin posibilidad de actualizaciones remotas.",
            "Offline-First es la estrategia donde la aplicación usa la persistencia local (Room) como fuente principal de datos, funciona completamente sin internet y usa la red como canal asíncrono de actualización, resolviendo el problema histórico de las apps 1.0 que quedaban completamente inutilizables sin conexión.",
            "Offline-First es el modo de depuración de Android Studio que permite ejecutar aplicaciones en emuladores sin conexión a los servicios de Google Play, útil para pruebas unitarias de la Data Layer.",
            "Offline-First es el nombre del patrón de Clean Architecture que prioriza el Domain Layer sobre la Data Layer, garantizando que la lógica de negocio nunca dependa de la disponibilidad de la red externa."
        ],
        "correctIndex": 1,
        "feedback": "El instructor es directo: 'El diseño móvil profesional se rige bajo la premisa del diseño centrado en los datos y la resiliencia sin conexión (offline-first).' Las apps 1.0 dependían totalmente del servidor y quedaban inutilizables sin red. El estándar moderno: Room persiste los datos localmente, la app funciona siempre, y Retrofit sincroniza de forma asíncrona cuando hay conexión.",
        "distractorReasons": [
            "Offline-First no tiene relación con los permisos del Manifest; una app offline-first puede y debe declarar permiso de internet para sincronizar. Es una estrategia arquitectónica, no de permisos.",
            null,
            "El modo offline de Android Studio es una configuración de la herramienta de desarrollo, completamente independiente de la estrategia arquitectónica Offline-First para apps en producción.",
            "Offline-First es una estrategia de persistencia y conectividad, no una nomenclatura de Clean Architecture. No describe la priorización de capas sino la estrategia de acceso a datos ante la inestabilidad de red."
        ]
    },
    {
        "question": "Al comparar SQLite nativo con Room ORM, ¿cuál es la diferencia más crítica en términos de detección de errores que hace a Room significativamente más seguro en producción?",
        "options": [
            "Room detecta automáticamente las transacciones incompletas en tiempo de ejecución y las revierte sin necesidad de bloques try-catch, mientras SQLite nativo requiere manejo manual de rollbacks.",
            "Room valida las consultas SQL en TIEMPO DE COMPILACIÓN, haciendo que errores tipográficos o esquemas incorrectos impidan la construcción del ejecutable. SQLite nativo valida en tiempo de EJECUCIÓN, pudiendo causar crashes en producción ante el usuario final.",
            "Room encripta automáticamente todas las consultas SQL usando el sistema de seguridad del Android Keystore, mientras SQLite nativo almacena las consultas en texto plano exponiéndolas a ataques de inyección SQL.",
            "Room usa el compilador K2 para generar bytecode optimizado de las consultas SQL durante la construcción, siendo hasta 10 veces más rápido que SQLite nativo para operaciones CRUD complejas en dispositivos de gama baja."
        ],
        "correctIndex": 1,
        "feedback": "El instructor cita textualmente: 'Las consultas SQL erróneas impiden la construcción del ejecutable.' Esta es la ventaja más crítica de Room: si escribes @Query('SELECT * FROM tablaInexistente'), Room falla en tiempo de compilación, antes de que el APK se genere. Con SQLite nativo, ese error solo aparece cuando el usuario ejecuta esa operación específica, causando un crash en producción.",
        "distractorReasons": [
            "El manejo de rollbacks en SQLite se implementa con transacciones y try-catch; Room usa @Transaction para garantizar ACID, pero no hace rollbacks automáticos sin que el desarrollador los programe explícitamente.",
            null,
            "Room no encripta las consultas SQL de forma predeterminada; para encriptación se usa SQLCipher o EncryptedSharedPreferences. La protección de Room es de tipo-safety y validación de esquemas, no criptográfica.",
            "Room genera código (DAOs) en tiempo de compilación para evitar reflexión, pero no es 'hasta 10 veces más rápido'; su ventaja principal es de seguridad de tipos y detección temprana de errores, no necesariamente de rendimiento bruto de SQL."
        ]
    },
    {
        "question": "La analogía que usa el instructor para explicar la diferencia entre SQLite nativo y Room es 'trabajar con SQLite directo es equivalente a gestionar un archivo físico de documentos en papel'. ¿Qué aspecto técnico específico ilustra esta comparación?",
        "options": [
            "Ilustra que SQLite es más lento que Room ya que buscar documentos en papel es más lento que buscar en un archivo digital, siendo Room equivalente a un sistema de archivos electrónico optimizado.",
            "Ilustra que SQLite nativo requiere manipulación manual de registros (cadenas SQL escritas a mano, cursores manuales), con alto riesgo de errores tipográficos y sin validación automática, igual que gestionar documentos físicos donde un error de escritura puede archivar un documento en el lugar equivocado.",
            "Ilustra que SQLite solo puede almacenar datos de tipo texto (como documentos de papel), mientras Room permite almacenar tipos de datos complejos como listas, mapas y objetos anidados mediante TypeConverters.",
            "Ilustra que SQLite es una tecnología obsoleta que debe reemplazarse completamente por Room, igual que los archivos físicos de papel han sido reemplazados por sistemas digitales en las empresas modernas."
        ],
        "correctIndex": 1,
        "feedback": "La analogía captura la fragilidad del SQLite nativo: buscar un documento en un archivo físico requiere saber exactamente dónde está, escribir correctamente la etiqueta, y no cometer errores de archivo. Un error y el documento se pierde. Con SQL nativo es igual: una cadena mal escrita ('SELCT' en vez de 'SELECT', nombre de columna incorrecto) causa un crash en producción. Room elimina este riesgo con validación en compilación.",
        "distractorReasons": [
            "La analogía no trata sobre velocidad sino sobre fragilidad y riesgo de errores manuales; SQLite no es necesariamente más lento que Room para operaciones simples.",
            null,
            "SQLite puede almacenar múltiples tipos de datos (INTEGER, TEXT, REAL, BLOB); Room también usa TypeConverters para tipos complejos. La analogía no trata sobre los tipos de datos sino sobre el proceso manual y propenso a errores de gestión directa.",
            "SQLite no es una tecnología obsoleta; Room está construido SOBRE SQLite y lo usa internamente. Room es una capa de abstracción que simplifica y hace seguro el uso de SQLite, no su reemplazo."
        ]
    },
    {
        "question": "¿Cuáles son los tres componentes fundamentales de Room Database y cuál es la responsabilidad específica de cada uno?",
        "options": [
            "@ViewModel gestiona el ciclo de vida de los datos, @Repository abstrae el acceso a datos, @UseCase encapsula la lógica de negocio pura para mantener el Domain Layer independiente de Android.",
            "@Entity define la estructura lógica de las tablas mapeando clases de datos a registros físicos, @Dao define métodos para consultas seguras y observables, @Database actúa como punto central de conexión que coordina los DAOs y la base de datos subyacente.",
            "@Schema define el esquema completo de la base de datos en XML, @Query ejecuta las consultas SQL directamente en el Hilo Principal, @Migration gestiona las actualizaciones del esquema entre versiones de la app.",
            "@PrimaryKey identifica únicamente cada fila de la tabla, @ForeignKey establece relaciones entre tablas, @Index acelera las consultas mediante estructuras de árbol B+ gestionadas automáticamente por SQLite."
        ],
        "correctIndex": 1,
        "feedback": "El instructor define los tres componentes con precisión: @Entity = clase Kotlin anotada que mapea a una tabla de SQLite. @Dao = interfaz con métodos anotados (@Query, @Insert, @Delete) que Room implementa automáticamente. @Database = clase abstracta que Room implementa como la base de datos principal, coordinando el acceso a través de los DAOs y gestionando la conexión subyacente con SQLite.",
        "distractorReasons": [
            "@ViewModel, @Repository y @UseCase son componentes de la arquitectura MVVM y Clean Architecture de Android, no componentes específicos de Room Database. Room tiene sus propias anotaciones para los tres pilares.",
            null,
            "@Schema, @Query directamente en Main, y @Migration no forman la trinidad fundamental de Room; @Query es una anotación de los DAOs, no un componente independiente, y @Migration existe pero no es uno de los tres pilares básicos.",
            "@PrimaryKey, @ForeignKey e @Index son anotaciones complementarias de las Entities de Room, no los tres componentes fundamentales. Los tres pilares son @Entity, @Dao y @Database."
        ]
    },
    {
        "question": "¿Por qué es una buena práctica de ingeniería usar @ColumnInfo(name = 'num_mat') para mapear el campo 'matricula' en una Entity de Room, en lugar de usar el nombre del campo Kotlin directamente?",
        "options": [
            "Porque @ColumnInfo(name=) aplica encriptación automática al valor de esa columna usando el Android Keystore, garantizando que los datos sensibles como números de matrícula no sean accesibles sin autenticación biométrica.",
            "Porque @ColumnInfo(name=) desacopla el nombre de la variable en el código Kotlin del nombre físico de la columna en la tabla de SQLite. Si el desarrollador renombra la variable en el código (refactoring), el nombre de la columna en la base de datos no cambia, previniendo roturas en producción con usuarios que ya tienen la DB instalada.",
            "Porque @ColumnInfo(name=) es obligatorio para todas las columnas de tipo String en Room; sin él, el compilador no puede generar el código de acceso correcto al DAO y lanza un error de compilación.",
            "Porque @ColumnInfo(name=) activa la compresión automática de datos en disco para ese campo, reduciendo el tamaño de la base de datos SQLite en un 40% promedio en dispositivos Android Go de almacenamiento limitado."
        ],
        "correctIndex": 1,
        "feedback": "El instructor explica: '@ColumnInfo permite desacoplar el nombre de los campos de la clase de los nombres físicos de las columnas... esto previene roturas en producción.' Si tienes val matricula: String y la columna se llama 'num_mat', puedes renombrar la variable a val numeroMatricula en Kotlin sin migración de DB. Sin @ColumnInfo, el nombre de la columna sería 'numeroMatricula' y los usuarios existentes perderían sus datos.",
        "distractorReasons": [
            "@ColumnInfo no tiene ninguna función criptográfica; es una anotación de mapeo de nombres. Para encriptación de BD se usa SQLCipher o la librería EncryptedRoom de Jetpack.",
            null,
            "@ColumnInfo no es obligatorio para columnas de tipo String; Room puede inferir el nombre de la columna a partir del nombre del campo en la clase. @ColumnInfo es opcional pero recomendado como buena práctica.",
            "@ColumnInfo no activa compresión de datos; SQLite gestiona su propio formato de almacenamiento. Room no tiene un mecanismo de compresión automática por columna."
        ]
    },
    {
        "question": "En un DAO de Room, ¿cuándo se usa el modificador 'suspend' y cuándo se retorna un 'Flow<T>', y cuál es la REGLA CRÍTICA que el instructor establece sobre combinarlos?",
        "options": [
            "Se usa suspend para consultas de lectura y Flow<T> para operaciones de escritura; la regla es que las funciones de escritura siempre deben retornar Flow para permitir observar el resultado de la inserción en tiempo real.",
            "suspend se usa para operaciones puntuales one-shot (insertar, eliminar, actualizar - que se ejecutan una vez y retornan un resultado); Flow<T> para consultas observables que emiten actualizaciones automáticas cuando la BD cambia. REGLA CRÍTICA: Las funciones DAO que retornan Flow NO deben anotarse con suspend.",
            "Tanto suspend como Flow<T> son intercambiables en los DAOs de Room; la decisión es de preferencia del desarrollador según si prefiere el estilo de programación reactiva o el imperativo para cada operación de la base de datos.",
            "suspend se usa para operaciones en el Dispatcher.Main y Flow<T> para operaciones en el Dispatcher.IO; Room selecciona automáticamente el Dispatcher correcto según el tipo de retorno de cada función del DAO."
        ],
        "correctIndex": 1,
        "feedback": "El instructor es explícito: 'suspend para operaciones puntuales (one-shot) como insertar o eliminar. Flow para consultas observables que emiten actualizaciones a la UI cuando la DB cambia.' Y la regla crítica: 'Las funciones del DAO que retornan Flow NO deben anotarse con suspend.' Esto es porque Flow ya es asíncrono por naturaleza y la combinación suspend + Flow genera un error de compilación o comportamiento inesperado.",
        "distractorReasons": [
            "Las funciones de lectura de Room usan tanto suspend (para one-shots) como Flow (para observables). Las operaciones de escritura (@Insert, @Update, @Delete) usan suspend, no Flow. La distinción no es lectura vs escritura.",
            null,
            "No son intercambiables; tienen semánticas completamente diferentes. suspend retorna un valor único cuando completa. Flow retorna un flujo continuo de valores a medida que la BD cambia. Usarlos indistintamente produciría comportamiento incorrecto.",
            "El Dispatcher no determina si usar suspend o Flow; ambos tipos de funciones DAO se ejecutan fuera del Hilo Principal. La distinción es sobre si la operación es puntual o continua, no sobre el hilo de ejecución."
        ]
    },
    {
        "question": "¿Cuál es el propósito de la anotación @Transaction en un DAO de Room y en qué escenario es imprescindible usarla?",
        "options": [
            "@Transaction es el nombre alternativo de @Database en Room; ambas anotaciones crean el punto de entrada principal a la base de datos y son intercambiables según la versión de Jetpack utilizada.",
            "@Transaction garantiza que un conjunto de operaciones de base de datos se ejecute atómicamente (principio ACID), siendo imprescindible para operaciones masivas donde múltiples inserciones/actualizaciones deben completarse todas o ninguna para mantener la integridad de los datos.",
            "@Transaction activa el modo de depuración de Room que registra cada consulta SQL ejecutada en Logcat con su tiempo de ejecución, siendo útil durante el desarrollo pero que debe desactivarse en builds de producción.",
            "@Transaction es obligatoria en todas las funciones DAO que retornan Flow<T>, ya que Room requiere una transacción activa para emitir actualizaciones reactivas al árbol de composición de Jetpack Compose."
        ],
        "correctIndex": 1,
        "feedback": "El instructor define @Transaction para 'garantizar ACID (Atomicity, Consistency, Isolation, Durability) para operaciones masivas'. Si necesitas insertar una tarea y luego actualizar un contador de forma que ambas operaciones sean indivisibles (si falla la segunda, se revierte la primera), @Transaction garantiza esto. Sin @Transaction, las operaciones individuales son atómicas pero no el conjunto.",
        "distractorReasons": [
            "@Transaction y @Database son anotaciones completamente diferentes: @Database crea la clase de la base de datos principal, @Transaction anotea funciones del DAO que deben ejecutarse como una sola transacción atómica.",
            null,
            "Room no tiene un modo de depuración activable con @Transaction; para depurar consultas SQL de Room se usa el Database Inspector de Android Studio o se activa el logging mediante la configuración del RoomDatabase.Builder.",
            "@Transaction no es obligatoria para Flow<T>; las funciones que retornan Flow en Room ya son reactivas por naturaleza. @Transaction se usa cuando múltiples operaciones deben ejecutarse atómicamente, independientemente del tipo de retorno."
        ]
    },
    {
        "question": "¿Por qué la instancia de AppDatabase en Room debe implementar el patrón Singleton, y qué consecuencia tendría crear múltiples instancias de la base de datos en una misma aplicación?",
        "options": [
            "El patrón Singleton en AppDatabase es obligatorio por las directrices de Google Play, que rechaza automáticamente APKs con múltiples instancias de bases de datos Room en el proceso de revisión de la tienda.",
            "Crear múltiples instancias de AppDatabase generaría múltiples conexiones independientes al mismo archivo SQLite en disco, pudiendo causar conflictos de escritura simultánea, corrupción de datos y comportamiento impredecible. El Singleton garantiza una única conexión coordinada.",
            "El patrón Singleton en Room está implementado directamente en la clase Room.databaseBuilder() que lanza una excepción IllegalStateException si se intenta instanciar AppDatabase más de una vez en el mismo proceso de Android.",
            "El patrón Singleton en AppDatabase es necesario porque Room usa el patrón Flyweight internamente para reutilizar instancias de Cursor entre consultas, y múltiples instancias romperían el pool de Cursors compartido."
        ],
        "correctIndex": 1,
        "feedback": "El instructor señala que @Volatile + synchronized previenen 'que dos hilos paralelos creen instancias independientes y concurrentes de la base de datos'. Múltiples instancias de AppDatabase crearían múltiples conexiones al mismo archivo SQLite, pudiendo causar race conditions en escrituras simultáneas, corrupción del archivo de base de datos y resultados inconsistentes en consultas concurrentes.",
        "distractorReasons": [
            "Google Play no tiene un mecanismo de revisión que detecte múltiples instancias de Room; la restricción es técnica (integridad de datos), no una política de la tienda de aplicaciones.",
            null,
            "Room.databaseBuilder() no lanza IllegalStateException automáticamente ante múltiples llamadas; es responsabilidad del desarrollador implementar el patrón Singleton correctamente con @Volatile y synchronized.",
            "Room no usa el patrón Flyweight para Cursors; SQLite gestiona sus propios cursores internamente. El Singleton de AppDatabase es por coordinación de acceso concurrente a la conexión de base de datos, no por reutilización de Cursors."
        ]
    },
    {
        "question": "¿Cuál es el rol técnico de la anotación @Volatile en la implementación del patrón Singleton de AppDatabase, y qué problema específico resuelve en un entorno multi-hilo?",
        "options": [
            "@Volatile indica que la variable puede ser modificada por el Garbage Collector de ART en cualquier momento, impidiendo que el compilador K2 aplique optimizaciones que podrían cachear su valor en un registro.",
            "@Volatile garantiza que el valor actualizado de la variable INSTANCE sea inmediatamente visible para todos los hilos del proceso, evitando que un hilo lea un valor desactualizado de su caché de CPU local mientras otro hilo ya actualizó la variable en memoria principal.",
            "@Volatile transforma la variable INSTANCE en un campo atómico que solo puede ser modificado por una operación de escritura a la vez, implementando por sí sola la exclusión mutua sin necesidad del bloque synchronized.",
            "@Volatile es equivalente al modificador 'const val' de Kotlin pero para variables de clase; garantiza que INSTANCE sea una referencia constante que no puede reasignarse una vez que el Singleton ha sido inicializado."
        ],
        "correctIndex": 1,
        "feedback": "El instructor explica: '@Volatile para visibilidad entre hilos: Garantiza que el valor actualizado sea visible inmediatamente para todos los hilos.' Sin @Volatile, cada hilo puede tener una copia del valor en caché de su CPU. Si el hilo A crea la instancia y escribe en memoria, el hilo B podría leer un valor desactualizado (null) de su caché y crear una segunda instancia, violando el Singleton.",
        "distractorReasons": [
            "@Volatile no tiene relación con el Garbage Collector; le indica a la JVM que no optimice el acceso a esa variable usando cachés de registros de CPU. El GC no modifica referencias de forma asíncrona.",
            null,
            "@Volatile garantiza VISIBILIDAD entre hilos pero NO ATOMICIDAD de operaciones compuestas. Para exclusión mutua real (prevenir que dos hilos entren simultáneamente al bloque de inicialización) se necesita synchronized adicionalmente.",
            "@Volatile no es equivalente a 'const val'; const val es una constante de compilación inmutable. @Volatile es una anotación de concurrencia que no impide la reasignación de la variable, solo garantiza la visibilidad del cambio."
        ]
    },
    {
        "question": "En el patrón Double-Checked Locking implementado en AppDatabase, ¿cuál es la secuencia exacta de verificaciones y por qué ambas comprobaciones de nulidad son necesarias?",
        "options": [
            "Solo se realiza una comprobación de nulidad dentro del bloque synchronized; la verificación doble es un mito de la programación concurrente que ART resuelve automáticamente con su modelo de memoria.",
            "La primera verificación (rápida, sin lock) evita el costo de synchronized cuando la instancia ya existe. La segunda verificación (dentro de synchronized) garantiza que si dos hilos pasan la primera verificación simultáneamente, solo el primero en adquirir el lock crea la instancia, siendo la segunda necesaria para evitar que el que espera cree otra instancia al entrar.",
            "Ambas verificaciones son idénticas y redundantes; el instructor incluye dos comprobaciones solo por razones pedagógicas para hacer el código más legible, pero en producción basta con una sola verificación dentro del bloque synchronized.",
            "La primera comprobación verifica si la instancia existe en RAM y la segunda verifica si existe en disco (DataStore), garantizando consistencia entre el Singleton en memoria y la persistencia en almacenamiento secundario."
        ],
        "correctIndex": 1,
        "feedback": "El Double-Checked Locking necesita dos checks: (1) if (INSTANCE == null) FUERA de synchronized: si la instancia ya existe, se evita el costoso synchronized lock. (2) if (INSTANCE == null) DENTRO de synchronized: si dos hilos superan el primer check simultáneamente, solo uno obtendrá el lock. El segundo que entra al synchronized verificará que ya se creó y no creará otra. Sin el segundo check, ambos hilos podrían crear instancias.",
        "distractorReasons": [
            "El Double-Checked Locking es un patrón de concurrencia reconocido y necesario; ART no resuelve automáticamente la carrera de condiciones entre hilos durante la inicialización de Singletons.",
            null,
            "Las dos verificaciones no son redundantes; tienen propósitos distintos y críticos. Sin la primera, se pagaría el costo de synchronized en cada acceso (ineficiente). Sin la segunda, se podrían crear múltiples instancias (incorrecto). Ambas son esenciales.",
            "El Singleton de AppDatabase no tiene relación con DataStore; @Volatile y synchronized garantizan consistencia entre hilos en memoria RAM. DataStore es un mecanismo de persistencia de preferencias en disco, completamente independiente."
        ]
    },
    {
        "question": "¿Cuál es el rol del patrón Repository en la arquitectura Android moderna y qué tres responsabilidades clave define el instructor para este componente?",
        "options": [
            "El Repository es el equivalente al ViewModel en la arquitectura iOS (SwiftUI), actuando como mediador entre las vistas SwiftUI y los modelos de datos de Core Data en el ecosistema de Apple.",
            "El Repository es una clase que implementa directamente la interfaz @Dao de Room, agregando validaciones de negocio adicionales a las consultas SQL antes de retornar los resultados al ViewModel.",
            "El Repository aísla la lógica de negocio de los detalles físicos de infraestructura, unifica el acceso a fuentes locales (Room) y remotas (Retrofit) de forma transparente, y actúa como SSOT (Single Source of Truth / árbitro centralizado de la verdad única).",
            "El Repository es el componente que conecta directamente el Dispatcher.IO con el NavController, garantizando que las operaciones asíncronas de datos no interfieran con las transiciones de navegación entre pantallas."
        ],
        "correctIndex": 2,
        "feedback": "El instructor define el Repository con tres roles: (1) Abstracción: aísla la lógica de negocio de los detalles de infraestructura (el ViewModel no sabe si los datos vienen de Room o Retrofit). (2) Unificación: gestiona transparentemente el acceso local y remoto. (3) SSOT: actúa como árbitro centralizado garantizando que haya una única fuente de verdad para los datos, evitando inconsistencias.",
        "distractorReasons": [
            "El Repository es un patrón de Android/arquitectura general, no el equivalente al ViewModel de iOS. Core Data es el ORM de iOS (equivalente a Room), completamente independiente del patrón Repository de Android.",
            "El Repository no implementa directamente @Dao; los DAOs son interfaces de Room que el compilador implementa automáticamente. El Repository USA los DAOs como parte de su implementación, pero no es un DAO.",
            null,
            "El Repository no tiene ninguna relación con el NavController ni con los Dispatchers directamente; es un patrón de acceso a datos que abstrae las fuentes de datos, no un coordinador de navegación o hilos."
        ]
    },
    {
        "question": "La analogía del 'comensal del restaurante' que usa el instructor para explicar el patrón Repository dice: 'El comensal no necesita ingresar a la cocina ni saber si el pescado se extrajo de la nevera local o del mercado fresco externo.' ¿Qué elemento de la arquitectura representa cada parte?",
        "options": [
            "El comensal representa el NavController, la cocina representa el ViewModel, la nevera local representa Room, y el mercado externo representa el NavHost que carga los Composables desde el grafo de navegación.",
            "El comensal representa el ViewModel (o la UI), la cocina representa el Repository, la nevera local representa Room (persistencia local), y el mercado fresco externo representa Retrofit/API remota. El ViewModel simplemente pide datos sin saber de dónde vienen.",
            "El comensal representa el Domain Layer (Use Cases), la cocina representa la Presentation Layer (ViewModel), la nevera local representa el Dispatcher.IO, y el mercado externo representa el Dispatcher.Default para cálculos complejos.",
            "El comensal representa el usuario final de la app, la cocina representa el Hilo Principal (UI Thread), la nevera local representa el Frame Budget de 16.67ms, y el mercado externo representa el ANR que ocurre cuando la cocina tarda más de 5 segundos."
        ],
        "correctIndex": 1,
        "feedback": "El instructor usa esta analogía para ilustrar la transparencia del Repository: el ViewModel (comensal) solo pide datos al Repository (cocina). El Repository decide internamente: si los datos están frescos en Room (nevera local), los sirve inmediatamente. Si necesita actualizar, va al API remoto (mercado externo). El ViewModel nunca conoce esta decisión, solo recibe los datos listos para consumir.",
        "distractorReasons": [
            "El NavController gestiona la navegación entre pantallas, no el acceso a datos. Esta opción mezcla componentes de navegación con el patrón de acceso a datos, perdiendo el significado de la analogía.",
            null,
            "Esta interpretación mezcla la analogía del restaurante con los conceptos de capas de Clean Architecture y Dispatchers, que son conceptos diferentes. La analogía específica del instructor es sobre el patrón Repository y las fuentes de datos.",
            "Esta interpretación usa la analogía del restaurante para describir el Frame Budget y el ANR, que son conceptos de concurrencia completamente diferentes al patrón Repository. El instructor usa analogías distintas para cada concepto."
        ]
    },
    {
        "question": "Al comparar Room (Android), Core Data (iOS) y SwiftData (iOS), ¿cuál es la limitación más crítica de SwiftData que menciona el instructor y qué la diferencia de Room en términos de madurez?",
        "options": [
            "SwiftData no soporta el lenguaje Swift, estando disponible únicamente para Objective-C, mientras Room soporta tanto Kotlin como Java mediante la interoperabilidad del compilador K2.",
            "SwiftData fue introducido en 2023 (iOS 17+) y aún presenta limitaciones de rendimiento en cargas masivas de datos y carencias para compartir información, siendo considerado inmaduro. Room, en contraste, es estable y consolidado desde 2017 con integración fluida con Flow.",
            "SwiftData requiere que todos los modelos de datos sean conformes al protocolo NSCoding de Objective-C, generando incompatibilidades con las estructuras de datos modernas de Swift 5.9 y superiores.",
            "SwiftData tiene un límite máximo de 10,000 registros por tabla, siendo insuficiente para aplicaciones empresariales, mientras Room escala sin limitaciones hasta los límites del sistema de archivos del dispositivo."
        ],
        "correctIndex": 1,
        "feedback": "El instructor compara: Room='Altamente estable y consolidado desde 2017, integración asíncrona fluida con Flow'. SwiftData='Introducido en 2023 (iOS 17+), enfoque code-first sin boilerplate, pero presenta limitaciones de rendimiento en cargas masivas de datos y carencias para compartir información.' La madurez es la diferencia clave: Room tiene 7+ años de battle-testing mientras SwiftData es relativamente nuevo.",
        "distractorReasons": [
            "SwiftData es exclusivo de Swift moderno (introducido con Swift 5.9 en iOS 17); no tiene relación con Objective-C ni con Room/Kotlin. Esta afirmación es técnicamente incorrecta.",
            null,
            "SwiftData no requiere conformidad con NSCoding; eso es un requerimiento de Core Data (el ORM anterior de iOS). SwiftData usa el macro @Model y es completamente moderno, diseñado para Swift.",
            "SwiftData no tiene un límite de 10,000 registros; sus limitaciones son de rendimiento y funcionalidad en casos de uso complejos, no un límite numérico fijo. Esta afirmación no proviene del material del instructor."
        ]
    },
    {
        "question": "¿Cuál es la diferencia técnica entre Core Data (iOS, desde 2005) y Room (Android, desde 2017) en términos de modelo de datos y experiencia de desarrollo?",
        "options": [
            "Core Data usa SQL puro para definir sus esquemas en archivos .xcdatamodeld, siendo equivalente a SQLite nativo en términos de verbosidad, mientras Room usa anotaciones Kotlin para un enfoque completamente declarativo.",
            "Core Data es un motor de grafos de objetos altamente configurable con una elevada curva de aprendizaje y código repetitivo, siendo battle-tested desde 2005. Room es SQL-céntrico, más simple y seguro vía DAOs y Entidades, con integración nativa con Flow para reactividad.",
            "Core Data es más eficiente que Room para apps con más de 1 millón de registros, ya que su motor de grafos de objetos usa almacenamiento en memoria caché distribuida que Room no puede igualar con su arquitectura SQL.",
            "Core Data y Room son arquitectónicamente idénticos; la única diferencia es el lenguaje de programación (Swift vs Kotlin) y el sistema operativo, siendo completamente intercambiables en términos de API y patrones de uso."
        ],
        "correctIndex": 1,
        "feedback": "El instructor compara explícitamente: Core Data='Battle-tested desde 2005, motor de grafos de objetos altamente configurable, elevada curva de aprendizaje y código repetitivo.' Room='Altamente estable desde 2017, simple y seguro vía DAOs y Entidades, integración asíncrona fluida con Flow.' La diferencia clave: Core Data abstrae relaciones como grafos de objetos (complejo), Room abstrae SQL (más directo para desarrolladores con experiencia en BD relacionales).",
        "distractorReasons": [
            "Core Data no usa SQL puro; es un framework de gestión de grafos de objetos que puede usar SQLite como backend pero abstrae completamente el SQL. Los esquemas se definen visualmente en Xcode o mediante código Swift.",
            null,
            "No existe una comparativa validada que establezca que Core Data supera a Room para 1 millón de registros; el material del instructor no hace esta afirmación. Las limitaciones de rendimiento mencionadas son de SwiftData, no de Core Data.",
            "Core Data y Room no son arquitectónicamente idénticos; Core Data es un framework de mapeo objeto-grafo con contextos gestionados y merging policies, mientras Room es un ORM SQL con DAOs directos. Sus paradigmas de uso son fundamentalmente diferentes."
        ]
    },
    {
        "question": "¿Cuáles son los índices estructurados en Room y cuándo es apropiado crearlos según las buenas prácticas del instructor?",
        "options": [
            "Los índices estructurados son las claves primarias (@PrimaryKey) que Room crea automáticamente para cada Entity; sin ellas SQLite no puede distinguir entre filas idénticas ni realizar búsquedas eficientes.",
            "Los índices estructurados en Room (definidos en el parámetro 'indices' de @Entity) aceleran las búsquedas recurrentes en columnas consultadas frecuentemente, con un costo logarítmico en lugar de lineal. Son apropiados para columnas usadas en cláusulas WHERE frecuentes, pero tienen un costo en espacio y velocidad de escritura.",
            "Los índices estructurados en Room son una característica exclusiva de la versión Room 2.6+ que requiere el compilador KSP (Kotlin Symbol Processing); en versiones anteriores con KAPT no están disponibles.",
            "Los índices estructurados en Room cifran automáticamente las columnas sensibles mediante AES-256 utilizando el Android Keystore, siendo necesarios para cumplir con las regulaciones de protección de datos GDPR en la Unión Europea."
        ],
        "correctIndex": 1,
        "feedback": "El instructor menciona: 'Índices estructurados: aceleran las búsquedas recurrentes a un costo logarítmico.' Un índice en Room (como @Entity(indices = [Index(value = ['email'])])) hace que SQLite mantenga una estructura de árbol que permite búsquedas O(log n) en lugar de O(n) en esa columna. Son útiles en columnas con búsquedas frecuentes (como email, nombre, fecha), pero cada índice adicional ralentiza las escrituras y ocupa más espacio.",
        "distractorReasons": [
            "Las claves primarias (@PrimaryKey) son diferentes de los índices; aunque SQLite crea automáticamente un índice para la clave primaria, los 'índices estructurados' del instructor se refieren a índices adicionales en otras columnas frecuentemente consultadas.",
            null,
            "Los índices en Room están disponibles desde versiones tempranas del ORM y no son exclusivos de Room 2.6+ ni requieren KSP específicamente. KSP es simplemente más eficiente que KAPT para el procesamiento de anotaciones.",
            "Los índices de Room no tienen función criptográfica; son estructuras de datos de búsqueda eficiente (B-trees). La encriptación de bases de datos se implementa con SQLCipher o mediante las librerías de seguridad de Jetpack, no con índices."
        ]
    },
    {
        "question": "Cuando se define un DAO que tiene tanto una función suspend para insertar como una función que retorna Flow para observar, ¿qué error común debe evitarse según la regla crítica del instructor?",
        "options": [
            "No se pueden combinar funciones suspend y Flow en el mismo DAO; Room requiere que cada DAO tenga exclusivamente un tipo de función (solo suspend o solo Flow) para evitar conflictos en el generador de código.",
            "El error común es anotar con 'suspend' una función que retorna Flow<T>: suspend fun getAllTasks(): Flow<List<Task>> es incorrecto porque Flow es asíncrono por naturaleza y no necesita el modificador suspend, siendo la combinación innecesaria y potencialmente causante de comportamiento inesperado.",
            "El error común es usar @Insert en lugar de @Query para operaciones de inserción cuando el DAO ya contiene funciones que retornan Flow, ya que Room no puede procesar ambas anotaciones en el mismo contexto de compilación.",
            "El error común es retornar Flow<List<Task>> en lugar de StateFlow<List<Task>>; Room solo emite actualizaciones correctamente a StateFlow, que es el tipo de flujo que el ViewModel puede observar mediante collectAsState()."
        ],
        "correctIndex": 1,
        "feedback": "El instructor es categórico: 'Las funciones del DAO que retornan Flow no deben anotarse con suspend.' La razón: Flow<T> ya es una abstracción asíncrona que el colector maneja cooperativamente. Añadir suspend es redundante e incorrecto: una función suspend devuelve un valor inmediato (como List<Task>), pero Flow es un stream continuo. La combinación suspend + Flow crea semántica contradictoria.",
        "distractorReasons": [
            "Se pueden combinar perfectamente funciones suspend y Flow en el mismo DAO; es un patrón común tener suspend fun insert(task: Task) junto a fun getAllTasks(): Flow<List<Task>>. La restricción es no combinarlos EN LA MISMA FUNCIÓN.",
            null,
            "@Insert y @Query pueden coexistir perfectamente en el mismo DAO; Room procesa cada anotación de forma independiente. No existe ninguna incompatibilidad entre @Insert y funciones que retornan Flow en el mismo DAO.",
            "Room emite actualizaciones a Flow<T> directamente; StateFlow es una implementación específica de Flow que el ViewModel puede usar, pero no es el tipo que Room retorna. El ViewModel convierte el Flow de Room en StateFlow mediante stateIn() o similar."
        ]
    },
    {
        "question": "En el contexto de la estrategia Offline-First, ¿cuál es el flujo correcto de acceso a datos cuando el usuario abre la app sin conexión a internet?",
        "options": [
            "La app muestra una pantalla de error indicando que no hay conexión y bloquea la interfaz hasta que el usuario active los datos móviles o el Wi-Fi para poder cargar los datos desde el servidor remoto.",
            "La app intenta la conexión con Retrofit durante 30 segundos; si no hay respuesta, el sistema operativo Android redirige automáticamente la solicitud a la caché HTTP de OkHttp que almacena las últimas respuestas.",
            "El Repository sirve los datos directamente desde Room (la fuente local siempre disponible), la UI muestra los últimos datos sincronizados, y cuando se restablece la conexión el Repository llama a Retrofit para sincronizar en segundo plano sin interrumpir la experiencia del usuario.",
            "El ViewModel detecta la ausencia de red mediante ConnectivityManager y lanza un Intent hacia una Activity de modo offline que carga una versión simplificada y de solo lectura de la interfaz gráfica principal."
        ],
        "correctIndex": 2,
        "feedback": "En Offline-First: (1) La UI solicita datos al ViewModel → Repository. (2) El Repository sirve inmediatamente desde Room (disponible siempre). (3) La UI muestra los datos locales al usuario. (4) El Repository verifica la conectividad en segundo plano. (5) Si hay red, Retrofit descarga datos frescos. (6) Room se actualiza. (7) El Flow emite los nuevos datos. (8) La UI se actualiza reactivamente. Sin interrupciones.",
        "distractorReasons": [
            "Bloquear la UI por falta de conexión es exactamente lo opuesto de la estrategia Offline-First; la app debe funcionar fluidamente con los datos locales cuando no hay red, sin mostrar pantallas de error bloqueantes.",
            "OkHttp tiene una caché HTTP, pero no es el mecanismo principal de Offline-First; Room proporciona persistencia estructurada y más robusta que la caché HTTP para los datos de la aplicación.",
            null,
            "ConnectivityManager y el modo offline con una Activity separada son implementaciones innecesariamente complejas; Offline-First es arquitecturalmente más simple: Room siempre tiene datos, Retrofit los actualiza cuando puede. No se necesita una Activity especial."
        ]
    },
    {
        "question": "¿Cuál es la diferencia entre el tiempo de validación de SQLite nativo y Room ORM, y qué impacto tiene en el ciclo de desarrollo de una app Android?",
        "options": [
            "SQLite nativo valida en tiempo de compilación con el compilador de SQL integrado en Android Studio, mientras Room valida en tiempo de ejecución mediante un interceptor de consultas del Android Runtime.",
            "SQLite nativo valida las consultas en tiempo de EJECUCIÓN (el error aparece cuando el usuario usa la app en producción), mientras Room valida en tiempo de COMPILACIÓN (el error aparece antes de generar el APK, durante el build). Esto transforma un crash en producción en un error de compilación durante el desarrollo.",
            "No existe diferencia en el tiempo de validación entre SQLite nativo y Room; ambos validan en tiempo de ejecución, pero Room proporciona mensajes de error más descriptivos que facilitan la depuración en Logcat.",
            "SQLite nativo valida en tiempo de INSTALACIÓN del APK en el dispositivo, mientras Room valida en tiempo de EJECUCIÓN la primera vez que se abre la base de datos, siendo ambos más tardíos que la validación en compilación de Kotlin."
        ],
        "correctIndex": 1,
        "feedback": "Esta es la ventaja más valiosa de Room en el ciclo de desarrollo: 'Transformar un bug de runtime en un error de compilación.' Con SQLite nativo, una consulta mal escrita puede existir meses en el código sin detectarse hasta que un usuario específico ejecuta ese flujo en producción. Con Room, si @Query('SELECT * FROM tareaS') tiene error en el nombre de la tabla, el build falla inmediatamente y no se genera el APK.",
        "distractorReasons": [
            "Android Studio no tiene un compilador de SQL integrado para SQLite nativo; solo Room usa el procesador de anotaciones (KSP/KAPT) para validar las consultas durante la compilación de Kotlin.",
            null,
            "Sí existe una diferencia fundamental en el tiempo de validación; es precisamente la ventaja más importante de Room sobre SQLite nativo, no solo una cuestión de calidad de mensajes de error.",
            "SQLite nativo no valida en tiempo de instalación; los archivos SQL no se verifican al instalar el APK. La validación de SQLite nativo ocurre en tiempo de ejecución, no en instalación."
        ]
    },
    {
        "question": "Considerando que Room está construido sobre SQLite, ¿qué hace Room 'detrás de escena' cuando el desarrollador define una interfaz @Dao con métodos anotados?",
        "options": [
            "Room envía la interfaz @Dao a un servidor de Google en la nube que genera el código de implementación y lo descarga en el directorio del proyecto durante el primer build del módulo.",
            "Room usa el procesador de anotaciones (KSP o KAPT) durante la compilación para generar automáticamente las clases de implementación del DAO con el código SQLite real (ContentValues, Cursors, execSQL), que el desarrollador hubiera tenido que escribir manualmente con SQLite nativo.",
            "Room interpreta la interfaz @Dao en tiempo de ejecución usando reflexión de Java para generar dinámicamente las consultas SQL, similar a como Gson usa reflexión para serializar objetos JSON.",
            "Room convierte la interfaz @Dao en una interfaz REST utilizando Retrofit internamente, transformando cada método del DAO en una llamada HTTP al servidor de base de datos remoto de Google Firebase."
        ],
        "correctIndex": 1,
        "feedback": "Room usa procesamiento de anotaciones en TIEMPO DE COMPILACIÓN (no reflexión en runtime como Gson): el procesador KSP/KAPT lee las anotaciones @Query, @Insert, @Entity y genera automáticamente las clases de implementación del DAO con todo el código SQLite de bajo nivel (apertura de conexión, creación de ContentValues, gestión de Cursor, conversión de tipos). El desarrollador ve solo la interfaz limpia.",
        "distractorReasons": [
            "Room no envía código a servidores externos; toda la generación de código ocurre localmente en la máquina del desarrollador durante el proceso de compilación con Gradle y el procesador de anotaciones.",
            null,
            "Room NO usa reflexión en tiempo de ejecución; precisamente su ventaja sobre soluciones como Gson es que genera código en tiempo de compilación. Usar reflexión sería más lento y no permitiría la validación de consultas en compilación.",
            "Room no convierte DAOs en llamadas REST ni usa Retrofit internamente; Room es exclusivamente para bases de datos SQLite locales en el dispositivo. Retrofit es para APIs remotas y son tecnologías completamente independientes."
        ]
    },
    {
        "question": "¿Qué significa 'SSOT (Single Source of Truth)' en el contexto del patrón Repository y por qué es fundamental para la consistencia de datos en una app Offline-First?",
        "options": [
            "SSOT significa que el Repository solo puede tener una implementación concreta registrada en el contenedor de inyección de dependencias de Hilt, siendo imposible tener un MockRepository para pruebas.",
            "SSOT significa que Room actúa como la única fuente autorizada de datos para la UI: aunque Retrofit trae datos del servidor, siempre pasan por Room antes de llegar a la UI. El Repository garantiza que la UI solo observe Room (via Flow), asegurando que local y remoto nunca contradigan la vista.",
            "SSOT significa que solo puede existir una instancia del Repository en toda la aplicación (Singleton), siendo equivalente al patrón Singleton de AppDatabase aplicado al patrón de acceso a datos.",
            "SSOT significa que el StateFlow del ViewModel es la única variable de estado permitida en toda la aplicación, siendo ilegal declarar variables locales en los Composables que representen estado derivado de los datos del servidor."
        ],
        "correctIndex": 1,
        "feedback": "El instructor define el Repository como 'árbitro centralizado de la verdad única'. En Offline-First, cuando Retrofit trae datos actualizados, el Repository los guarda en Room. La UI NUNCA observa directamente Retrofit; siempre observa el Flow de Room. Así, la única fuente de verdad es Room: los datos remotos actualizan Room, y Room actualiza la UI reactivamente. Esto elimina inconsistencias entre datos locales y remotos.",
        "distractorReasons": [
            "SSOT no es una restricción de Hilt sobre el número de implementaciones; en testing se usa habitualmente un MockRepository (implementación alternativa de la interfaz del repositorio) inyectado por Hilt en lugar del repositorio real.",
            null,
            "Aunque el Singleton de AppDatabase es importante, SSOT no se refiere al patrón Singleton del Repository en sí; se refiere al principio de que los datos tienen una única fuente autoritativa (Room), no múltiples fuentes que puedan contradecirse.",
            "SSOT no prohíbe variables locales en Composables; remember, rememberSaveable y variables locales son perfectamente válidas para estado efímero de UI. SSOT se refiere a la arquitectura de datos, no a las variables de Composables."
        ]
    },
    {
        "question": "En la implementación de un DAO de Room con soporte para múltiples tipos de retorno, ¿cuál de las siguientes combinaciones de métodos es CORRECTA según las mejores prácticas del instructor?",
        "options": [
            "@Insert suspend fun insertTask(task: Task): Long y @Query fun getAllTasksFlow(): StateFlow<List<Task>> y @Delete suspend fun deleteTask(task: Task)",
            "@Insert suspend fun insertTask(task: Task) y @Query fun getAllTasks(): Flow<List<Task>> y @Transaction suspend fun replaceAllTasks(newTasks: List<Task>)",
            "@Insert suspend fun insertTask(task: Task): Flow<Long> y @Query suspend fun getAllTasks(): List<Task> y @Delete fun deleteTask(task: Task): suspend Long",
            "@Insert fun insertTask(task: Task) y @Query suspend fun getAllTasks(): Flow<List<Task>> y @Transaction fun replaceAllTasks(newTasks: List<Task>): StateFlow<Boolean>"
        ],
        "correctIndex": 1,
        "feedback": "La combinación correcta sigue todas las reglas del instructor: (1) @Insert con suspend (operación puntual one-shot que retorna Unit). (2) @Query que retorna Flow (observable, sin suspend - regla crítica). (3) @Transaction con suspend para operaciones atómicas masivas. Esta combinación respeta: 'suspend para one-shots, Flow para observables, Flow sin suspend, @Transaction para ACID.'",
        "distractorReasons": [
            "Room no puede retornar StateFlow directamente desde un DAO; Room emite Flow<T> (de kotlinx.coroutines). La conversión a StateFlow ocurre en el ViewModel con .stateIn(). Además, getAllTasksFlow no sigue la convención de nombres del patrón Flow.",
            null,
            "Una función @Insert no puede retornar Flow<Long>; @Insert retorna Unit, Long (ID del nuevo registro) o List<Long> para inserciones múltiples, todos como suspend. Flow es para consultas observables, no para operaciones de escritura.",
            "Las funciones @Insert y @Delete deben ser suspend para ejecutarse en corrutinas; sin suspend, se ejecutarían en el hilo que las llame (Hilo Principal si se llama desde Composable). Además, Flow + suspend combinados en la misma función viola la regla crítica."
        ]
    },
    {
        "question": "¿Qué problema específico resuelve Room cuando un desarrollador intenta cambiar el nombre de una tabla en una actualización de la app, y cómo lo gestiona correctamente?",
        "options": [
            "Room renombra automáticamente las tablas en las bases de datos instaladas cuando detecta un cambio en el 'tableName' de la anotación @Entity, sin necesidad de intervención del desarrollador ni actualización de la versión de la DB.",
            "Un cambio en el nombre de una tabla requiere un objeto Migration que ejecute el SQL necesario (ALTER TABLE o CREATE TABLE + migración de datos) y la actualización del número de versión en @Database. Sin Migration, Room destruye y recrea la base de datos, perdiendo todos los datos del usuario.",
            "Room ignora los cambios de nombre de tabla en actualizaciones de app; SQLite mantiene el nombre de tabla original del primer build de producción, siendo imposible renombrar tablas sin reinstalar la aplicación completa.",
            "Room resuelve automáticamente los cambios de nombre de tabla consultando el servidor de Google Play para obtener el esquema anterior de la versión instalada en el dispositivo del usuario y aplicando la transformación necesaria."
        ],
        "correctIndex": 1,
        "feedback": "Las migraciones de Room son el mecanismo para cambios de esquema entre versiones: cuando se cambia tableName en @Entity, se debe (1) incrementar la versión en @Database, (2) crear un objeto Migration(1, 2) con el SQL de migración, (3) registrarlo en databaseBuilder. Sin Migration (o con fallbackToDestructiveMigration()), Room borra y recrea toda la base de datos, perdiendo los datos del usuario en producción.",
        "distractorReasons": [
            "Room no renombra tablas automáticamente; los cambios de esquema requieren migraciones explícitas. Si Room pudiera modificar tablas automáticamente, podría corromper datos de producción al interpretar incorrectamente los cambios.",
            null,
            "SQLite sí permite renombrar tablas (con ALTER TABLE en versiones recientes o recreando la tabla); Room gestiona estos cambios mediante el sistema de migraciones, no ignorándolos.",
            "Room no consulta ningún servidor para obtener esquemas anteriores; las migraciones se definen en el código de la aplicación y se aplican localmente al abrir la base de datos con una versión mayor."
        ]
    },
    {
        "question": "Considerando la tabla comparativa de Room vs SQLite nativo que presenta el instructor, ¿qué criterio diferencia la 'Integración con observadores' entre ambas tecnologías?",
        "options": [
            "SQLite nativo integra LiveData de forma directa mediante el ContentProvider de Android, mientras Room requiere el uso de RxJava 3 como intermediario para convertir los Cursores en flujos observables.",
            "SQLite nativo requiere implementar observadores manuales (polling periódico, callbacks personalizados, ContentObserver) para detectar cambios en la BD. Room proporciona integración nativa con Flow y LiveData, emitiendo automáticamente actualizaciones cuando los datos cambian.",
            "Ambos soportan Flow de forma nativa; la diferencia es que SQLite emite todos los registros en cada cambio mientras Room emite solo el registro modificado, optimizando el ancho de banda de datos entre la BD y la UI.",
            "SQLite nativo integra WebSocket para notificaciones en tiempo real de cambios en la base de datos, mientras Room usa pull-based polling cada 100 milisegundos para verificar si hay nuevos datos disponibles."
        ],
        "correctIndex": 1,
        "feedback": "El instructor compara: SQLite nativo = 'Observadores manuales', Room = 'Integración nativa con Flow/LiveData'. Con SQLite nativo, si quieres que la UI se actualice cuando cambian los datos, debes implementar polling, ContentObserver o callbacks personalizados. Con Room, el DAO puede retornar Flow<List<T>> y Room emite automáticamente una nueva lista cada vez que la tabla cambia, desencadenando la recomposición de Compose.",
        "distractorReasons": [
            "SQLite nativo no tiene integración directa con LiveData; ContentProvider es un componente de Android para compartir datos entre apps, no un mecanismo de observación reactiva. Room proporciona integración nativa con Flow sin necesitar RxJava.",
            null,
            "SQLite nativo no emite datos de ningún tipo de forma reactiva; carece de mecanismo de observación integrado. Room emite la lista completa actualizada (no solo el registro modificado) a través de Flow cuando hay cambios.",
            "SQLite nativo no tiene integración con WebSocket; eso sería una tecnología de comunicación remota sin ninguna relación con la base de datos local. Room tampoco usa polling; usa el mecanismo de invalidación de tablas de SQLite para detectar cambios."
        ]
    },
    {
        "question": "¿Por qué la persistencia local mediante Room es descrita por el instructor como 'el sistema de soporte vital de la aplicación ante la inestabilidad de las redes móviles'?",
        "options": [
            "Porque Room implementa un protocolo de red de respaldo basado en Bluetooth que activa automáticamente cuando el Wi-Fi falla, garantizando conectividad continua en entornos de baja cobertura.",
            "Porque Room actúa como un buffer de datos local que mantiene el estado del negocio en el dispositivo, garantizando que la app siga funcionando con datos actuales aunque no haya conectividad, resolviendo la inestabilidad inherente de las redes móviles en movimiento.",
            "Porque Room usa el chip de telefonía del dispositivo para almacenar datos en la memoria de la SIM card cuando el almacenamiento interno está lleno, garantizando que los datos nunca se pierdan ante fallos de hardware.",
            "Porque Room encripta todos los datos con el protocolo SSL/TLS que normalmente protege las conexiones HTTPS, garantizando que si la red falla los datos en tránsito se almacenen de forma segura en caché local."
        ],
        "correctIndex": 1,
        "feedback": "El instructor cita: 'La persistencia local actúa como el sistema de soporte vital de la app ante la inestabilidad de las redes móviles.' La conectividad móvil es inherentemente inestable (se pasa por túneles, áreas sin cobertura, cambios de red). Room garantiza que la app siempre tenga datos para mostrar y operaciones que realizar, independientemente del estado de la red. Es el fundamento de la estrategia Offline-First.",
        "distractorReasons": [
            "Room es una librería de persistencia de datos en disco local; no tiene ninguna función de conectividad de red ni implementa protocolos de comunicación. No puede activar Bluetooth ni acceder a módulos de red del dispositivo.",
            null,
            "Room almacena datos en la memoria interna del dispositivo (almacenamiento flash), no en la SIM card. Las SIM cards tienen capacidades de almacenamiento extremadamente limitadas y no son accesibles como almacenamiento de datos de aplicaciones.",
            "Room no implementa SSL/TLS; eso es un protocolo de seguridad de comunicaciones de red. Room es persistencia local sin ningún componente de red. SSL/TLS se usa en las conexiones HTTPS de Retrofit, no en Room."
        ]
    }
];

module.exports = questionsRDA3Tema11;
