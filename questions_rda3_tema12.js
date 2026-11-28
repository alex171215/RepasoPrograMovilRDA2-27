const questionsRDA3Tema12 = [
    {
        "question": "¿Por qué REST + JSON se consolida como el estándar universal para el intercambio de datos en apps móviles?",
        "options": [
            "Porque Google lo exige obligatoriamente en la Play Store a partir de API 36.",
            "Porque es el único protocolo compatible con el sistema de permisos de Android.",
            "Por ser ligero y eficiente para hardware móvil, con amplio soporte en todos los ecosistemas.",
            "Porque Room solo puede sincronizarse con servidores que usen el protocolo REST + JSON."
        ],
        "correctIndex": 2,
        "feedback": "El instructor explica que REST + JSON se consolidó como estándar por ser ligero, eficiente para el hardware móvil de recursos limitados, y de soporte universal en todos los ecosistemas de servidores y clientes. No es un requisito de Play Store ni de Room.",
        "distractorReasons": [
            "Google no impone obligatoriamente REST+JSON para apps en Play Store; existen apps que usan gRPC, WebSockets u otros protocolos.",
            "El sistema de permisos de Android es independiente del protocolo de red que usa una app.",
            null,
            "Room puede sincronizarse con cualquier backend a través del Repository; no está atado al protocolo REST."
        ]
    },
    {
        "question": "¿Qué acción HTTP corresponde al verbo GET?",
        "options": [
            "Leer información del servidor sin modificar el estado del recurso.",
            "Eliminar de forma permanente un recurso específico del servidor.",
            "Reemplazar un recurso existente o crearlo si no existe en el servidor.",
            "Crear un nuevo recurso en el servidor enviando datos en el cuerpo de la solicitud."
        ],
        "correctIndex": 0,
        "feedback": "GET es idempotente: solo lee información del servidor sin modificar su estado. El instructor lo describe como 'mirar a través del panel de vidrio del casillero sin tocar su contenido'. No envía cuerpo en la solicitud.",
        "distractorReasons": [
            null,
            "Eliminar un recurso permanentemente es responsabilidad del verbo DELETE, no GET.",
            "Reemplazar o crear un recurso es responsabilidad del verbo PUT, no GET.",
            "Crear un nuevo recurso enviando datos en el cuerpo es responsabilidad del verbo POST, no GET."
        ]
    },
    {
        "question": "¿Qué verbo HTTP se usa para reemplazar un recurso existente o crearlo si no existe?",
        "options": [
            "POST",
            "PUT",
            "DELETE",
            "GET"
        ],
        "correctIndex": 1,
        "feedback": "PUT reemplaza el recurso existente en su totalidad (o lo crea si no existe). Es idempotente: múltiples peticiones PUT idénticas producen el mismo resultado. Se diferencia de POST en que POST siempre crea un recurso nuevo.",
        "distractorReasons": [
            "POST crea un NUEVO recurso; no reemplaza uno existente. Múltiples POST crean múltiples recursos.",
            null,
            "DELETE elimina el recurso permanentemente; no lo reemplaza ni crea.",
            "GET solo lee el recurso; no lo modifica ni crea."
        ]
    },
    {
        "question": "¿Qué es Retrofit en el ecosistema Android?",
        "options": [
            "El Dispatcher especializado de Kotlin que ejecuta las llamadas de red en hilos secundarios.",
            "Un cliente HTTP declarativo que transforma interfaces anotadas de Kotlin en llamadas HTTP reales.",
            "Una librería de serialización JSON que convierte objetos Kotlin a formato de texto plano.",
            "Una base de datos remota similar a Room pero sincronizada automáticamente con el servidor."
        ],
        "correctIndex": 1,
        "feedback": "Retrofit es un cliente HTTP declarativo: el desarrollador define una interface con anotaciones (@GET, @POST, etc.) y Retrofit genera automáticamente el código ejecutable asíncrono para hacer las peticiones HTTP reales. Elimina el boilerplate de las llamadas de red manuales.",
        "distractorReasons": [
            "Dispatchers.IO es el contexto de corrutinas para operaciones de red; Retrofit es la librería, no el Dispatcher.",
            null,
            "La serialización JSON es responsabilidad de Gson, Moshi o Kotlinx; Retrofit los usa como convertidores pero no es él mismo un serializador.",
            "Retrofit no es una base de datos; es un cliente HTTP. Room es el ORM local; Retrofit maneja la comunicación de red."
        ]
    },
    {
        "question": "¿Qué información proporciona `Response<T>` en Retrofit?",
        "options": [
            "El tiempo que tardó la petición en completarse y el tamaño en bytes del payload.",
            "Metainformación sobre la respuesta: código de estado HTTP, cabeceras y el cuerpo tipado.",
            "Solo el cuerpo deserializado del JSON de la respuesta.",
            "La instancia del OkHttpClient que ejecutó físicamente la petición de red."
        ],
        "correctIndex": 1,
        "feedback": "Response<T> proporciona metainformación completa: el cuerpo tipado (body()), el código de estado HTTP (200, 404, etc.), las cabeceras de la respuesta, y métodos como isSuccessful() para distinguir respuestas exitosas de errores. Permite manejo detallado de cada caso.",
        "distractorReasons": [
            "El tiempo de ejecución y el tamaño en bytes son métricas que se obtienen con interceptores de OkHttp, no de Response<T>.",
            null,
            "Response<T> proporciona más que solo el cuerpo; incluye código HTTP y cabeceras, que son esenciales para el manejo de errores.",
            "La instancia de OkHttpClient se obtiene del builder de Retrofit; Response<T> es el objeto de respuesta, no el cliente."
        ]
    },
    {
        "question": "¿Por qué Gson es considerado peligroso para apps Kotlin según el instructor?",
        "options": [
            "Porque ignora las reglas de nulidad de Kotlin de forma silenciosa, pudiendo asignar null a campos non-null.",
            "Porque Google lo deprecó en API 36 y su uso genera advertencias de compilación en K2.",
            "Porque no es compatible con las corrutinas suspend de Kotlin y requiere callbacks de Java.",
            "Porque es más lento que Moshi y aumenta significativamente el tamaño del APK."
        ],
        "correctIndex": 0,
        "feedback": "El instructor señala Gson como crítico: usa reflexión dinámica en tiempo de ejecución e ignora el sistema de tipos de Kotlin. Puede asignar null a un campo declarado como non-null (String en vez de String?) sin que el compilador lo detecte, causando crashes en producción.",
        "distractorReasons": [
            null,
            "Google no ha deprecado Gson oficialmente en API 36; sigue siendo usable aunque no recomendado por la comunidad de Kotlin.",
            "Gson puede usarse con corrutinas a través de un adaptador de Retrofit; la incompatibilidad con suspend no es el problema principal.",
            "El rendimiento y el tamaño del APK son desventajas secundarias de Gson; el problema CRÍTICO señalado es la violación de null-safety."
        ]
    },
    {
        "question": "¿En qué se diferencia Moshi de Gson en su enfoque de serialización?",
        "options": [
            "Moshi usa reflexión dinámica; Gson usa generación de código en tiempo de compilación.",
            "Moshi es una librería de Google; Gson es de JetBrains, el creador de Kotlin.",
            "Moshi usa generación de código (Codegen) en compilación, valida constructores y respeta la nulidad de Kotlin.",
            "Moshi solo soporta JSON; Gson soporta JSON, XML y YAML simultáneamente."
        ],
        "correctIndex": 2,
        "feedback": "Moshi usa Codegen (generación de código en tiempo de compilación) en lugar de reflexión. Valida los constructores y respeta las reglas de nulidad nativas de Kotlin, siendo más rápido y seguro que Gson. Es la alternativa recomendada cuando no se usa Kotlinx Serialization.",
        "distractorReasons": [
            "Es exactamente al revés: Gson usa reflexión; Moshi usa Codegen. Esta afirmación invierte completamente ambas características.",
            "Gson es de Google; Moshi es de Square (creadores de Retrofit y OkHttp). JetBrains creó Kotlin, no Gson.",
            null,
            "Gson solo soporta JSON; no soporta XML ni YAML de forma nativa. Esta afirmación es incorrecta."
        ]
    },
    {
        "question": "¿Cuál es la ventaja principal de Kotlinx Serialization sobre Gson y Moshi?",
        "options": [
            "Es más lento que Gson pero produce un APK de menor tamaño al usar reflexión optimizada.",
            "Es la única librería compatible con Retrofit; Gson y Moshi requieren OkHttp directamente.",
            "Genera automáticamente las interfaces de Retrofit sin necesidad de anotaciones adicionales.",
            "Está integrado directamente al compilador de Kotlin y soporta Kotlin Multiplatform (KMP)."
        ],
        "correctIndex": 3,
        "feedback": "Kotlinx Serialization es un plugin del compilador de Kotlin: se integra directamente en la compilación, tiene rendimiento máximo sin reflexión, valida la nulidad de Kotlin nativamente, y es compatible con Kotlin Multiplatform. Es la opción más idiomática para proyectos KMP.",
        "distractorReasons": [
            "Kotlinx Serialization es más rápido que Gson (no más lento) porque no usa reflexión; esta afirmación invierte las características.",
            "Las tres librerías (Gson, Moshi, Kotlinx) son compatibles con Retrofit como convertidores; ninguna requiere OkHttp directamente.",
            "Ninguna librería de serialización genera interfaces de Retrofit; esas interfaces las escribe el desarrollador.",
            null
        ]
    },
    {
        "question": "¿Qué modelo de estados de red propone el instructor usando `sealed class`?",
        "options": [
            "Una jerarquía sellada con estados Loading, Success(data) y Error para manejo exhaustivo con `when`.",
            "Un StateFlow con tres valores posibles: 0 (cargando), 1 (éxito) y -1 (error).",
            "Un enum con valores SUCCESS, FAILURE y PENDING para representar los tres estados de red.",
            "Una clase abstracta con métodos onLoading(), onSuccess() y onError() para polimorfismo."
        ],
        "correctIndex": 0,
        "feedback": "El instructor propone modelar los estados de red como una sealed class con: Loading (estado inicial/transición), Success(data) (recurso obtenido con el DTO), y Error (jerarquía cerrada: Servidor 4xx/5xx, Sin Conexión, Error Inesperado). El bloque `when` garantiza manejo exhaustivo.",
        "distractorReasons": [
            null,
            "Un StateFlow de enteros no es type-safe ni expresivo; no puede contener datos del recurso exitoso.",
            "Un enum puede representar estados cerrados pero no puede contener datos en cada estado; una sealed class sí puede (ej: Success(data: T)).",
            "Una clase abstracta con métodos no garantiza exhaustividad como una sealed class; el `when` no sería exhaustivo sin `else`."
        ]
    },
    {
        "question": "¿Qué problema específico resuelve el patrón `safeApiCall`?",
        "options": [
            "Centraliza la lógica de red eliminando try-catch repetitivos y clasificando los errores en tipos de datos concretos.",
            "Encripta las peticiones HTTP usando el sistema de cifrado nativo de Android.",
            "Gestiona los reintentos automáticos de las peticiones fallidas usando backoff exponencial.",
            "Convierte automáticamente las excepciones de red en objetos Kotlin usando reflexión."
        ],
        "correctIndex": 0,
        "feedback": "safeApiCall resuelve tres problemas: (1) captura IOExceptions (fallos de conectividad física), (2) clasifica los errores HTTP (4xx/5xx) en tipos de datos concretos, y (3) evita duplicar bloques try-catch en cada llamada de red. Centraliza toda la lógica de manejo de errores de red.",
        "distractorReasons": [
            null,
            "El cifrado de peticiones HTTP es responsabilidad de HTTPS/TLS en la capa de transporte; safeApiCall no cifra nada.",
            "Los reintentos automáticos con backoff son responsabilidad de OkHttp o de lógica personalizada; safeApiCall no los gestiona.",
            "safeApiCall usa try-catch dentro de su implementación; no usa reflexión para convertir excepciones."
        ]
    },
    {
        "question": "¿Por qué se usa `viewModelScope + Dispatchers.IO` para las llamadas a Retrofit?",
        "options": [
            "Porque Dispatchers.IO tiene acceso especial a la memoria caché de OkHttp en el sistema de archivos.",
            "Para ejecutar las peticiones HTTP en un hilo secundario sin bloquear la UI y cancelarlas si el ViewModel se destruye.",
            "Porque Retrofit exige que todas sus llamadas se hagan desde Dispatchers.IO para funcionar correctamente.",
            "Para que el StateFlow del ViewModel se actualice automáticamente en el hilo de Dispatchers.IO."
        ],
        "correctIndex": 1,
        "feedback": "viewModelScope garantiza que las corrutinas se cancelen cuando el ViewModel se destruye. Dispatchers.IO ejecuta la petición HTTP en un hilo secundario optimizado para I/O, sin bloquear el Hilo Principal. Juntos evitan ANR y memory leaks en las llamadas de red.",
        "distractorReasons": [
            "Dispatchers.IO no tiene acceso especial a la caché de OkHttp; la caché opera a nivel de HTTP en OkHttpClient.",
            null,
            "Retrofit puede llamarse desde cualquier contexto de corrutina; no exige exclusivamente Dispatchers.IO. Es una buena práctica, no un requisito.",
            "El StateFlow se actualiza en el hilo que llama a _uiState.value = ...; Dispatchers.IO no hace eso automático."
        ]
    },
    {
        "question": "¿Cómo usa la arquitectura Offline-First la red según el instructor?",
        "options": [
            "Como canal asíncrono de actualización: la app sirve datos locales (Room) mientras sincroniza en background.",
            "Como canal síncrono principal que bloquea la UI hasta que los datos del servidor lleguen.",
            "Como canal de autenticación que valida el token antes de permitir el acceso a Room.",
            "Como canal de respaldo que se activa solo cuando Room devuelve una lista vacía."
        ],
        "correctIndex": 0,
        "feedback": "El instructor define: en Offline-First, la arquitectura usa la red como canal asíncrono de actualización. La app sirve siempre los datos locales de Room (respuesta inmediata), mientras Retrofit sincroniza en background con el servidor. El usuario no espera la red para ver datos.",
        "distractorReasons": [
            null,
            "Un canal síncrono que bloquea la UI es exactamente el antipatrón que Offline-First evita (causaría ANR).",
            "La autenticación es un proceso separado; no es el rol de la red en la estrategia Offline-First.",
            "Offline-First sirve datos locales siempre que existan, no solo cuando Room devuelve una lista vacía."
        ]
    },
    {
        "question": "¿Cuál es la diferencia técnica entre POST y PUT en REST?",
        "options": [
            "POST es idempotente; PUT no lo es.",
            "POST modifica parcialmente un recurso; PUT elimina el recurso y lo recrea.",
            "POST siempre crea un recurso nuevo; PUT reemplaza el recurso existente en su totalidad.",
            "POST y PUT son equivalentes; la diferencia es solo de convención entre frameworks."
        ],
        "correctIndex": 2,
        "feedback": "POST crea un nuevo recurso y no es idempotente (múltiples POST crean múltiples recursos). PUT reemplaza el recurso existente en su totalidad (o lo crea si no existe) y es idempotente (múltiples PUT producen el mismo resultado).",
        "distractorReasons": [
            "Es al contrario: PUT es idempotente; POST no lo es. Enviar la misma petición PUT varias veces produce el mismo resultado.",
            "La modificación parcial corresponde al verbo PATCH (no cubierto en el material); PUT reemplaza el recurso completo.",
            null,
            "POST y PUT tienen semánticas fundamentalmente distintas; no son equivalentes ni intercambiables según el estándar REST."
        ]
    },
    {
        "question": "¿Qué hace Kotlinx Serialization que lo convierte en el más idiomático para Kotlin?",
        "options": [
            "Es el único serializador compatible con corrutinas y el modificador suspend de Kotlin.",
            "Funciona como plugin del compilador, sin reflexión en runtime, con soporte total para KMP.",
            "Convierte automáticamente los tipos Java a tipos Kotlin nullable durante la deserialización.",
            "Genera automáticamente las interfaces Retrofit sin que el desarrollador escriba anotaciones."
        ],
        "correctIndex": 1,
        "feedback": "Kotlinx Serialization es el más idiomático: funciona como un plugin del compilador (no biblioteca en runtime), genera código en compilación sin reflexión, tiene rendimiento máximo, respeta la nulidad de Kotlin nativa, y es la única opción con soporte total para Kotlin Multiplatform.",
        "distractorReasons": [
            "Gson, Moshi y Kotlinx son todos compatibles con corrutinas a través de adaptadores de Retrofit; esta no es una ventaja exclusiva.",
            null,
            "Gson y Moshi también pueden convertir tipos Java/Kotlin; Kotlinx lo hace nativamente pero esto no es su ventaja diferenciadora.",
            "Las interfaces de Retrofit las escribe el desarrollador; ningún serializador las genera automáticamente."
        ]
    },
    {
        "question": "En el contexto de la serialización JSON, ¿qué significa que Gson use 'reflexión dinámica'?",
        "options": [
            "Que analiza el JSON de entrada y genera automáticamente las clases Kotlin necesarias.",
            "Que refleja los datos del servidor en Room sin necesidad de un Repository intermedio.",
            "Que duplica los objetos Kotlin en memoria para garantizar la inmutabilidad durante la deserialización.",
            "Que usa el sistema de reflexión de la JVM en tiempo de ejecución para inspeccionar y manipular las propiedades de las clases."
        ],
        "correctIndex": 3,
        "feedback": "Gson usa reflexión JVM en tiempo de ejecución: inspecciona los campos de la clase dinámicamente durante la ejecución (no en compilación). Esto es lento (alto consumo de CPU), y lo que provoca que ignore las anotaciones de nulidad de Kotlin.",
        "distractorReasons": [
            "Gson no genera clases automáticamente; requiere que el desarrollador defina las clases de datos antes de deserializar.",
            "Gson no interactúa con Room ni con el Repository; es una librería de serialización JSON independiente.",
            "La reflexión de Gson no duplica objetos en memoria; inspecciona las propiedades existentes en tiempo de ejecución.",
            null
        ]
    },
    {
        "question": "¿Qué representa el estado `Loading` en la sealed class de estados de red?",
        "options": [
            "El estado inicial o de transición mientras la app espera la respuesta del servidor.",
            "Un error de conectividad donde el servidor tardó demasiado en responder (timeout).",
            "El estado donde Room está cargando los datos locales mientras Retrofit sincroniza.",
            "El estado donde Retrofit está reintentando la petición automáticamente."
        ],
        "correctIndex": 0,
        "feedback": "El instructor define Loading como el estado inicial o de transición (buffer) mientras se espera la respuesta del servidor. La UI muestra un indicador de carga en este estado. Es el estado por defecto antes de que llegue cualquier respuesta.",
        "distractorReasons": [
            null,
            "El timeout es un tipo de Error en la jerarquía sellada (Error Inesperado); no es Loading.",
            "El estado donde Room carga datos locales es un detalle de implementación del Repository, no del estado de red sellado.",
            "Los reintentos automáticos son un mecanismo interno de OkHttp; no hay un estado Loading específico para reintentos."
        ]
    },
    {
        "question": "¿Qué ventaja tiene modelar los estados de red con `sealed class` sobre hacerlo con múltiples `Boolean`?",
        "options": [
            "Las sealed classes se serializan automáticamente con Gson sin anotaciones adicionales.",
            "Las sealed classes permiten que el StateFlow emita múltiples estados simultáneamente.",
            "Las sealed classes consumen menos memoria RAM que múltiples variables Boolean.",
            "El bloque `when` sobre una sealed class es exhaustivo: el compilador obliga a manejar todos los casos posibles."
        ],
        "correctIndex": 3,
        "feedback": "El instructor explica: las sealed classes imponen una jerarquía cerrada. Cuando se usa `when` con una sealed class (sin `else`), el compilador garantiza exhaustividad: si se agrega un nuevo estado (ej: Timeout), el compilador obliga a manejarlo en todos los `when` del proyecto.",
        "distractorReasons": [
            "Las sealed classes no se serializan automáticamente con Gson; requieren adaptadores personalizados o polimorfismo de Gson.",
            "StateFlow emite un valor a la vez; la sealed class define los tipos posibles, no hace que StateFlow emita simultáneamente.",
            "El consumo de memoria no es la ventaja principal; la exhaustividad del compilador es el beneficio arquitectónico clave.",
            null
        ]
    },
    {
        "question": "¿Cómo define el instructor el rol de Retrofit como 'cliente HTTP declarativo'?",
        "options": [
            "El desarrollador define interfaces Kotlin con anotaciones; Retrofit genera el código ejecutable HTTP automáticamente.",
            "Retrofit descarga el JSON del servidor y lo almacena directamente en Room sin intervención del Repository.",
            "Retrofit genera el servidor REST automáticamente basándose en las interfaces Kotlin definidas.",
            "El desarrollador escribe el código imperativo de las peticiones HTTP; Retrofit las ejecuta en paralelo."
        ],
        "correctIndex": 0,
        "feedback": "Declarativo en Retrofit significa: el desarrollador DECLARA lo que quiere (una interface con @GET(\"/users\"), @POST, etc.) y Retrofit genera TODO el código ejecutable HTTP necesario. El desarrollador no escribe el código de red; lo declara.",
        "distractorReasons": [
            null,
            "Retrofit retorna Response<T>; es el Repository quien decide si guardar en Room. Retrofit no interactúa directamente con Room.",
            "Retrofit es un cliente HTTP (lado del cliente Android); no genera servidores REST. Los servidores se crean en el backend.",
            "El código imperativo de red (peticiones manuales con HttpURLConnection) es exactamente lo que Retrofit elimina; esta afirmación invierte el concepto."
        ]
    },
    {
        "question": "¿Cuál es el orden correcto en la arquitectura Offline-First cuando llega una petición de datos?",
        "options": [
            "ViewModel → Retrofit → JSON → Gson → Room → StateFlow → UI.",
            "UI → NavController → Repository → Dispatchers.IO → Retrofit → UI.",
            "Retrofit → Repository → Room → ViewModel → UI.",
            "UI → ViewModel → Repository → Room (sirve inmediato) + Retrofit (sincroniza en background) → ViewModel → UI."
        ],
        "correctIndex": 3,
        "feedback": "El flujo Offline-First: La UI solicita datos al ViewModel, el ViewModel llama al Repository, el Repository sirve inmediatamente los datos de Room (respuesta local rápida) y paralelamente Retrofit sincroniza con el servidor en background. Los nuevos datos actualizan Room, que notifica via Flow al ViewModel, que actualiza la UI.",
        "distractorReasons": [
            "Este flujo mezcla capas incorrectamente: Gson está entre Retrofit y Room, el ViewModel no debería llamar directamente a Retrofit.",
            "El NavController gestiona navegación, no el flujo de datos; incluirlo en el flujo de datos es incorrecto.",
            "Este flujo omite al ViewModel y empieza por Retrofit en lugar de Room; no describe la estrategia Offline-First correctamente.",
            null
        ]
    },
    {
        "question": "¿Qué problema específico resuelve `Response<T>` de Retrofit frente a retornar directamente el objeto `T`?",
        "options": [
            "Garantiza que el objeto T sea inmutable y thread-safe para usarse en el StateFlow del ViewModel.",
            "Permite que Retrofit serialize automáticamente el objeto T a JSON para almacenarlo en Room.",
            "Evita que el compilador marque la función del DAO como suspend innecesariamente.",
            "Proporciona los metadatos HTTP (código de estado, cabeceras) necesarios para distinguir éxitos de errores."
        ],
        "correctIndex": 3,
        "feedback": "Si se retorna T directamente, solo se obtiene el cuerpo si fue exitoso. Response<T> proporciona isSuccessful() (código 2xx), code() (200, 404, 500...), headers(), y body(). Esto permite construir la lógica del safeApiCall distinguiendo éxitos de los distintos tipos de error.",
        "distractorReasons": [
            "Response<T> no garantiza inmutabilidad; la inmutabilidad de los datos en StateFlow depende de cómo se diseñan las clases de datos.",
            "Response<T> no serializa nada a Room; eso es responsabilidad del Repository y el convertidor de Retrofit.",
            "Response<T> es independiente de las anotaciones del DAO de Room; no afecta el modificador suspend.",
            null
        ]
    },
    {
        "question": "¿Por qué el instructor señala que la arquitectura Repository + States Sellados produce apps 'robustas y predecibles'?",
        "options": [
            "Porque eliminan completamente la necesidad de probar la app manualmente antes de publicarla.",
            "Porque el Repository garantiza SSOT de datos y las sealed classes garantizan manejo exhaustivo de todos los estados posibles.",
            "Porque Retrofit y Room sincronizan automáticamente sin necesidad de código adicional del desarrollador.",
            "Porque el compilador K2 optimiza las sealed classes en bytecode de rendimiento máximo para dispositivos móviles."
        ],
        "correctIndex": 1,
        "feedback": "La síntesis del instructor: Repository + States Sellados = apps robustas y predecibles. El Repository garantiza SSOT (los datos vienen de una única fuente controlada) y las sealed classes garantizan exhaustividad (el compilador obliga a manejar cada estado), eliminando estados ilegales e inconsistentes.",
        "distractorReasons": [
            "El testing manual sigue siendo necesario; estas arquitecturas ayudan, pero no eliminan la necesidad de pruebas.",
            null,
            "Room y Retrofit no sincronizan automáticamente; el Repository y la lógica de negocio definen cuándo y cómo sincronizar.",
            "K2 optimiza el bytecode de Kotlin en general; no es una optimización específica de sealed classes para móviles."
        ]
    }
];
module.exports = questionsRDA3Tema12;
