const questionsRDA3Tema12 = [
    {
        "question": "¿Por qué el instructor afirma que REST + JSON se ha consolidado como el 'estándar universal' para el intercambio de datos en aplicaciones móviles modernas?",
        "options": [
            "Porque REST y JSON son los únicos formatos que el compilador K2 de Kotlin puede procesar nativa y automáticamente sin librerías externas, siendo parte del SDK de Android desde la API 21.",
            "Porque REST usa verbos HTTP estandarizados y JSON es un formato de texto ligero y eficiente, siendo ambos independientes de la plataforma y ampliamente soportados, haciéndolos ideales para el hardware limitado de los dispositivos móviles.",
            "Porque Google Play requiere que todas las apps Android usen exclusivamente REST y JSON para la comunicación de red; otros protocolos como GraphQL o gRPC están prohibidos en la política de publicación de la tienda.",
            "Porque REST y JSON son protocolos desarrollados específicamente por Google para Android, con optimizaciones especiales en el kernel Linux subyacente del sistema operativo para reducir la latencia de red en dispositivos móviles."
        ],
        "correctIndex": 1,
        "feedback": "El instructor define: 'REST + JSON se ha consolidado como el estándar universal para el intercambio de datos ligero y eficiente en hardware móvil.' Las razones son: REST usa HTTP (ubicuo, soportado en cualquier servidor), verbos semánticos (GET/POST/PUT/DELETE), arquitectura sin estado. JSON es texto legible, compacto, y todos los lenguajes lo soportan. Juntos, forman el lenguaje común de la web moderna.",
        "distractorReasons": [
            "El compilador K2 de Kotlin no procesa REST ni JSON de forma nativa; se necesitan librerías como Retrofit (HTTP) y Moshi/Kotlinx Serialization (JSON). REST y JSON no son parte del SDK de Android.",
            null,
            "Google Play no prohíbe otros protocolos como GraphQL o gRPC; muchas apps comerciales usan estos protocolos. La elección de protocolo es una decisión arquitectónica del equipo de desarrollo, no una política de la tienda.",
            "REST (Representational State Transfer) fue definido por Roy Fielding en 2000 en su tesis doctoral, no por Google. JSON fue creado por Douglas Crockford. Ninguno de los dos fue desarrollado específicamente para Android."
        ]
    },
    {
        "question": "¿Cuál es la diferencia semántica exacta entre los verbos HTTP GET y POST, y qué los hace adecuados para operaciones completamente distintas?",
        "options": [
            "GET envía datos cifrados al servidor usando el cuerpo de la petición HTTP y POST los recupera en texto plano desde la URL del recurso, siendo GET más seguro para información sensible como contraseñas.",
            "GET lee información del servidor SIN modificar el estado del recurso (operación idempotente y segura). POST crea un NUEVO recurso en el servidor enviando los datos en el CUERPO de la petición (no idempotente; múltiples llamadas crean múltiples recursos).",
            "GET y POST son intercambiables para cualquier operación de datos; la diferencia es solo de convención histórica. Los frameworks modernos como Retrofit pueden usar GET para crear datos y POST para leerlos sin ningún problema técnico.",
            "GET requiere autenticación OAuth 2.0 obligatoria en todas las llamadas de red, mientras POST puede realizarse sin autenticación para recursos públicos de lectura en las APIs REST de Android modernas."
        ],
        "correctIndex": 1,
        "feedback": "El instructor define con precisión: 'GET: leer información del servidor sin modificar el estado del recurso.' y 'POST: crear un nuevo recurso en el servidor enviando datos en el cuerpo.' GET es idempotente (múltiples llamadas idénticas dan el mismo resultado) y no tiene cuerpo. POST no es idempotente (múltiples POSTs crean múltiples recursos) y lleva datos en el body. Esta distinción semántica es fundamental en diseño de APIs REST.",
        "distractorReasons": [
            "GET no envía datos en el cuerpo ni cifra datos; GET lleva parámetros en la URL (query params). POST lleva datos en el cuerpo. La seguridad de GET vs POST no es inherente al verbo sino al uso de HTTPS para ambos.",
            null,
            "GET y POST no son intercambiables; violar su semántica rompe los principios REST y puede causar efectos no deseados (como crear recursos con GET, que debe ser una operación de solo lectura). Retrofit sí permite usarlos incorrectamente, pero es mala práctica.",
            "OAuth 2.0 no es obligatorio para GET; muchas APIs tienen endpoints públicos con GET sin autenticación. La autenticación es independiente del verbo HTTP utilizado."
        ]
    },
    {
        "question": "La analogía que usa el instructor para el verbo HTTP GET es 'mirar a través del panel de vidrio del casillero sin tocar su contenido'. ¿Qué propiedad técnica específica de GET captura esta imagen?",
        "options": [
            "Captura que GET solo funciona para objetos de tipo primitivo (String, Int, Boolean) y no puede recuperar objetos complejos como listas o DTOs anidados desde el servidor REST.",
            "Captura la propiedad de que GET es una operación de SOLO LECTURA que no modifica ni el estado del recurso en el servidor ni ningún dato secundario, siendo equivalente a 'leer sin tocar': consultas repetidas producen el mismo resultado sin efectos colaterales.",
            "Captura que GET solo puede visualizar metadatos (nombre del archivo, fecha de creación) del recurso pero no puede acceder a su contenido completo, requiriendo POST para recuperar el payload completo.",
            "Captura que GET requiere que el servidor tenga un panel de vidrio (certificado SSL/TLS válido) para que el cliente Android pueda verificar la identidad del servidor antes de realizar la consulta de datos."
        ],
        "correctIndex": 1,
        "feedback": "El panel de vidrio captura perfectamente la idempotencia y la seguridad de GET: puedes mirar (leer datos) tantas veces como quieras sin que el contenido del casillero cambie. No tocas, no modificas, no creas. Igual con GET: múltiples llamadas idénticas a GET /tareas retornan la misma lista sin crear, modificar ni eliminar ningún recurso. Esta propiedad es 'segura' (safe) e 'idempotente' en la terminología REST.",
        "distractorReasons": [
            "GET puede recuperar cualquier tipo de dato JSON (primitivos, objetos complejos, arrays de DTOs); no existe ninguna limitación de tipo. La analogía no tiene relación con los tipos de datos retornados.",
            null,
            "GET puede recuperar el contenido completo del recurso (body completo); no está limitado a metadatos. La analogía del panel de vidrio captura la NO MODIFICACIÓN del recurso, no una limitación de acceso al contenido.",
            "SSL/TLS (el candado en HTTPS) es una capa de seguridad independiente del verbo HTTP utilizado. La analogía del panel de vidrio no tiene relación con certificados de servidor; captura la idempotencia y la operación de solo lectura."
        ]
    },
    {
        "question": "¿Cuál es la diferencia semántica entre los verbos HTTP PUT y DELETE, y qué característica los distingue de POST?",
        "options": [
            "PUT actualiza parcialmente un recurso existente modificando solo los campos enviados (patch parcial), mientras DELETE desactiva temporalmente el recurso sin eliminarlo físicamente del servidor.",
            "PUT reemplaza un recurso existente en su totalidad (o lo crea si no existe), siendo idempotente. DELETE elimina de forma permanente un recurso específico del servidor, también idempotente. Ambos difieren de POST en que son idempotentes: múltiples llamadas idénticas producen el mismo resultado.",
            "PUT es equivalente semánticamente a POST pero con la diferencia de que requiere autenticación JWT obligatoria, mientras DELETE es el único verbo que no requiere cuerpo en la petición HTTP para identificar el recurso.",
            "PUT y DELETE son verbos obsoletos en la especificación REST moderna (HTTP/3); las APIs REST actuales usan exclusivamente GET y POST con parámetros especiales para distinguir entre operaciones de creación, actualización y eliminación."
        ],
        "correctIndex": 1,
        "feedback": "El instructor define: 'PUT: reemplazar un recurso existente o crearlo si no existe.' 'DELETE: eliminar de forma permanente un recurso específico del servidor.' La clave de ambos es la IDEMPOTENCIA: PUT /tareas/5 con el mismo body varias veces siempre deja el recurso en el mismo estado final. DELETE /tareas/5 varias veces tiene el mismo resultado (el recurso ya no existe). POST no es idempotente (crea múltiples recursos).",
        "distractorReasons": [
            "La actualización parcial (solo algunos campos) es responsabilidad del verbo PATCH (no PUT). PUT reemplaza el recurso completo. DELETE sí elimina permanentemente (no desactiva temporalmente); para desactivación temporal se usaría un campo status.",
            null,
            "JWT es un estándar de autenticación que puede usarse con cualquier verbo HTTP; no es obligatorio ni exclusivo de PUT. DELETE sí puede llevar un body (aunque es poco común); el recurso a eliminar generalmente se identifica en la URL.",
            "PUT y DELETE son parte activa y fundamental de HTTP/1.1, HTTP/2 y HTTP/3; no están obsoletos. Las APIs REST modernas y bien diseñadas los utilizan ampliamente. Esta afirmación es técnicamente incorrecta."
        ]
    },
    {
        "question": "¿Qué es Retrofit en el ecosistema Android y cómo transforma las interfaces de Kotlin anotadas en llamadas HTTP reales?",
        "options": [
            "Retrofit es el nombre del compilador de SQL de Room que transforma las anotaciones @Query de los DAOs en sentencias SQL optimizadas para SQLite antes de generar el bytecode de la aplicación.",
            "Retrofit es un cliente HTTP declarativo que actúa como estándar industrial en Android: el desarrollador define una interfaz Kotlin con métodos anotados (@GET, @POST, etc.), y Retrofit genera en tiempo de ejecución (mediante Proxies de Java) el código ejecutable asíncrono que realiza las llamadas HTTP reales.",
            "Retrofit es una herramienta de línea de comandos de Google que convierte los archivos JSON de respuesta de la API en clases de datos Kotlin (@Serializable) listas para usar sin necesidad de deserialización adicional.",
            "Retrofit es el sistema de caché HTTP del OkHttp que almacena las respuestas de red en disco durante 24 horas para implementar automáticamente la estrategia Offline-First sin necesidad de Room Database."
        ],
        "correctIndex": 1,
        "feedback": "El instructor define Retrofit como 'cliente HTTP declarativo que transforma interfaces anotadas directamente en código ejecutable asíncrono'. El flujo es: (1) Desarrollador define interfaz con métodos anotados (@GET('/tasks'), @Body, etc.). (2) Retrofit.create(InterfazApi::class.java) usa Proxies de Java para generar una implementación en tiempo de ejecución. (3) El método anotado se convierte en una llamada HTTP real cuando se invoca.",
        "distractorReasons": [
            "El compilador de consultas de Room es el procesador de anotaciones (KSP/KAPT); Retrofit es una librería completamente diferente para HTTP. No tiene ninguna relación con Room ni con SQLite.",
            null,
            "No existe una herramienta de línea de comandos de Google llamada Retrofit; Retrofit es una librería de Square (Jake Wharton). La generación de clases Kotlin desde JSON se hace con herramientas como 'JSON to Kotlin class' o mediante Kotlinx Serialization.",
            "La caché HTTP es una funcionalidad de OkHttp (en el que Retrofit se basa), pero Retrofit como tal es el cliente HTTP declarativo, no el sistema de caché. La estrategia Offline-First requiere Room; la caché HTTP de OkHttp es limitada para ese propósito."
        ]
    },
    {
        "question": "¿Qué información específica proporciona el objeto Response<T> de Retrofit y por qué es más útil que recibir directamente el objeto T deserializado?",
        "options": [
            "Response<T> proporciona únicamente el código de estado HTTP (200, 404, 500) y el objeto T, siendo equivalente a un Pair<Int, T> que simplifica el manejo de respuestas con una estructura mínima.",
            "Response<T> envuelve el objeto deserializado T proporcionando metainformación completa: código de estado HTTP (isSuccessful, code()), cabeceras de respuesta (headers()), el cuerpo de error (errorBody()) para respuestas 4xx/5xx, y el body() con el DTO. Esto permite clasificar errores de forma precisa.",
            "Response<T> es el objeto que Retrofit usa internamente para serializar las solicitudes HTTP salientes; no está disponible para el desarrollador y es gestionado automáticamente por el interceptor de OkHttp.",
            "Response<T> es idéntico al objeto Result<T> de Kotlin estándar; Retrofit simplemente renombra Result como Response para seguir la convención de nomenclatura de las APIs REST en el ecosistema Android."
        ],
        "correctIndex": 1,
        "feedback": "El instructor define Response<T> como el objeto que 'proporciona metainformación sobre códigos de estado y cabeceras.' Comparado con recibir T directamente: (1) response.isSuccessful() verifica si el código es 2xx. (2) response.code() da el código exacto (200, 201, 404, 500). (3) response.body() da el T deserializado (solo si isSuccessful). (4) response.errorBody() da el cuerpo del error (4xx/5xx). Esta información es esencial para clasificar errores correctamente.",
        "distractorReasons": [
            "Response<T> proporciona mucho más que solo el código y el objeto; también incluye cabeceras, cuerpo de error, y métodos de conveniencia (isSuccessful). Describirlo como simple Pair<Int, T> subestima significativamente su funcionalidad.",
            null,
            "Response<T> es completamente accesible para el desarrollador; es el tipo de retorno que se declara en la interfaz de la API (fun getTasks(): Response<List<Task>>). Es una clase pública de Retrofit, no una implementación interna.",
            "Response<T> de Retrofit no es idéntico a Result<T> de Kotlin estándar; Result tiene solo Success y Failure. Response<T> tiene toda la información HTTP (código, cabeceras, body, errorBody), siendo mucho más rico en contexto de red."
        ]
    },
    {
        "question": "¿Cuál es el peligro crítico de usar Gson como serializador JSON en proyectos Kotlin y por qué el instructor lo señala como una amenaza para la estabilidad en producción?",
        "options": [
            "Gson es más lento que las alternativas modernas porque usa reflexión dinámica en tiempo de ejecución, pero no existe ningún riesgo de seguridad adicional; el rendimiento es su única desventaja frente a Moshi o Kotlinx Serialization.",
            "Gson ignora las reglas de nulidad de Kotlin de forma silenciosa: puede asignar null a un campo declarado como no-nulable (String en lugar de String?) sin lanzar ningún error en tiempo de compilación ni advertencia, causando NullPointerException inesperadas en producción.",
            "Gson no soporta el parsing de arrays JSON con más de 1000 elementos, siendo insuficiente para aplicaciones empresariales con grandes volúmenes de datos, lo que causa crashes silenciosos al deserializar respuestas de API extensas.",
            "Gson está discontinuado por Google desde 2023 y su uso genera automáticamente una advertencia de deprecación en Android Studio 2024 que bloquea el proceso de build hasta que el desarrollador migre a Kotlinx Serialization."
        ],
        "correctIndex": 1,
        "feedback": "El instructor cita textualmente: 'Gson... ignora las reglas de nulidad de Kotlin.' Este es el peligro crítico: si el servidor envía null para un campo que en Kotlin está declarado como String (no-nulable), Gson lo asigna silenciosamente sin error. El crash ocurre más tarde, cuando el código intenta usar ese String y encuentra null. Este tipo de bug es difícil de diagnosticar porque el error aparece lejos del origen (la deserialización).",
        "distractorReasons": [
            "El rendimiento es efectivamente una desventaja de Gson (reflexión en runtime vs codegen en compilación), pero NO es el único ni el más crítico problema. El peligro de nullability ignorada es mucho más grave porque causa crashes de producción silenciosos.",
            null,
            "No existe ningún límite de 1000 elementos en Gson; puede deserializar arrays de cualquier tamaño dentro de los límites de memoria del dispositivo. Este límite es inventado y no proviene del material del instructor.",
            "Gson no está oficialmente discontinuado por Google en 2023; es una librería activa aunque ya no recibe actualizaciones significativas. Android Studio no bloquea builds por usar Gson. Esta afirmación es técnicamente incorrecta."
        ]
    },
    {
        "question": "¿Qué ventaja específica ofrece Moshi sobre Gson para el desarrollo en Kotlin, y cuál es el mecanismo técnico que la hace más segura?",
        "options": [
            "Moshi ofrece soporte nativo para Kotlin Multiplatform (KMP), siendo la única opción que permite compartir el código de serialización entre Android e iOS sin ninguna modificación adicional.",
            "Moshi usa generación de código (Codegen) en tiempo de compilación mediante KSP/KAPT para crear adaptadores específicos para cada clase. Esta generación valida los constructores y las reglas de nulidad de Kotlin, operando más rápido que Gson y detectando incompatibilidades de tipos antes de llegar a producción.",
            "Moshi tiene integración directa con Room Database para serializar automáticamente los objetos de las Entities en JSON cuando se envían a APIs remotas, eliminando la necesidad de mapear entre Entity y DTO manualmente.",
            "Moshi es una librería de Google incluida en el SDK de Android que no requiere dependencias adicionales en build.gradle.kts, siendo la opción predeterminada de serialización de Jetpack desde la API 33."
        ],
        "correctIndex": 1,
        "feedback": "El instructor compara: 'Moshi: Generación de código en tiempo de compilación (Codegen). Operación rápida y optimizada para móviles. Valida constructores y reglas de nulidad nativas.' El Codegen de Moshi (via KSP) genera adaptadores específicos para cada clase en tiempo de compilación, siendo más rápido que la reflexión de Gson y, crucialmente, respetando los tipos nulables (?String) y no-nulables (String) de Kotlin.",
        "distractorReasons": [
            "Moshi no tiene soporte oficial para Kotlin Multiplatform; esa es precisamente la ventaja de Kotlinx Serialization, que sí está diseñada con soporte KMP nativo. Moshi es principalmente para Android/JVM.",
            null,
            "Moshi no tiene integración directa con Room para serialización de Entities; Room usa TypeConverters para tipos complejos. Moshi es para serialización JSON de comunicaciones HTTP (Retrofit), no para el ORM de Room.",
            "Moshi es desarrollado por Square (no por Google) y requiere dependencias explícitas en build.gradle.kts. No está incluido en el SDK de Android ni es el predeterminado de Jetpack; Kotlinx Serialization es la opción recomendada actualmente por Google/JetBrains."
        ]
    },
    {
        "question": "¿Por qué Kotlinx Serialization es considerado por el instructor como el serializador más óptimo para proyectos Kotlin modernos con soporte Kotlin Multiplatform?",
        "options": [
            "Kotlinx Serialization es óptimo porque es el único serializador compatible con el compilador K2 de Kotlin; Gson y Moshi requieren el compilador K1 obsoleto y son incompatibles con proyectos que usan Kotlin 2.0.",
            "Kotlinx Serialization es un plugin integrado directamente al compilador de Kotlin que genera código de serialización en tiempo de compilación sin usar reflexión, proporcionando rendimiento máximo, compatibilidad total con las reglas de nulidad de Kotlin y soporte nativo para Kotlin Multiplatform (Android, iOS, Web, Desktop).",
            "Kotlinx Serialization es óptimo porque Google subsidia su mantenimiento y garantiza compatibilidad con las próximas 10 versiones de Android, mientras Moshi y Gson son mantenidos por terceros sin garantías de compatibilidad futura.",
            "Kotlinx Serialization usa el protocolo binario Protocol Buffers (Protobuf) internamente para maximizar el rendimiento de serialización, siendo hasta 100 veces más rápido que Gson para objetos con más de 50 campos de datos."
        ],
        "correctIndex": 1,
        "feedback": "El instructor señala tres ventajas de Kotlinx Serialization: (1) 'Plugin integrado directamente al compilador de Kotlin' - no es una librería externa añadida en runtime, sino parte del proceso de compilación. (2) 'Rendimiento máximo sin uso de reflexión' - como Moshi Codegen pero más integrado. (3) 'Soporte total para Kotlin Multiplatform' - el mismo código de serialización funciona en Android, iOS, JS y Desktop.",
        "distractorReasons": [
            "Gson y Moshi son compatibles con Kotlin 2.0 y el compilador K2; la compatibilidad con K2 no es exclusiva de Kotlinx Serialization. Esta afirmación es técnicamente incorrecta.",
            null,
            "Kotlinx Serialization es mantenido por JetBrains (creadores de Kotlin), no subsidiado directamente por Google. Las garantías de compatibilidad existen pero no de la forma descrita. La decisión de adopción debe basarse en méritos técnicos, no en garantías contractuales.",
            "Kotlinx Serialization usa JSON por defecto (legible por humanos), aunque también soporta Protobuf como formato alternativo con librerías adicionales. No es 100x más rápido que Gson para 50 campos; los benchmarks reales muestran mejoras en el rango de 2-10x según el caso."
        ]
    },
    {
        "question": "¿Cuáles son los tres estados que representa una Sealed Class para el manejo de respuestas de red, y por qué el instructor afirma que 'garantiza el manejo exhaustivo de todos los estados de red posibles'?",
        "options": [
            "Los tres estados son Connected (con señal de red disponible), Downloading (datos en tránsito) y Cached (datos ya descargados en RAM); la exhaustividad se garantiza mediante la anotación @NetworkState obligatoria en cada variable de estado.",
            "Los tres estados principales son Loading (buffer inicial/transición esperando respuesta del servidor), Success (DTO mapeado y listo para la UI) y Error (jerarquía cerrada: errores del servidor 4xx/5xx, Sin Conexión, Error Inesperado). La exhaustividad viene de que when con sealed class OBLIGA a manejar todos los casos o el compilador rechaza la compilación.",
            "Los tres estados son Pending (solicitud enviada pero sin respuesta), Ok (código HTTP 200) y Failed (cualquier código diferente de 200); la exhaustividad se garantiza porque Kotlin lanza automáticamente una excepción RuntimeException si se recibe un estado no contemplado.",
            "Los tres estados son Idle (app sin actividad de red), Fetching (descargando datos activamente) y Done (operación completada); la exhaustividad se garantiza mediante la anotación @Exhaustive de las librerías de Arrow que extienden las sealed classes de Kotlin."
        ],
        "correctIndex": 1,
        "feedback": "El instructor define los estados: Loading (estado inicial o de transición mientras se espera), Success (recurso obtenido exitosamente con el DTO mapeado) y Error (jerarquía cerrada: errores de servidor 4xx/5xx, Sin Conexión, Error Inesperado). La exhaustividad viene del 'Escudo del Compilador': cuando se usa 'when' con una sealed class como expresión, el compilador de Kotlin exige que se manejen TODOS los subtipos posibles, o la compilación falla.",
        "distractorReasons": [
            "Los estados Connected/Downloading/Cached describen estados de conectividad de red, no estados de respuesta de API. No provienen del material del instructor. @NetworkState no es una anotación de Kotlin estándar.",
            null,
            "Pending/Ok/Failed es una clasificación simplista que no captura la jerarquía de errores necesaria (4xx vs 5xx vs sin conexión son errores con manejo completamente diferente). El compilador no lanza RuntimeException; es el 'when' como expresión el que fuerza la exhaustividad en tiempo de compilación.",
            "Idle/Fetching/Done es una terminología válida en algunas implementaciones, pero no proviene del material del instructor. @Exhaustive es una anotación de la librería Arrow, no nativa de Kotlin; Kotlin ya garantiza exhaustividad en 'when' como expresión con sealed classes sin librerías adicionales."
        ]
    },
    {
        "question": "¿Cuál es el propósito del patrón 'safeApiCall' que menciona el instructor, y cuáles son las tres responsabilidades que centraliza?",
        "options": [
            "safeApiCall es una función de Retrofit que valida automáticamente los certificados SSL de los servidores antes de realizar cualquier llamada HTTP, centralizando la lógica de seguridad de red en un único punto de verificación.",
            "safeApiCall es una función auxiliar que intercepta llamadas asíncronas a la API: (1) captura IOExceptions (detecta fallos de conectividad física sin colapsar la app), (2) clasifica los códigos de error HTTP (4xx/5xx) a estados de red tipados, y (3) centraliza la lógica de manejo de red eliminando try-catch repetitivos en cada repositorio.",
            "safeApiCall es el nombre de la corrutina principal del ViewModel que gestiona el ciclo de vida de todas las llamadas de red, siendo equivalente a viewModelScope.launch pero con validación automática de tipos de retorno.",
            "safeApiCall es un modificador de Retrofit que convierte automáticamente las respuestas HTTP en objetos Result<T> de Kotlin estándar, siendo equivalente a envolver manualmente cada llamada en try-catch dentro del Dispatcher.IO."
        ],
        "correctIndex": 1,
        "feedback": "El instructor define safeApiCall con exactamente tres responsabilidades: (1) 'Captura IOExceptions: detecta fallos de conectividad física sin colapsar la app.' (2) 'Clasifica errores: mapea códigos HTTP (4xx/5xx) a tipos de datos concretos.' (3) 'Evita duplicación: centraliza la lógica de red eliminando try-catch repetitivos.' Sin safeApiCall, cada función del Repository repetiría la misma lógica de try-catch y clasificación de errores.",
        "distractorReasons": [
            "safeApiCall no valida certificados SSL; esa es responsabilidad de OkHttp mediante su mecanismo de TrustManager y hostnameVerifier. safeApiCall es un patrón de manejo de errores de respuesta, no de seguridad de conexión.",
            null,
            "safeApiCall no es una función de Retrofit ni un reemplazo de viewModelScope.launch; es una función auxiliar que el desarrollador escribe en el Repository para encapsular el manejo de errores de red de forma reutilizable.",
            "safeApiCall no es un modificador de Retrofit y no es equivalente a un try-catch manual; es una función auxiliar que añade clasificación tipada de errores (Sealed Classes) por encima del try-catch básico, siendo más expresiva y reutilizable."
        ]
    },
    {
        "question": "¿Por qué el instructor recomienda usar viewModelScope + Dispatchers.IO para las llamadas de red con Retrofit en el ViewModel?",
        "options": [
            "Porque viewModelScope + Dispatchers.IO garantiza que las respuestas de red lleguen directamente al Hilo Principal sin necesidad de withContext, ya que Dispatchers.IO tiene acceso directo al sistema de renderizado de Compose.",
            "Porque viewModelScope vincula el ciclo de vida de la corrutina al ViewModel (cancelación automática cuando la pantalla se cierra) y Dispatchers.IO ejecuta la operación de red en el pool de hilos optimizado para operaciones I/O-bound, sin bloquear el Hilo Principal.",
            "Porque viewModelScope + Dispatchers.IO activa automáticamente el mecanismo safeApiCall de Retrofit, clasificando todos los errores de red en estados de Sealed Class sin que el desarrollador tenga que implementarlo manualmente.",
            "Porque Dispatchers.IO es el único Dispatcher que tiene acceso a los certificados SSL almacenados en el Android Keystore, siendo requerido para cualquier conexión HTTPS con verificación de identidad del servidor remoto."
        ],
        "correctIndex": 1,
        "feedback": "El instructor señala: 'viewModelScope + Dispatchers.IO: Gestión segura de procesos asíncronos sin bloquear la UI.' La combinación tiene dos funciones complementarias: viewModelScope garantiza que si el usuario navega atrás la corrutina se cancela (sin memoria leak ni updates a UI destruida). Dispatchers.IO mueve la operación de red a un pool de hilos secundarios, liberando el Hilo Principal para seguir respondiendo al usuario.",
        "distractorReasons": [
            "Dispatchers.IO no tiene acceso al Hilo Principal de Compose; es precisamente lo opuesto. Para actualizar la UI después de obtener datos de red se usa withContext(Dispatchers.Main) o se expone el resultado a través de StateFlow que Compose observa en Main.",
            null,
            "safeApiCall no se activa automáticamente con viewModelScope + Dispatchers.IO; es una función auxiliar que el desarrollador implementa explícitamente en el Repository. La combinación de scope y dispatcher no tiene relación con la activación de safeApiCall.",
            "El acceso a certificados SSL del Android Keystore no está vinculado al Dispatcher; OkHttp gestiona el handshake SSL/TLS en cualquier hilo donde se ejecute la llamada HTTP. El Dispatcher no determina el acceso a Keystore."
        ]
    },
    {
        "question": "¿Cómo se expone el estado de red en el ViewModel después de que el Repository retorna un resultado de Retrofit, y cuál es el flujo completo desde la llamada al resultado en la UI?",
        "options": [
            "El ViewModel llama directamente al método de Retrofit en el Hilo Principal, el resultado se almacena en una variable global de la Application class, y la UI la lee mediante un BroadcastReceiver registrado en el Manifest.",
            "El ViewModel llama al Repository en viewModelScope con Dispatchers.IO, el Repository retorna un resultado tipado (via safeApiCall), el ViewModel actualiza el _uiState (MutableStateFlow) con el nuevo estado (Loading/Success/Error), y la UI observa el StateFlow público con collectAsState() en el Composable.",
            "El ViewModel envía el resultado de red directamente al NavController, que lo incluye en el Bundle de argumentos de la siguiente pantalla, siendo accesible desde el BackStack mediante toRoute() en el destino receptor.",
            "El Repository emite directamente al StateFlow de la UI mediante una referencia global compartida, sin pasar por el ViewModel, ya que Room y Retrofit son la única fuente de verdad y deben comunicarse directamente con la capa de presentación."
        ],
        "correctIndex": 1,
        "feedback": "El flujo completo del instructor es: (1) viewModelScope.launch { _uiState.value = Loading }. (2) withContext(Dispatchers.IO) { val result = repository.getData() }. (3) _uiState.value = when(result) { is Success → Success(result.data); is Error → Error(result.msg) }. (4) En el Composable: val state by viewModel.uiState.collectAsState(). (5) when(state) { Loading → Spinner(); Success → Lista(); Error → Mensaje() }.",
        "distractorReasons": [
            "El Hilo Principal nunca debe hacer llamadas de red (causa ANR). La Application class como almacén de estado global es un antipatrón que viola la separación de responsabilidades. BroadcastReceiver es para eventos del sistema, no para datos de API.",
            null,
            "El NavController gestiona la navegación y argumentos de ruta, no los datos de red. Los datos de API no se pasan como argumentos de navegación (que deben ser simples IDs, no objetos completos) sino a través del StateFlow del ViewModel.",
            "El Repository nunca debe acceder directamente al StateFlow del ViewModel; eso invertiría la dependencia arquitectónica. Las capas inferiores (Repository/Data) no conocen a las capas superiores (ViewModel/Presentation). El flujo va Domain → Presentation, nunca al revés."
        ]
    },
    {
        "question": "¿Por qué se dice que la arquitectura Offline-First = Room + Retrofit + Repository produce 'apps robustas y predecibles'?",
        "options": [
            "Porque Room, Retrofit y Repository son las tres librerías con la mayor calificación en estrellas de GitHub en el ecosistema Android, garantizando soporte comunitario a largo plazo y compatibilidad garantizada con todas las versiones de Android.",
            "Porque Room garantiza disponibilidad de datos sin importar el estado de red (estabilidad offline), Retrofit y serializadores modernos garantizan eficiencia en la sincronización remota, y el Repository actúa como árbitro centralizado (SSOT) que coordina ambas fuentes, con estados sellados que garantizan manejo exhaustivo de todos los escenarios posibles.",
            "Porque la combinación Room + Retrofit + Repository elimina completamente la necesidad de pruebas unitarias y de integración, ya que cada componente tiene su propia validación interna que garantiza correctitud automática del flujo de datos.",
            "Porque Google certifica oficialmente que las apps que usan Room + Retrofit + Repository obtienen la insignia 'Android Excellence' en Google Play, garantizando un posicionamiento preferencial en las búsquedas de la tienda de aplicaciones."
        ],
        "correctIndex": 1,
        "feedback": "El instructor concluye: 'Room garantiza estabilidad sin conexión. Retrofit y serializadores modernos aseguran eficiencia remota. Repository + estados sellados = apps robustas y predecibles.' Robusta porque funciona con o sin red. Predecible porque los estados sellados (Loading/Success/Error) garantizan que la UI nunca esté en un estado ilógico: el 'when' exhaustivo obliga a manejar cada caso explícitamente.",
        "distractorReasons": [
            "Las calificaciones en GitHub no determinan la robustez de una arquitectura; es una razón superficial. La robustez viene de los principios arquitectónicos que estas herramientas implementan (separación de responsabilidades, estado tipado, SSOT).",
            null,
            "La arquitectura no elimina la necesidad de testing; al contrario, Clean Architecture con Repository e interfaces facilita las pruebas unitarias al permitir mockear el Repository con un FakeRepository. Ningún framework garantiza correctitud automática.",
            "No existe ninguna insignia 'Android Excellence' para apps que usen específicamente estas librerías. Google Play tiene el programa Android Excellence basado en criterios de UX y calidad, no en el stack técnico específico."
        ]
    },
    {
        "question": "¿Qué es un DTO (Data Transfer Object) en el contexto de Retrofit y cuál es su rol en la arquitectura de capas?",
        "options": [
            "Un DTO es la clase marcada con @Entity en Room que define la estructura de la tabla de base de datos; Retrofit lo usa como contrato para saber qué columnas de la tabla debe consultar para serializar la respuesta.",
            "Un DTO es un objeto tipado que representa la estructura exacta de la respuesta JSON de la API, validado por el serializador (Moshi/Kotlinx) antes de llegar a la UI. En la Data Layer, el DTO se mapea a una Entity (para Room) o a una clase de dominio (para el Domain Layer).",
            "Un DTO (Data Transfer Object) es el nombre que Retrofit da a los objetos Response<T>, siendo el T el tipo genérico que contiene tanto el body deserializado como los metadatos HTTP de la respuesta del servidor.",
            "Un DTO es un objeto inmutable del Domain Layer equivalente a una data class de Kotlin con todas sus propiedades declaradas como val, que el ViewModel expone directamente al Composable mediante el StateFlow sin ninguna transformación adicional."
        ],
        "correctIndex": 1,
        "feedback": "El DTO vive en la Data Layer y representa la forma exacta en que llega el JSON del servidor. Ejemplo: si la API retorna { 'task_id': 1, 'task_title': 'Estudiar' }, el DTO sería data class TaskDto(val taskId: Int, val taskTitle: String). El serializador lo valida. Luego, en el Repository, se mapea: TaskDto → Task (Entity de Room) o Task (modelo de Dominio). La UI nunca ve DTOs directamente.",
        "distractorReasons": [
            "El @Entity de Room define la estructura de tablas de base de datos local, no DTOs de red. Retrofit no consulta Room; son dos fuentes de datos completamente separadas con sus propios modelos de datos.",
            null,
            "Response<T> es el wrapper de Retrofit que contiene metadatos HTTP (código de estado, cabeceras) y el body. El T genérico dentro de Response<T> es el DTO, pero Response<T> y DTO no son la misma cosa.",
            "Los DTOs pueden ser mutables o inmutables según la implementación; no es obligatorio que sean del Domain Layer. Los DTOs pertenecen a la Data Layer. Los objetos del Domain Layer son las Entities de dominio (no de Room), también llamados modelos de negocio."
        ]
    },
    {
        "question": "En el contexto de la clasificación de errores HTTP, ¿cuál es la diferencia semántica entre los códigos 4xx y 5xx, y por qué el patrón safeApiCall los maneja como sub-estados separados del estado Error?",
        "options": [
            "Los códigos 4xx indican errores del servidor (el servidor falló internamente) y los 5xx indican errores del cliente (el cliente envió una solicitud malformada); ambos se agrupan en el mismo sub-estado porque requieren el mismo mensaje de error al usuario.",
            "Los códigos 4xx indican errores del CLIENTE (solicitud incorrecta, no autorizado, recurso no encontrado - el cliente hizo algo mal), y los 5xx indican errores del SERVIDOR (fallo interno del servidor - el servidor hizo algo mal). Se manejan por separado porque requieren respuestas diferentes: 4xx sugiere corregir la solicitud, 5xx sugiere reintentar o reportar.",
            "Los códigos 4xx y 5xx son idénticos en términos de manejo de errores en Android; la única diferencia es que 4xx usa UTF-8 en el encoding del errorBody() mientras que 5xx usa ASCII, afectando cómo Moshi deserializa el cuerpo del error.",
            "Los códigos 4xx generan una IOException en Retrofit que se captura con el primer bloque try de safeApiCall, mientras los códigos 5xx generan una HttpException que requiere un bloque catch adicional en el Repository para evitar crashes."
        ],
        "correctIndex": 1,
        "feedback": "La distinción 4xx vs 5xx es fundamental para la UX: (1) 4xx (Bad Request, Unauthorized, Not Found) = el CLIENTE hizo algo mal. La app debería informar al usuario que corrija su solicitud (ej: 'Usuario no autorizado, por favor inicia sesión'). (2) 5xx (Internal Server Error, Service Unavailable) = el SERVIDOR falló. La app debería sugerir reintentar más tarde (ej: 'El servidor no está disponible, intenta de nuevo'). Mensajes diferentes = UX diferente.",
        "distractorReasons": [
            "Las definiciones están completamente invertidas: 4xx son errores del cliente, 5xx son errores del servidor. Agruparlos con el mismo mensaje de error perjudica la UX porque el usuario no recibe información útil sobre si puede hacer algo al respecto.",
            null,
            "El encoding del errorBody() no difiere entre 4xx y 5xx; ambos usan el mismo protocolo HTTP y el mismo mecanismo de Retrofit para acceder al cuerpo del error. Esta afirmación es técnicamente incorrecta.",
            "IOException en Retrofit ocurre por fallos de conectividad (no hay red, timeout de conexión), no por códigos 4xx/5xx. HttpException sí se lanza para respuestas no exitosas, pero tanto 4xx como 5xx la generan; no hay distinción entre el tipo de excepción por categoría de código."
        ]
    },
    {
        "question": "Considerando que la arquitectura Offline-First 'usa la red como canal asíncrono de actualización', ¿qué flujo de datos describe el Repository en este paradigma cuando el usuario abre la app teniendo datos locales desactualizados?",
        "options": [
            "El Repository espera a tener conexión de red activa antes de mostrar cualquier dato al usuario; mientras tanto, muestra una pantalla de carga con animación para indicar que se están obteniendo los datos más recientes del servidor.",
            "El Repository emite inmediatamente los datos de Room (disponibles sin red) a través del Flow para que la UI los muestre al usuario, y en paralelo lanza una corrutina en Dispatchers.IO para llamar a Retrofit y, si hay respuesta exitosa, actualiza Room. Room emite la actualización a través del Flow automáticamente.",
            "El Repository siempre prioriza los datos remotos de Retrofit sobre los de Room; si no hay conexión, retorna un estado Error sin datos para evitar mostrar información potencialmente desactualizada al usuario.",
            "El Repository llama a Retrofit de forma síncrona en el Hilo Principal para obtener datos frescos, luego guarda en Room y finalmente notifica al ViewModel que los datos están listos para mostrar en la interfaz gráfica."
        ],
        "correctIndex": 1,
        "feedback": "El patrón Offline-First en el Repository es: (1) Emitir datos de Room INMEDIATAMENTE vía Flow (el usuario ve algo de inmediato). (2) En background, llamar a Retrofit. (3) Si hay respuesta exitosa → actualizar Room. (4) Room detecta el cambio y emite automáticamente los nuevos datos a través del Flow. (5) La UI se actualiza reactivamente. El usuario nunca ve una pantalla de carga bloqueante; siempre tiene datos, aunque sean los últimos sincronizados.",
        "distractorReasons": [
            "Esperar la red antes de mostrar datos viola el principio Offline-First; el objetivo es exactamente lo opuesto: mostrar datos locales inmediatamente y actualizar en segundo plano cuando llegue la respuesta del servidor.",
            null,
            "Priorizar siempre los datos remotos sobre los locales haría la app inutilizable sin conexión, que es exactamente el problema de las 'apps 1.0' que el instructor describe como el antipatrón histórico que Offline-First resuelve.",
            "Llamar a Retrofit síncronamente en el Hilo Principal causaría ANR; esto viola la regla fundamental de no bloquear el UI Thread. Las llamadas de red siempre deben ser asíncronas en Dispatchers.IO."
        ]
    },
    {
        "question": "La analogía final del instructor sobre el Repository dice: 'El comensal no necesita ingresar a la cocina ni saber si el pescado se extrajo de la nevera local o del mercado fresco externo.' ¿Qué propiedad arquitectónica fundamental ilustra esta frase en el contexto de Offline-First?",
        "options": [
            "Ilustra que el ViewModel debe acceder directamente tanto a Room como a Retrofit según la disponibilidad de red, tomando sus propias decisiones sobre cuál fuente de datos usar en cada momento del ciclo de vida.",
            "Ilustra la TRANSPARENCIA del Repository: el ViewModel (comensal) solo pide datos, sin conocer ni importarle si provienen del caché local Room (nevera) o del servidor remoto Retrofit (mercado). El Repository (cocina) gestiona de forma transparente e inteligente qué fuente usar según el contexto.",
            "Ilustra que Room y Retrofit son intercambiables para cualquier operación de datos y que el desarrollador puede elegir indistintamente cuál usar según sus preferencias personales sin impacto en la arquitectura.",
            "Ilustra que el Hilo Principal (comensal) no debe saber en qué Dispatcher (cocina) se está ejecutando la corrutina, siendo Dispatchers.IO (nevera local) y Dispatchers.Default (mercado externo) equivalentes para operaciones de red."
        ],
        "correctIndex": 1,
        "feedback": "La analogía captura la TRANSPARENCIA del Repository como principio arquitectónico. El ViewModel no debería saber (ni le debería importar) si los datos vienen de Room o de Retrofit. El Repository abstrae esta decisión: si hay datos frescos locales, los sirve. Si necesita actualizar, va a la red. Si no hay red, sirve los locales. Esta transparencia es lo que hace el código del ViewModel simple, testeable y agnóstico a la infraestructura.",
        "distractorReasons": [
            "El ViewModel NO debe acceder directamente a Room ni a Retrofit; eso viola Clean Architecture. El ViewModel solo conoce la interfaz del Repository (del Domain Layer). La decisión sobre qué fuente usar es exclusiva del Repository en la Data Layer.",
            null,
            "Room y Retrofit NO son intercambiables; tienen propósitos completamente diferentes (local vs remoto). El Repository gestiona la interacción entre ambos; no son tecnologías alternativas sino complementarias dentro de la estrategia Offline-First.",
            "La analogía del comensal no tiene relación con los Dispatchers de corrutinas; ilustra el patrón Repository y la transparencia de fuentes de datos, no el modelo de concurrencia de Kotlin."
        ]
    },
    {
        "question": "Al considerar la 'Síntesis Final' del instructor que afirma 'la construcción de software móvil se consolida como una disciplina científica e ingenieril altamente predecible', ¿qué pilares técnicos de los Temas 11 y 12 sustentan esta afirmación?",
        "options": [
            "La predictibilidad se basa en que Room y Retrofit son las únicas librerías aprobadas por Google para apps en producción, eliminando la variabilidad de elección tecnológica que hace impredecible el comportamiento del sistema.",
            "La predictibilidad se sustenta en: (1) Room con validación en compilación garantiza que la persistencia no falle por errores de SQL. (2) Serialización tipada (Moshi/Kotlinx) garantiza que los DTOs sean válidos. (3) Sealed Classes garantizan manejo exhaustivo de estados de red. (4) Repository como SSOT garantiza consistencia de datos. Juntos, eliminan las principales fuentes de comportamiento inesperado.",
            "La predictibilidad proviene de que Room, Retrofit y Repository son componentes que el compilador de Kotlin genera automáticamente desde los archivos de configuración JSON de la app, eliminando la intervención humana como fuente de errores.",
            "La predictibilidad se basa en que Google proporciona garantías contractuales de estabilidad de API para Room y Retrofit por 20 años, permitiendo a las empresas planificar su roadmap tecnológico a largo plazo sin riesgo de obsolescencia."
        ],
        "correctIndex": 1,
        "feedback": "El instructor concluye con la síntesis que une todos los elementos: Room (validación en compilación = no crashes de SQL en producción), Serialización moderna (tipos validados = no nulls inesperados), Sealed Classes (exhaustividad garantizada = no estados ilógicos de UI), Repository/SSOT (una fuente de verdad = no inconsistencias de datos). La ciencia es que cada uno de estos mecanismos elimina una categoría entera de errores impredecibles.",
        "distractorReasons": [
            "No existe una lista cerrada de 'únicas librerías aprobadas por Google'; el ecosistema Android tiene múltiples opciones válidas. La predictibilidad no viene de restricciones de elección tecnológica sino de los principios de diseño que implementan las librerías recomendadas.",
            null,
            "Room, Retrofit y Repository no son generados automáticamente desde archivos JSON; son librerías que el desarrollador usa explícitamente escribiendo código. Room genera implementaciones de DAOs en compilación, pero a partir del código fuente del desarrollador, no de configuraciones externas.",
            "Las garantías contractuales de Google sobre APIs son reales (como el compromiso de API de comportamiento de Jetpack), pero la predictibilidad que menciona el instructor es técnica y arquitectónica, no contractual. Se refiere a la eliminación de categorías de bugs mediante diseño, no a garantías empresariales."
        ]
    },
    {
        "question": "En el flujo de Retrofit con manejo de errores, si el servidor responde con código HTTP 404 (Not Found), ¿cómo debería procesarlo correctamente el patrón safeApiCall para garantizar una experiencia de usuario apropiada?",
        "options": [
            "El código 404 indica que Retrofit no encontró la librería de red instalada en el dispositivo; el sistema debe lanzar una ClassNotFoundException y redirigir al usuario a Google Play para actualizar la app.",
            "El safeApiCall detecta que response.isSuccessful() es false (404 no es 2xx), crea un estado Error.ServerError con el código 404 y un mensaje descriptivo ('Recurso no encontrado'), el ViewModel actualiza el StateFlow a Error.ServerError, y el Composable muestra un mensaje claro al usuario sugiriendo verificar su solicitud.",
            "El código 404 se maneja automáticamente por el mecanismo de reintento de Retrofit que realiza hasta 3 intentos adicionales con intervalos exponenciales antes de reportar el error al ViewModel mediante un callback de fallo.",
            "El código 404 no llega a safeApiCall porque OkHttp intercepta todos los errores HTTP antes de que Retrofit procese la respuesta, almacenando el error en la caché HTTP y retornando los últimos datos exitosos al ViewModel como si la llamada hubiera tenido éxito."
        ],
        "correctIndex": 1,
        "feedback": "El flujo correcto con 404: (1) Retrofit retorna Response<T> con code=404. (2) safeApiCall detecta !response.isSuccessful() → el 404 pertenece a 4xx (error del cliente). (3) Crea Error.ClientError('Recurso no encontrado'). (4) El ViewModel recibe este estado y actualiza _uiState = Error(msg). (5) El Composable observa el estado Error y muestra mensaje al usuario. El usuario sabe que puede corregir su solicitud.",
        "distractorReasons": [
            "HTTP 404 (Not Found) significa que el recurso solicitado no existe en el servidor; no tiene ninguna relación con librerías de red faltantes en el dispositivo. ClassNotFoundException es una excepción de Java/Kotlin sin relación con códigos HTTP.",
            null,
            "Retrofit no tiene un mecanismo de reintento automático integrado; los reintentos deben implementarse manualmente (con un interceptor de OkHttp, con Kotlin Retry, o con lógica manual). Por defecto, Retrofit retorna el error inmediatamente sin reintentos.",
            "OkHttp no intercepta ni enmascara errores HTTP 4xx/5xx como éxitos; sí tiene caché HTTP pero no para errores. Retrofit expone el código de error completo a través de Response<T> para que el desarrollador lo maneje apropiadamente."
        ]
    },
    {
        "question": "Considerando el StateFlow en el ViewModel como 'fuente única de verdad visual', ¿qué consecuencia tiene para la UI si el mismo dato se mantiene en múltiples variables de estado independientes?",
        "options": [
            "No tiene ninguna consecuencia negativa; mantener múltiples variables de estado es una optimización de rendimiento que permite a Compose recomponer solo el Composable específico que usa cada variable, siendo más eficiente que un único StateFlow centralizado.",
            "Viola el principio de Fuente Única de Verdad (SSOT): si la misma información está en dos variables independientes (ej: una para el contador y otra para el texto del contador), pueden desincronizarse, llevando a estados de UI contradictorios donde el texto no coincide con el número, exactamente el problema que el diseño reactivo busca eliminar.",
            "El compilador de Kotlin detecta automáticamente las variables de estado duplicadas en el ViewModel y genera una advertencia de 'State Duplication' en Android Studio, bloqueando la compilación hasta que el desarrollador consolide los estados en un único StateFlow.",
            "Compose maneja automáticamente la sincronización entre múltiples StateFlows independientes mediante el mecanismo interno de derivedStateOf(), garantizando que todos los Composables reflejen siempre el estado correcto sin intervención del desarrollador."
        ],
        "correctIndex": 1,
        "feedback": "El instructor advierte: 'No mantenga copias del mismo estado en diferentes capas. Garantice una única fuente de verdad (UDF).' El riesgo de SSOT violado es el 'estado ilógico': si variable A dice 'cargando=false' pero variable B dice 'datos=null', la UI puede mostrar información contradictoria (pantalla vacía sin indicador de error). El UiState único (con una Sealed Class) garantiza que solo un estado sea verdad en cada momento.",
        "distractorReasons": [
            "Múltiples variables de estado independientes son más difíciles de mantener sincronizadas, no más eficientes. Compose puede recomponer de forma selectiva con un único StateFlow de tipo Sealed Class, siendo igualmente eficiente con el beneficio de consistencia garantizada.",
            null,
            "No existe una advertencia de 'State Duplication' en el compilador de Kotlin ni en Android Studio; esta es una buena práctica de diseño que el desarrollador debe aplicar conscientemente, no una restricción técnica del compilador.",
            "derivedStateOf() se usa para derivar estado de múltiples fuentes de forma eficiente (evitando recomposiciones innecesarias), pero no sincroniza automáticamente datos inconsistentes. Si los datos subyacentes son inconsistentes, derivedStateOf() propagará esa inconsistencia."
        ]
    },
    {
        "question": "Comparando Gson, Moshi y Kotlinx Serialization, ¿cuál es el criterio técnico más importante para elegir un serializador JSON en un proyecto Android moderno con Kotlin?",
        "options": [
            "El criterio más importante es el tamaño de la comunidad en Stack Overflow; Gson tiene la mayor comunidad histórica, lo que garantiza que cualquier problema encontrado tendrá una solución disponible en línea.",
            "El criterio más importante es la compatibilidad con las reglas de nulidad de Kotlin y el mecanismo de validación (compilación vs ejecución): Gson ignora la nulidad (peligroso), Moshi la valida en compilación, Kotlinx Serialization la integra nativa y además soporta KMP. Para proyectos Kotlin modernos, Kotlinx Serialization o Moshi son siempre superiores a Gson.",
            "El criterio más importante es el número de líneas de configuración requeridas en build.gradle.kts; Gson no requiere ninguna configuración adicional por estar incluido en el SDK de Android, siendo la opción más simple de implementar.",
            "El criterio más importante es el año de lanzamiento de la librería; como Gson fue lanzado en 2008 y tiene 15+ años de madurez, siempre es más confiable que las alternativas más nuevas como Kotlinx Serialization lanzada en 2017."
        ],
        "correctIndex": 1,
        "feedback": "El instructor es categórico sobre Gson: 'ignora las reglas de nulidad de Kotlin'. En Kotlin, la nulidad es parte del sistema de tipos; un serializador que la ignora introduce una categoría entera de bugs potenciales. Para proyectos Kotlin modernos: (1) Kotlinx Serialization: primera opción si se usa KMP, máximo rendimiento. (2) Moshi: excelente opción solo-Android, valida nulidad en compilación. (3) Gson: evitar en Kotlin por el riesgo de nulidad.",
        "distractorReasons": [
            "El tamaño de la comunidad en Stack Overflow no es un criterio técnico para elegir un serializador; es un factor de soporte pero no determina la seguridad, rendimiento ni compatibilidad con Kotlin. Gson tiene mucha comunidad precisamente porque fue el primer serializador popular, no porque sea el mejor.",
            null,
            "Gson no está incluido en el SDK de Android; requiere dependencia en build.gradle. Aunque es fácil de configurar, la facilidad de setup no compensa el riesgo de crashes por nulidad ignorada en producción.",
            "La madurez de una librería no garantiza su idoneidad para un ecosistema diferente al de su diseño. Gson fue diseñado para Java, donde la nulidad no existe en el sistema de tipos. Kotlin tiene un sistema de tipos diferente que Gson ignora, independientemente de sus años de existencia."
        ]
    }
];

module.exports = questionsRDA3Tema12;
