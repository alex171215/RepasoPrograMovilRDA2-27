const questionsRDA3Tema11 = [
    {
        "question": "¿Cuál es la premisa fundamental de la estrategia 'Offline-First' en aplicaciones móviles modernas?",
        "options": [
            "Que la app no debe hacer ninguna llamada de red y funcione completamente en modo avión.",
            "Que la app use la red como canal asíncrono de actualización pero funcione de forma resiliente sin conexión.",
            "Que Room reemplace completamente a Retrofit y la app no necesite servidor backend.",
            "Que los datos locales se sincronicen en tiempo real con Firebase sin intervención del usuario."
        ],
        "correctIndex": 1,
        "feedback": "El instructor define Offline-First como la premisa de que la app usa la red como un canal asíncrono de actualización, pero el estado del negocio persiste localmente. La app sigue funcionando sin internet gracias a Room como sistema de soporte vital.",
        "distractorReasons": [
            "Offline-First no significa eliminar la red; significa que la app es resiliente sin ella, no que la evite por completo.",
            null,
            "Room y Retrofit son complementarios en Offline-First; no se reemplazan; Room persiste localmente y Retrofit sincroniza remotamente.",
            "Firebase es un backend-as-a-service externo; Offline-First se implementa con Room local independientemente de qué backend use la app."
        ]
    },
    {
        "question": "¿Cuál es la diferencia crítica entre SQLite nativo y un ORM como Room en la validación de errores?",
        "options": [
            "SQLite valida en tiempo de compilación; Room valida en tiempo de ejecución.",
            "SQLite usa reflexión dinámica para las consultas; Room usa generación de código inline.",
            "Room valida las consultas en tiempo de compilación; SQLite directo solo falla en tiempo de ejecución.",
            "SQLite solo funciona en dispositivos Android; Room es compatible con iOS a través de KMP."
        ],
        "correctIndex": 2,
        "feedback": "El instructor presenta la diferencia crítica: con SQLite directo, una consulta errónea solo produce un crash en producción (runtime). Con Room, las consultas SQL erróneas impiden la construcción del ejecutable: falla en compilación. Esta es la ventaja técnica más importante de Room.",
        "distractorReasons": [
            "Es exactamente al revés; SQLite falla en runtime, Room falla en tiempo de compilación.",
            "Room usa generación de código (annotation processing/KSP), no reflexión dinámica. Gson sí usa reflexión, no Room.",
            null,
            "SQLite y Room funcionan en Android; KMP es un concepto de Kotlin Multiplatform independiente, no una característica de Room vs SQLite."
        ]
    },
    {
        "question": "¿Qué hace la anotación `@Entity` en Room?",
        "options": [
            "Marca una clase como Use Case del Domain Layer en Clean Architecture.",
            "Define la estructura lógica de una tabla: mapea una clase de datos a registros físicos en SQLite.",
            "Registra una clase Kotlin como destino de ruta en el NavGraph de Compose Navigation.",
            "Habilita la serialización JSON automática de la clase para Retrofit."
        ],
        "correctIndex": 1,
        "feedback": "@Entity convierte una clase Kotlin en la definición de una tabla de la base de datos. Room mapea cada propiedad de la clase a una columna de SQLite. Es el primer componente del trío fundamental de Room: @Entity, @Dao, @Database.",
        "distractorReasons": [
            "@Entity en Room es para tablas de base de datos; los Use Cases son clases del dominio sin anotaciones de Room.",
            null,
            "@Serializable es la anotación para rutas de navegación tipada; @Entity es exclusivo de Room.",
            "La serialización JSON es responsabilidad de Gson, Moshi o Kotlinx; @Entity solo define la estructura de la tabla."
        ]
    },
    {
        "question": "¿Qué hace la anotación `@ColumnInfo` en Room y por qué es una buena práctica?",
        "options": [
            "Desacopla el nombre del campo Kotlin del nombre físico de la columna en SQLite.",
            "Habilita la compresión automática del valor almacenado para reducir el tamaño de la BD.",
            "Define el índice de búsqueda de la columna para acelerar las consultas SELECT.",
            "Marca la columna como clave foránea que referencia otra tabla de la base de datos."
        ],
        "correctIndex": 0,
        "feedback": "@ColumnInfo(name = \"num_mat\") permite que el nombre de la propiedad Kotlin (ej: `matricula`) sea diferente al nombre físico de la columna en SQLite (ej: `num_mat`). Esto evita que refactorizaciones del código Kotlin rompan la base de datos en producción.",
        "distractorReasons": [
            null,
            "Room no hace compresión automática de valores; @ColumnInfo no tiene esa capacidad.",
            "Los índices de búsqueda se definen con el parámetro `indices` en la anotación @Entity, no con @ColumnInfo.",
            "Las claves foráneas se definen con `foreignKeys` dentro de @Entity; @ColumnInfo solo maneja el nombre y propiedades de la columna."
        ]
    },
    {
        "question": "¿Qué rol tiene `@PrimaryKey` en una entidad de Room?",
        "options": [
            "Habilita la sincronización automática de esa propiedad con el servidor REST mediante Retrofit.",
            "Define cuál propiedad de la clase identifica de forma única cada registro en la tabla de Room.",
            "Marca la propiedad que se usa como clave de cifrado para las columnas sensibles de la tabla.",
            "Genera automáticamente el índice de búsqueda principal para las consultas de Dispatchers.IO."
        ],
        "correctIndex": 1,
        "feedback": "@PrimaryKey marca la propiedad que identifica de forma única cada fila de la tabla. Sin esta anotación, Room no puede compilar la entidad. Es el equivalente directo de la PRIMARY KEY en SQL.",
        "distractorReasons": [
            "La sincronización con REST la gestiona Retrofit de forma independiente; @PrimaryKey no tiene ninguna interacción con la red.",
            null,
            "El cifrado de columnas no es una función de @PrimaryKey; para cifrado se requiere SQLCipher u otras bibliotecas.",
            "Los índices se definen por separado; @PrimaryKey crea una restricción de unicidad, no necesariamente el índice de búsqueda principal."
        ]
    },
    {
        "question": "¿Cuándo se usa `suspend` en un DAO de Room y cuándo se usa `Flow`?",
        "options": [
            "suspend para insertar datos; Flow para consultas que necesitan emitir actualizaciones automáticas cuando la BD cambia.",
            "Flow para operaciones en Dispatchers.Main; suspend para operaciones en Dispatchers.IO.",
            "Ambos son equivalentes; se elige según la preferencia del desarrollador sin impacto técnico.",
            "suspend para consultas observables de largo plazo; Flow para inserciones y eliminaciones puntuales."
        ],
        "correctIndex": 0,
        "feedback": "El instructor es explícito: `suspend` para operaciones puntuales de un solo disparo (insertar, eliminar, actualizar). `Flow` para consultas observables que emiten automáticamente actualizaciones a la UI cuando los datos cambian. Las funciones Flow NO deben ser suspend.",
        "distractorReasons": [
            null,
            "La elección de suspend vs Flow no depende de Dispatchers; depende de si la operación es puntual o un stream continuo.",
            "No son equivalentes; tienen propósitos técnicos diferentes y mezclarlos causa errores de compilación en Room.",
            "Es exactamente al revés; suspend es para operaciones puntuales y Flow para streams observables continuos."
        ]
    },
    {
        "question": "¿Por qué las funciones del DAO que retornan `Flow` NO deben anotarse con `suspend`?",
        "options": [
            "Porque Room no soporta el modificador suspend en métodos que usan la anotación @Query.",
            "Porque así lo requiere la anotación @Database para registrar correctamente los observadores de cambios.",
            "Porque suspend cancelaría automáticamente la colección del Flow al primer cambio de la base de datos.",
            "Porque Flow ya es un tipo reactivo asíncrono; añadir suspend crearía una incompatibilidad de tipos en la compilación."
        ],
        "correctIndex": 3,
        "feedback": "El instructor lo destaca como regla crítica: Flow es ya un tipo asíncrono que emite valores en el tiempo. Combinarlo con suspend es semánticamente contradictorio: suspend es para 'esperar una vez'; Flow es para 'emitir muchas veces'. Room genera un error de compilación si se combinan.",
        "distractorReasons": [
            "Room sí soporta suspend en @Query; solo es incorrecto combinarlo con Flow específicamente.",
            "@Database registra los componentes de Room; no tiene restricciones sobre la firma de los métodos del DAO.",
            "suspend no cancela el Flow; la contradicción es semántica y de tipos, no de comportamiento en tiempo de ejecución.",
            null
        ]
    },
    {
        "question": "¿Qué garantiza la anotación `@Transaction` en un DAO de Room?",
        "options": [
            "Que el DAO genere automáticamente una copia de seguridad antes de la operación.",
            "Que la consulta se ejecute en el hilo principal para mantener la consistencia del StateFlow.",
            "Que las operaciones agrupadas sean ACID: atómicas, consistentes, aisladas y durables.",
            "Que Room sincronice automáticamente los cambios locales con el servidor REST."
        ],
        "correctIndex": 2,
        "feedback": "@Transaction garantiza ACID en Room: la operación es Atómica (todo o nada), Consistente (los datos siempre cumplen las reglas), Aislada (otras operaciones no interfieren) y Durable (los cambios persisten al disco). Es fundamental para operaciones complejas de múltiples tablas.",
        "distractorReasons": [
            "Las copias de seguridad automáticas no son una función de @Transaction; eso requiere mecanismos externos de backup.",
            "@Transaction ejecuta en Dispatchers.IO o el scope adecuado; no fuerza la ejecución en el hilo principal.",
            null,
            "La sincronización con REST es responsabilidad del Repository y Retrofit; @Transaction solo garantiza consistencia local."
        ]
    },
    {
        "question": "¿Qué significa que @Database sea el 'Punto central de conexión' en la arquitectura de Room?",
        "options": [
            "Que @Database es el ViewModel especializado que expone los datos a la UI de Compose.",
            "Que actúa como el NavHost de los datos, distribuyendo las consultas al DAO correcto.",
            "Que @Database gestiona directamente las conexiones HTTP a Retrofit para sincronizar los datos.",
            "Que es la clase abstracta que coordina los DAOs y la base de datos subyacente de SQLite."
        ],
        "correctIndex": 3,
        "feedback": "@Database es la clase abstracta anotada que actúa como punto central de acceso a la BD: declara las entidades, la versión del esquema, y expone los DAOs. Es el componente que Room usa para crear la instancia real de SQLite.",
        "distractorReasons": [
            "@Database es una clase abstracta de acceso a datos, no un ViewModel; no tiene relación con la exposición de datos a la UI.",
            "El NavHost es un concepto de navegación en Compose; @Database no tiene ninguna relación con el sistema de rutas.",
            "@Database no gestiona conexiones HTTP; es exclusivamente para la base de datos local SQLite.",
            null
        ]
    },
    {
        "question": "¿Por qué se implementa AppDatabase como Singleton con `@Volatile` y `synchronized`?",
        "options": [
            "Para que el StateFlow del ViewModel se actualice automáticamente al escribir en la base de datos.",
            "Para cumplir con la restricción de @Database que prohíbe múltiples anotaciones en el mismo archivo.",
            "Para garantizar que todos los hilos vean siempre el mismo valor de INSTANCE y nunca se creen dos instancias simultáneas.",
            "Para que Room pueda actualizar automáticamente el esquema de la base de datos en migraciones."
        ],
        "correctIndex": 2,
        "feedback": "@Volatile garantiza que el valor de INSTANCE sea visible inmediatamente para todos los hilos. `synchronized` implementa exclusión mutua: solo un hilo puede inicializar la instancia a la vez. Juntos implementan Double-Checked Locking para evitar dos instancias concurrentes de la BD.",
        "distractorReasons": [
            "El StateFlow se actualiza cuando un DAO inserta datos y Room notifica a los observadores; @Volatile y synchronized son para el Singleton.",
            "No existe ninguna restricción de @Database sobre múltiples anotaciones en el mismo archivo.",
            null,
            "Las migraciones del esquema se configuran con Room.databaseBuilder().addMigrations(); no se relacionan con @Volatile ni synchronized."
        ]
    },
    {
        "question": "¿Qué hace `@Volatile` en el patrón Singleton de AppDatabase?",
        "options": [
            "Permite que múltiples corrutinas accedan simultáneamente a la variable sin esperar.",
            "Garantiza que el valor actualizado de INSTANCE sea visible inmediatamente para todos los hilos del sistema.",
            "Convierte la variable en un StateFlow reactivo observable por los Composables.",
            "Habilita la compresión automática de los datos antes de almacenarlos en SQLite."
        ],
        "correctIndex": 1,
        "feedback": "@Volatile garantiza la visibilidad entre hilos: cuando un hilo escribe en la variable INSTANCE, el valor actualizado es inmediatamente visible para todos los otros hilos sin usar caché de CPU. Sin @Volatile, otro hilo podría ver un valor desactualizado.",
        "distractorReasons": [
            "@Volatile no permite acceso simultáneo; para exclusión mutua se necesita synchronized. @Volatile solo garantiza visibilidad.",
            null,
            "@Volatile es una anotación de concurrencia de Kotlin; no tiene relación con StateFlow ni con la observabilidad en Compose.",
            "La compresión de datos no es función de @Volatile; es una anotación de visibilidad de memoria entre hilos."
        ]
    },
    {
        "question": "¿Cuál es el rol del Repository en la arquitectura Offline-First?",
        "options": [
            "Gestionar directamente el NavController para navegar entre pantallas de datos.",
            "Renderizar el estado de carga mientras Room inicializa la base de datos en disco.",
            "Compilar las consultas SQL de los DAOs y transformarlas en bytecode optimizado.",
            "Actuar como Single Source of Truth (SSOT) unificando el acceso a Room (local) y Retrofit (remoto) de forma transparente."
        ],
        "correctIndex": 3,
        "feedback": "El Repository es el árbitro centralizado: aísla la lógica de negocio de los detalles de infraestructura, unifica Room y Retrofit, y actúa como SSOT. El comensal (ViewModel) no sabe si el dato viene de la nevera local (Room) o del mercado (Retrofit).",
        "distractorReasons": [
            "El NavController gestiona la navegación; el Repository es exclusivamente un mediador de datos.",
            "El estado de carga se modela con sealed classes en el ViewModel; el Repository no renderiza nada.",
            "La compilación de SQL la hace Room en tiempo de compilación; el Repository coordina el acceso, no compila consultas.",
            null
        ]
    },
    {
        "question": "¿En qué se diferencia Room de Core Data de iOS?",
        "options": [
            "Room usa grafos de objetos configurables; Core Data usa entidades simples como Room.",
            "Core Data valida en tiempo de compilación; Room valida en tiempo de ejecución.",
            "Room es SQL-céntrico, simple y seguro via DAOs y Entidades; Core Data es un motor de grafos de objetos potente pero con elevada curva de aprendizaje.",
            "Room solo funciona con API 36+; Core Data es compatible con todas las versiones de iOS."
        ],
        "correctIndex": 2,
        "feedback": "El instructor compara: Room (Android) es SQL-céntrico, estable desde 2017, simple con DAOs y Entidades, e integra Flow de forma fluida. Core Data (iOS) es un motor de grafos de objetos potente pero battle-tested con alta curva de aprendizaje y código repetitivo.",
        "distractorReasons": [
            "Es al contrario: Core Data usa grafos de objetos configurables; Room usa entidades SQL simples.",
            "Es al contrario: Room valida en compilación (ventaja principal); Core Data tiene su propio sistema de validación en runtime.",
            null,
            "Room está disponible desde API 14+; Core Data existe desde las primeras versiones de iOS. Los requisitos mínimos son incorrectos."
        ]
    },
    {
        "question": "¿Qué característica distingue a SwiftData frente a Core Data según el análisis del instructor?",
        "options": [
            "SwiftData es un enfoque moderno y declarativo (Code-First) sin boilerplate, introducido en iOS 17.",
            "SwiftData tiene mayor rendimiento que Core Data en cargas masivas de datos.",
            "SwiftData es compatible con Android a través de KMP, a diferencia de Core Data.",
            "SwiftData valida las consultas en tiempo de compilación como Room; Core Data solo falla en runtime."
        ],
        "correctIndex": 0,
        "feedback": "El instructor describe SwiftData como moderno y declarativo con enfoque Code-First sin boilerplate, introducido en iOS 17 (2023). Sin embargo, también señala sus limitaciones: aún inmaduro, con problemas de rendimiento en cargas masivas y carencias para compartir información.",
        "distractorReasons": [
            null,
            "El instructor señala que SwiftData TIENE limitaciones de rendimiento en cargas masivas; es una debilidad, no una fortaleza.",
            "SwiftData es exclusivo de iOS/macOS; no es compatible con Android. KMP tiene sus propios mecanismos de persistencia.",
            "Room valida en compilación; SwiftData no tiene esa ventaja explicitada en el material; esta comparación es incorrecta."
        ]
    },
    {
        "question": "En la analogía del instructor, ¿a qué equivale 'gestionar un archivo físico de documentos en papel'?",
        "options": [
            "Al uso de DataStore para persistir preferencias del usuario de forma asíncrona.",
            "Al uso directo de SQLite sin ORM: manipulación manual de registros con riesgo de errores tipográficos.",
            "Al uso de Gson para deserializar JSON usando reflexión dinámica en tiempo de ejecución.",
            "Al uso de SavedStateHandle para recuperar el estado del ViewModel tras Process Death."
        ],
        "correctIndex": 1,
        "feedback": "La analogía del instructor: trabajar directamente con SQLite es como gestionar un archivo físico de documentos en papel: tedioso, manual, propenso a errores tipográficos y sin validación automática. Room es el equivalente moderno y seguro que automatiza ese proceso.",
        "distractorReasons": [
            "DataStore es para preferencias simples clave-valor; no es equivalente al manejo manual de SQL sin ORM.",
            null,
            "Gson y la reflexión son un concepto de serialización de red, no de persistencia local con SQLite.",
            "SavedStateHandle gestiona el estado de la UI ante Process Death; no tiene relación con el manejo de bases de datos."
        ]
    },
    {
        "question": "¿Qué aporta la integración nativa de Room con `Flow` sobre la integración manual con SQLite?",
        "options": [
            "Emite automáticamente actualizaciones a los observadores cada vez que los datos de la tabla cambian, sin código manual.",
            "Permite ejecutar consultas SQL en paralelo en múltiples hilos sin necesidad de synchronized.",
            "Elimina la necesidad de la anotación @Transaction en las operaciones de múltiples tablas.",
            "Convierte automáticamente los resultados de Room en objetos JSON para Retrofit."
        ],
        "correctIndex": 0,
        "feedback": "Con SQLite directo, el desarrollador debe escribir código manual para notificar cambios a los observadores. Con Room + Flow, cuando un DAO tiene un método que retorna Flow, Room notifica automáticamente a todos los colectores cuando los datos de esa tabla cambian.",
        "distractorReasons": [
            null,
            "El paralelismo en SQLite directo requiere manejo manual de locks; Room con Flow no resuelve la concurrencia de escritura.",
            "@Transaction sigue siendo necesario para operaciones complejas de múltiples tablas; Flow no reemplaza esa garantía ACID.",
            "Room no convierte datos a JSON; eso es responsabilidad de los serializadores de Retrofit como Gson, Moshi o Kotlinx."
        ]
    },
    {
        "question": "Comparando la tabla del instructor, ¿cuál es la ventaja de Room sobre SQLite en cuanto a Migraciones?",
        "options": [
            "Room no necesita migraciones porque actualiza el esquema automáticamente sin intervención del desarrollador.",
            "Room usa el sistema de migraciones de Firebase para sincronizar el esquema con el servidor.",
            "Room ofrece migraciones estructuradas y seguras; SQLite directo requiere migraciones manuales y complejas.",
            "SQLite las gestiona automáticamente; Room las requiere de forma manual y compleja."
        ],
        "correctIndex": 2,
        "feedback": "La tabla comparativa del instructor muestra: SQLite nativo = Migraciones 'Manuales y complejas'. ORM (Room) = Migraciones 'Estructuradas y seguras'. Room proporciona el mecanismo Migration{} que Room verifica en tiempo de compilación.",
        "distractorReasons": [
            "Room no actualiza el esquema automáticamente sin intervención; requiere definir migraciones explícitas con Migration{}.",
            "Room no usa Firebase para migraciones; es una librería de persistencia local independiente de cualquier backend.",
            null,
            "Es exactamente al revés según la tabla del instructor."
        ]
    },
    {
        "question": "¿Qué significa que el Repository sea el 'árbitro centralizado' de la verdad única en Offline-First?",
        "options": [
            "Que el Repository bloquea el Hilo Principal hasta que tanto Room como Retrofit confirmen los datos.",
            "Que el Repository reemplaza al ViewModel como única fuente de estado para los Composables.",
            "Que el Repository decide transparentemente si servir datos de Room o de Retrofit según la disponibilidad de red.",
            "Que el Repository tiene prioridad sobre el ViewModel para decidir qué pantalla mostrar al usuario."
        ],
        "correctIndex": 2,
        "feedback": "El instructor usa la analogía del comensal que no sabe si el dato viene de la nevera local (Room) o del mercado (Retrofit). El Repository decide de forma transparente: si hay red, sincroniza; si no hay, sirve los datos locales. El cliente (ViewModel) siempre recibe datos consistentes.",
        "distractorReasons": [
            "Bloquear el Hilo Principal es exactamente lo que se debe evitar; el Repository opera de forma asíncrona con corrutinas.",
            "El Repository provee datos al ViewModel; no reemplaza al ViewModel ni expone estado directamente a los Composables.",
            null,
            "El Repository no decide la navegación; eso es responsabilidad del ViewModel y la UI."
        ]
    },
    {
        "question": "¿Cuáles son los tres componentes principales de la arquitectura Room?",
        "options": [
            "@Composable, @State y @Flow",
            "@Retrofit, @Converter y @Service",
            "@ViewModel, @Repository y @UseCase",
            "@Entity, @Dao y @Database"
        ],
        "correctIndex": 3,
        "feedback": "Room se fundamenta en tres componentes clave: @Entity (define la estructura de las tablas), @Dao (define los métodos de acceso a datos), y @Database (punto central de conexión que coordina los DAOs y la BD subyacente).",
        "distractorReasons": [
            "@Composable, @State y @Flow son conceptos de Jetpack Compose y corrutinas; no son los componentes de Room.",
            "@Retrofit, @Converter y @Service son conceptos de la librería Retrofit para HTTP; no tienen relación con Room.",
            "@ViewModel, @Repository y @UseCase son componentes de la arquitectura MVVM/Clean; no son los componentes de Room.",
            null
        ]
    },
    {
        "question": "¿Qué problema específico resuelve la estrategia Offline-First en dispositivos móviles?",
        "options": [
            "Acelera el tiempo de compilación del proyecto al reducir las dependencias externas de red.",
            "Elimina la necesidad de autenticación del usuario en aplicaciones que requieren acceso a datos sensibles.",
            "La inestabilidad natural de la conectividad móvil: si la red falla, la app sigue funcionando con datos locales.",
            "Reduce el consumo de batería al eliminar completamente las llamadas de red en segundo plano."
        ],
        "correctIndex": 2,
        "feedback": "El instructor explica: la conectividad móvil es inestable por naturaleza (factores de infraestructura y movilidad del usuario). Offline-First resuelve esto haciendo que Room sea el sistema de soporte vital: la app funciona con datos locales aunque la red falle.",
        "distractorReasons": [
            "El tiempo de compilación depende del código y las dependencias; Offline-First no tiene impacto en la compilación.",
            "Offline-First no elimina la autenticación; la seguridad es independiente de la estrategia de persistencia local.",
            null,
            "Offline-First puede aumentar las llamadas de red al sincronizar en background; no las elimina."
        ]
    },
    {
        "question": "¿Qué hace el Double-Checked Locking en el Singleton de AppDatabase?",
        "options": [
            "Verifica dos veces que las migraciones del esquema se aplicaron correctamente antes de abrir la BD.",
            "Realiza dos consultas paralelas al mismo DAO para garantizar la consistencia de los datos retornados.",
            "Verifica si INSTANCE es null antes de synchronized (lectura rápida) y de nuevo dentro (seguridad), evitando crear dos instancias.",
            "Comprueba que tanto @Volatile como @Database estén anotados correctamente antes de compilar."
        ],
        "correctIndex": 2,
        "feedback": "Double-Checked Locking: (1) ¿INSTANCE == null? (lectura rápida sin lock, mayoría de casos no entra), (2) si entra, synchronized{} bloquea, (3) ¿INSTANCE == null de nuevo? (garantía de seguridad dentro del bloque). Evita crear dos instancias si dos hilos llegan simultáneamente.",
        "distractorReasons": [
            "Las migraciones se verifican con Room.databaseBuilder().addMigrations(); no es el propósito del Double-Checked Locking.",
            "Realizar dos consultas paralelas sería un problema de redundancia, no el patrón de creación segura del Singleton.",
            null,
            "@Volatile y @Database son verificados por el compilador; Double-Checked Locking es un patrón de runtime para creación segura."
        ]
    },
    {
        "question": "¿Cuál es la ventaja de Room sobre SQLite en cuanto a 'Seguridad de Tipos' según la tabla comparativa del instructor?",
        "options": [
            "Room ofrece seguridad de tipos estricta y automática; SQLite directo tiene seguridad débil y manual.",
            "SQLite usa el sistema de tipos de Kotlin; Room usa el sistema de tipos de Java para compatibilidad.",
            "Ambos tienen la misma seguridad de tipos porque ambos trabajan sobre el mismo motor SQLite subyacente.",
            "SQLite tiene seguridad de tipos estricta; Room usa tipos dinámicos para mayor flexibilidad."
        ],
        "correctIndex": 0,
        "feedback": "La tabla del instructor muestra: SQLite nativo = Seguridad de Tipos 'Débil / Manual'. ORM (Room) = Seguridad de Tipos 'Estricta / Automática'. Room verifica que los tipos Kotlin correspondan a los tipos SQLite en tiempo de compilación.",
        "distractorReasons": [
            null,
            "Room está escrito para Kotlin primero y es compatible con Java; ambos usan el motor SQLite. Esta distinción es incorrecta.",
            "No tienen la misma seguridad de tipos; Room agrega una capa de verificación que SQLite directo no tiene.",
            "Es exactamente al revés según la tabla del instructor."
        ]
    },
    {
        "question": "¿Qué significa que el Repository 'aísle la lógica de negocio de los detalles físicos de la infraestructura'?",
        "options": [
            "Que Room y Retrofit se ejecutan en Dispatchers físicos diferentes para no compartir hilos.",
            "Que el ViewModel y los Use Cases no necesitan saber si el dato viene de Room, Retrofit o cualquier otra fuente.",
            "Que el Repository compila el código de Room y Retrofit en módulos separados del APK.",
            "Que el Repository aísla las corrutinas del ViewModel de las del DAO para evitar condiciones de carrera."
        ],
        "correctIndex": 1,
        "feedback": "El aislamiento del Repository significa que el ViewModel solo llama a métodos del Repository (como getUser()). No sabe si ese dato viene de Room, una API REST, Firebase, o una caché en memoria. Esto cumple el principio de inversión de dependencias de Clean Architecture.",
        "distractorReasons": [
            "Dispatchers físicos son un concepto de concurrencia; el aislamiento del Repository es un principio de abstracción de datos.",
            null,
            "El Repository no afecta la compilación en módulos separados del APK; eso es una decisión de arquitectura de módulos de Gradle.",
            "Las condiciones de carrera entre DAOs se gestionan con @Transaction y el motor de Room; no es el propósito del Repository."
        ]
    }
];
module.exports = questionsRDA3Tema11;
