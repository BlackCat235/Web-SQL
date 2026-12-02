import type { LessonModule } from '../types/game';

export const LESSON_MODULES: LessonModule[] = [
  {
    id: 'modulo-01',
    number: 1,
    title: 'Fundamentos de Selección y Filtros',
    caseName: 'Caso #01: El Enigma de la Librería Fantasma',
    description: 'Aprende a consultar tablas, filtrar registros específicos y ordenar inventarios en una librería clásica con problemas contables.',
    schemaSql: `
CREATE TABLE autores (
  id INTEGER PRIMARY KEY,
  nombre TEXT NOT NULL,
  pais TEXT NOT NULL,
  anio_nacimiento INTEGER
);

CREATE TABLE libros (
  id INTEGER PRIMARY KEY,
  titulo TEXT NOT NULL,
  autor_id INTEGER,
  genero TEXT NOT NULL,
  precio REAL NOT NULL,
  stock INTEGER NOT NULL,
  FOREIGN KEY (autor_id) REFERENCES autores(id)
);

INSERT INTO autores (id, nombre, pais, anio_nacimiento) VALUES
(1, 'Gabriel García Márquez', 'Colombia', 1927),
(2, 'Isabel Allende', 'Chile', 1942),
(3, 'Jorge Luis Borges', 'Argentina', 1899),
(4, 'Mario Vargas Llosa', 'Perú', 1936),
(5, 'Julio Cortázar', 'Argentina', 1914);

INSERT INTO libros (id, titulo, autor_id, genero, precio, stock) VALUES
(1, 'Cien Años de Soledad', 1, 'Novela', 24.99, 15),
(2, 'El Amor en los Tiempos del Cólera', 1, 'Novela', 19.50, 8),
(3, 'La Casa de los Espíritus', 2, 'Ficción', 21.00, 12),
(4, 'Ficciones', 3, 'Cuentos', 18.00, 0),
(5, 'El Aleph', 3, 'Cuentos', 17.50, 5),
(6, 'La Ciudad y los Perros', 4, 'Novela', 22.00, 10),
(7, 'Rayuela', 5, 'Novela', 25.00, 3),
(8, 'Historias de Cronopios y de Famas', 5, 'Humor', 15.00, 0);
`,
    challenges: [
      {
        id: 'reto-01-01',
        title: 'Inspección de Inventario',
        subtitle: 'Tu primer SELECT en la escena',
        theory: {
          concept: '¿Qué es SELECT y cómo funciona?',
          explanation: 'En SQL, una base de datos almacena información organizada en tablas (similares a hojas de cálculo con filas y columnas). La instrucción SELECT es el comando fundamental de lectura: le ordena al motor de base de datos qué información deseas extraer. La cláusula FROM especifica en qué tabla se encuentran esos datos. El asterisco (*) actúa como un comodín universal que significa "todas las columnas disponibles".',
          syntax: 'SELECT * FROM nombre_tabla;',
          inPlainSpanish: 'Muéstrame todas las columnas de cada registro almacenado en la tabla libros.',
          detectiveTip: 'En SQL no importan las mayúsculas o minúsculas (SELECT es igual a select), pero por convención y legibilidad profesional, escribimos los comandos en MAYÚSCULAS y las tablas en minúsculas. Finaliza siempre con un punto y coma (;).'
        },
        storyContext: 'El auditor general sospecha que la base de datos de la librería tiene inconsistencias. Tu primera tarea como Detective de Datos es inspeccionar toda la lista de libros registrados.',
        objective: 'Selecciona todas las columnas de la tabla "libros".',
        canonicalQuery: 'SELECT * FROM libros;',
        initialQuery: '-- Escribe tu consulta abajo para ver todos los libros:\n',
        hints: [
          'Utiliza el asterisco (*) para indicar que deseas todas las columnas.',
          'La estructura básica es: SELECT * FROM nombre_tabla;'
        ],
        requiredKeywords: ['SELECT', 'FROM'],
        xpReward: 50
      },
      {
        id: 'reto-01-02',
        title: 'Columnas Selectivas',
        subtitle: 'Filtrando información relevante',
        theory: {
          concept: 'Selección de columnas específicas',
          explanation: 'En sistemas con millones de datos, pedir todas las columnas con "*" desperdicia memoria y satura la pantalla. Para extraer solo los datos pertinentes, reemplazas el asterisco por los nombres exactos de las columnas que requieres, separadas por una coma (,).',
          syntax: 'SELECT campo1, campo2 FROM nombre_tabla;',
          inPlainSpanish: 'Tráeme únicamente el título y el precio de cada libro, ignorando el resto de campos.',
          detectiveTip: 'No coloques una coma después de la última columna antes del FROM. El orden en el que escribas las columnas determinará el orden en que aparecerán en la tabla de resultados.'
        },
        storyContext: 'El gerente no necesita ver todos los detalles técnicos. Solo te pide una lista limpia con el título del libro y su precio de venta.',
        objective: 'Obtén únicamente las columnas "titulo" y "precio" de la tabla "libros".',
        canonicalQuery: 'SELECT titulo, precio FROM libros;',
        initialQuery: '-- Escribe tu consulta SQL aquí:\n',
        hints: [
          'En lugar de *, separa por comas los nombres exactos de las columnas.',
          'Ejemplo: SELECT columna1, columna2 FROM tabla;'
        ],
        requiredKeywords: ['SELECT', 'FROM'],
        xpReward: 60
      },
      {
        id: 'reto-01-03',
        title: 'Los Libros Agotados',
        subtitle: 'El filtro WHERE en acción',
        theory: {
          concept: 'La Cláusula WHERE: El colador de filas',
          explanation: 'Por defecto, SELECT trae todas las filas de la tabla. Para aislar únicamente los registros que cumplen una condición particular, usamos WHERE. Actúa como un colador: examina cada fila y solo devuelve aquellas donde la condición sea verdadera (por ejemplo: stock = 0, o precio > 50).',
          syntax: 'SELECT campo1, campo2 FROM nombre_tabla WHERE condicion_de_filtro;',
          inPlainSpanish: 'Selecciona el título y género de la tabla libros, pero ÚNICAMENTE de aquellos libros cuyo stock sea igual a 0.',
          detectiveTip: 'En SQL, la comparación de igualdad se escribe con un solo signo igual (=), a diferencia de lenguajes como JavaScript o Python que emplean (==).'
        },
        storyContext: 'Hay clientes molestos porque buscan libros que no están disponibles. Necesitas identificar con urgencia los títulos que tienen un stock exactamente igual a 0.',
        objective: 'Obtén el "titulo" y el "genero" de todos los libros cuyo "stock" sea igual a 0.',
        canonicalQuery: 'SELECT titulo, genero FROM libros WHERE stock = 0;',
        initialQuery: '-- Escribe tu consulta SQL aquí:\n',
        hints: [
          'Añade la cláusula WHERE al final para condicionar las filas.',
          'Usa el operador de igualdad: WHERE stock = 0'
        ],
        requiredKeywords: ['WHERE'],
        xpReward: 70
      },
      {
        id: 'reto-01-04',
        title: 'Libros Económicos y Disponibles',
        subtitle: 'Combinando condiciones con AND',
        theory: {
          concept: 'Operador Lógico AND: Requisitos simultáneos',
          explanation: 'En muchas investigaciones necesitas que se cumplan dos o más reglas al mismo tiempo. El operador AND exige que la fila cumpla la condición izquierda Y la condición derecha simultáneamente. Recuerda: las columnas en el SELECT se separan SIEMPRE por comas (titulo, precio, stock). La palabra AND se reserva exclusivamente para la cláusula WHERE.',
          syntax: 'SELECT campo1, campo2, campo3 FROM nombre_tabla WHERE condicion_A AND condicion_B;',
          inPlainSpanish: 'De la tabla libros, tráeme las columnas titulo, precio y stock (separadas con comas), pero únicamente de las filas donde el precio sea menor a 20 Y el stock sea mayor a 0.',
          detectiveTip: '¡Trampa común de principiante! En español decimos "quiero precio Y stock", pero en SQL las columnas en el SELECT NUNCA se separan con AND, sino exclusivamente con comas (,). Ejemplo: SELECT titulo, precio, stock. La palabra AND solo se usa dentro del WHERE para unir condiciones.'
        },
        storyContext: 'La librería lanzará una promoción de libros accesibles. Debes listar los títulos que cuesten menos de 20.00 y que además tengan al menos 1 unidad en stock (stock > 0).',
        objective: 'Selecciona "titulo", "precio" y "stock" de los libros con precio < 20.00 y stock > 0.',
        canonicalQuery: 'SELECT titulo, precio, stock FROM libros WHERE precio < 20.00 AND stock > 0;',
        initialQuery: '-- Escribe tu consulta SQL aquí:\n',
        hints: [
          'En el SELECT, separa las 3 columnas con comas: SELECT titulo, precio, stock FROM libros',
          'En el WHERE, une ambas condiciones con AND: WHERE precio < 20.00 AND stock > 0'
        ],
        requiredKeywords: ['WHERE', 'AND'],
        xpReward: 80
      },
      {
        id: 'reto-01-05',
        title: 'Ranking de Precios',
        subtitle: 'Ordenando con ORDER BY',
        theory: {
          concept: 'Cláusula ORDER BY: Ordenamiento de datos',
          explanation: 'Las bases de datos relacionales no garantizan ningún orden físico al almacenar filas. Para ordenar el resultado devuelto, añadimos ORDER BY al final. Puedes ordenar de forma ascendente (menor a mayor: ASC) o descendente (mayor a menor: DESC).',
          syntax: 'SELECT campo1, campo2 FROM nombre_tabla ORDER BY campo_criterio [ASC | DESC];',
          inPlainSpanish: 'Devuélveme los títulos y precios ordenados desde el más caro hasta el más barato.',
          detectiveTip: 'Si no escribes nada, SQL asume ASC (ascendente) por defecto. Para poner los valores más altos arriba, escribe explícitamente DESC.'
        },
        storyContext: 'Para reorganizar la vidriera principal, el dueño quiere ver los libros ordenados desde el más caro hasta el más barato.',
        objective: 'Selecciona "titulo" y "precio" de todos los libros ordenados por "precio" de forma descendente (DESC).',
        canonicalQuery: 'SELECT titulo, precio FROM libros ORDER BY precio DESC;',
        initialQuery: '-- Escribe tu consulta SQL aquí:\n',
        hints: [
          'Usa ORDER BY columna DESC para ordenar de mayor a menor.',
          'Sintaxis: SELECT titulo, precio FROM libros ORDER BY precio DESC;'
        ],
        requiredKeywords: ['ORDER BY', 'DESC'],
        strictOrder: true,
        xpReward: 90
      }
    ]
  },
  {
    id: 'modulo-02',
    number: 2,
    title: 'Agregaciones y Agrupaciones',
    caseName: 'Caso #02: La Fuga de Métricas en el Streaming',
    description: 'Descubre qué artistas generan más reproducciones y calcula promedios y totales financieros con COUNT, SUM, AVG y GROUP BY.',
    schemaSql: `
CREATE TABLE artistas (
  id INTEGER PRIMARY KEY,
  nombre TEXT NOT NULL,
  pais TEXT NOT NULL
);

CREATE TABLE canciones (
  id INTEGER PRIMARY KEY,
  titulo TEXT NOT NULL,
  artista_id INTEGER,
  duracion_segundos INTEGER NOT NULL,
  reproducciones INTEGER NOT NULL,
  FOREIGN KEY (artista_id) REFERENCES artistas(id)
);

INSERT INTO artistas (id, nombre, pais) VALUES
(1, 'Queen', 'Reino Unido'),
(2, 'Michael Jackson', 'Estados Unidos'),
(3, 'Soda Stereo', 'Argentina'),
(4, 'a-ha', 'Noruega');

INSERT INTO canciones (id, titulo, artista_id, duracion_segundos, reproducciones) VALUES
(1, 'Another One Bites the Dust', 1, 215, 1450000),
(2, 'Radio Ga Ga', 1, 343, 980000),
(3, 'Billie Jean', 2, 294, 1950000),
(4, 'Thriller', 2, 357, 1720000),
(5, 'Beat It', 2, 258, 1380000),
(6, 'Persiana Americana', 3, 293, 1250000),
(7, 'Cuando Pase el Temblor', 3, 229, 1100000),
(8, 'Take On Me', 4, 225, 1850000),
(9, 'The Sun Always Shines on T.V.', 4, 306, 890000);
`,
    challenges: [
      {
        id: 'reto-02-01',
        title: 'Conteo Total del Catálogo',
        subtitle: 'La función COUNT en acción',
        theory: {
          concept: 'Funciones de Agregación: COUNT() y Alias (AS)',
          explanation: 'Una función de agregación procesa múltiples filas y resume el resultado en un único valor matemático. COUNT(*) cuenta la cantidad total de filas que coinciden con la consulta. Para evitar que la columna se llame feamente "COUNT(*)", usamos la palabra clave AS para asignarle un alias legible.',
          syntax: 'SELECT COUNT(*) AS nombre_del_alias FROM nombre_tabla;',
          inPlainSpanish: 'Cuenta cuántas canciones existen en total y renombra esa columna resultante como total_canciones.',
          detectiveTip: 'El alias creado con AS solo renombra la columna para la vista o reporte; no modifica la estructura de la tabla en el disco.'
        },
        storyContext: 'El nuevo inversionista quiere saber exactamente cuántas pistas hay cargadas en el catálogo de la plataforma.',
        objective: 'Calcula el número total de canciones en la tabla "canciones" dándole el alias "total_canciones".',
        canonicalQuery: 'SELECT COUNT(*) AS total_canciones FROM canciones;',
        initialQuery: '-- Escribe tu consulta SQL aquí:\n',
        hints: [
          'Usa COUNT(*) para contar todas las filas.',
          'Recuerda renombrar la columna calculada con AS total_canciones'
        ],
        requiredKeywords: ['COUNT', 'AS'],
        xpReward: 60
      },
      {
        id: 'reto-02-02',
        title: 'El Gran Total de Reproducciones',
        subtitle: 'Suma agregada con SUM',
        theory: {
          concept: 'Función SUM(): Sumatoria matemática',
          explanation: 'A diferencia de COUNT (que cuenta cuántas filas hay), SUM(columna) suma los valores numéricos contenidos dentro de esa columna a lo largo de todas las filas. Es ideal para calcular totales financieros, puntos acumulados o contadores de reproducciones.',
          syntax: 'SELECT SUM(columna_numerica) AS nombre_del_alias FROM nombre_tabla;',
          inPlainSpanish: 'Suma todos los números de la columna reproducciones y entrégame el gran acumulado total.',
          detectiveTip: 'Si alguna fila contiene un valor nulo (NULL), la función SUM lo ignora de forma segura sin provocar errores.'
        },
        storyContext: 'Para calcular las regalías que debe pagar el servicio de streaming, el equipo financiero necesita saber la suma total de reproducciones de todas las canciones combinadas.',
        objective: 'Calcula la suma total de "reproducciones" de la tabla "canciones" con el alias "total_reproducciones".',
        canonicalQuery: 'SELECT SUM(reproducciones) AS total_reproducciones FROM canciones;',
        initialQuery: '-- Escribe tu consulta SQL aquí:\n',
        hints: [
          'Usa la función agregada SUM(columna).',
          'Sintaxis: SELECT SUM(reproducciones) AS total_reproducciones FROM canciones;'
        ],
        requiredKeywords: ['SUM'],
        xpReward: 70
      },
      {
        id: 'reto-02-03',
        title: 'Canciones por Artista',
        subtitle: 'Agrupando con GROUP BY',
        theory: {
          concept: 'Cláusula GROUP BY: Consolidación por categorías',
          explanation: 'Hasta ahora las funciones como COUNT() calculaban el total global de toda la tabla. Pero ¿qué pasa si queremos el total individual por cada categoría (ej. cuántas canciones tiene cada artista)? GROUP BY agrupa las filas que comparten el mismo valor y calcula la agregación por separado para cada grupo.',
          syntax: 'SELECT columna_agrupadora, COUNT(*) AS alias_total FROM nombre_tabla GROUP BY columna_agrupadora;',
          inPlainSpanish: 'Agrupa las pistas por artista_id y calcula cuántas canciones le pertenecen a cada artista.',
          detectiveTip: 'Regla de oro: Cualquier columna que coloques en el SELECT que no esté dentro de una función de agregación (como COUNT o SUM) DEBE estar listada en el GROUP BY.'
        },
        storyContext: 'Se está preparando un informe de productividad discográfica. Queremos ver cuántas canciones tiene cada artista_id en la base de datos.',
        objective: 'Selecciona "artista_id" y el conteo de canciones con el alias "cantidad_canciones" agrupado por "artista_id".',
        canonicalQuery: 'SELECT artista_id, COUNT(*) AS cantidad_canciones FROM canciones GROUP BY artista_id;',
        initialQuery: '-- Escribe tu consulta SQL aquí:\n',
        hints: [
          'Coloca GROUP BY artista_id al final de tu consulta.',
          'Selecciona tanto la columna por la que agrupas como la función COUNT(*).'
        ],
        requiredKeywords: ['GROUP BY', 'COUNT'],
        xpReward: 80
      },
      {
        id: 'reto-02-04',
        title: 'El Filtro de Grupos (HAVING)',
        subtitle: 'Filtrando grupos con más de 2 temas',
        theory: {
          concept: 'Cláusula HAVING: Filtro de agregaciones',
          explanation: '¿Por qué no podemos usar WHERE para filtrar un COUNT(*)? Porque WHERE filtra filas individuales ANTES de que se agrupen. Para filtrar grupos calculados DESPUÉS de hacer el GROUP BY (ej. solo artistas que tengan más de 2 temas), SQL creó la cláusula HAVING.',
          syntax: 'SELECT columna_agrupada, COUNT(*) FROM nombre_tabla GROUP BY columna_agrupada HAVING COUNT(*) > valor_minimo;',
          inPlainSpanish: 'Agrupa por artista, cuenta sus pistas y consérvame ÚNICAMENTE los artistas cuyo conteo supere los 2 temas.',
          detectiveTip: 'Mnemotecnia esencial: WHERE filtra filas individuales antes de agrupar. HAVING filtra grupos ya consolidados después de agrupar.'
        },
        storyContext: 'Solo queremos premiar a los artistas prolíficos: aquellos que tengan estrictamente más de 2 canciones en la base de datos.',
        objective: 'Muestra "artista_id" y "COUNT(*) AS total" de aquellos artistas que tengan más de 2 canciones utilizando HAVING.',
        canonicalQuery: 'SELECT artista_id, COUNT(*) AS total FROM canciones GROUP BY artista_id HAVING COUNT(*) > 2;',
        initialQuery: '-- Escribe tu consulta SQL aquí:\n',
        hints: [
          'WHERE filtra filas individuales, mientras que HAVING filtra resultados ya agrupados.',
          'Coloca HAVING COUNT(*) > 2 inmediatamente después de GROUP BY artista_id.'
        ],
        requiredKeywords: ['GROUP BY', 'HAVING'],
        xpReward: 95
      }
    ]
  },
  {
    id: 'modulo-03',
    number: 3,
    title: 'Relaciones y Cruzado de Tablas',
    caseName: 'Caso #03: El Vínculo Perdido del E-Commerce',
    description: 'Une tablas maestras y de detalle mediante INNER JOIN y LEFT JOIN para reconstruir el historial de clientes y pedidos.',
    schemaSql: `
CREATE TABLE clientes (
  id INTEGER PRIMARY KEY,
  nombre TEXT NOT NULL,
  ciudad TEXT NOT NULL
);

CREATE TABLE pedidos (
  id INTEGER PRIMARY KEY,
  cliente_id INTEGER,
  monto REAL NOT NULL,
  fecha TEXT NOT NULL,
  FOREIGN KEY (cliente_id) REFERENCES clientes(id)
);

INSERT INTO clientes (id, nombre, ciudad) VALUES
(1, 'Mateo Gómez', 'Madrid'),
(2, 'Valentina Silva', 'Buenos Aires'),
(3, 'Lucas Fernández', 'Santiago'),
(4, 'Sofía Morales', 'Bogotá'),
(5, 'Diego Navarro', 'Ciudad de México');

INSERT INTO pedidos (id, cliente_id, monto, fecha) VALUES
(101, 1, 150.00, '2026-11-01'),
(102, 1, 85.50, '2026-11-05'),
(103, 2, 320.00, '2026-11-10'),
(104, 4, 45.00, '2026-11-12'),
(105, 4, 199.90, '2026-11-15');
-- Notar que Lucas Fernández (3) y Diego Navarro (5) aún no tienen pedidos
`,
    challenges: [
      {
        id: 'reto-03-01',
        title: 'El Primer Cruce: INNER JOIN',
        subtitle: 'Uniendo clientes con sus pedidos',
        theory: {
          concept: 'INNER JOIN: El puente entre dos tablas',
          explanation: 'En las bases de datos relacionales, la información se divide en múltiples tablas para evitar duplicar datos (los datos del cliente están en "clientes", y sus compras en "pedidos"). INNER JOIN cruza ambas tablas buscando la coincidencia exacta donde la clave primaria coincide con la clave foránea mediante la palabra clave ON.',
          syntax: 'SELECT t1.campo_a, t2.campo_b FROM tabla_1 t1 INNER JOIN tabla_2 t2 ON t1.id = t2.tabla_1_id;',
          inPlainSpanish: 'Empareja a cada cliente con sus pedidos haciendo coincidir c.id con p.cliente_id, y muéstrame el nombre junto al monto gastado.',
          detectiveTip: 'INNER JOIN es exclusivo: solo devuelve filas que tengan coincidencia en AMBAS tablas. Si un cliente no tiene compras, queda fuera del resultado.'
        },
        storyContext: 'El departamento de logística necesita emitir las facturas. Necesitamos una lista con el nombre del cliente y el monto de cada pedido que haya realizado.',
        objective: 'Selecciona "c.nombre" y "p.monto" uniendo la tabla "clientes c" con "pedidos p" usando INNER JOIN.',
        canonicalQuery: 'SELECT c.nombre, p.monto FROM clientes c INNER JOIN pedidos p ON c.id = p.cliente_id;',
        initialQuery: '-- Escribe tu consulta SQL aquí:\n',
        hints: [
          'Usa alias cortos como "clientes c" y "pedidos p" para que tu código sea más limpio.',
          'La condición de unión es: ON c.id = p.cliente_id'
        ],
        requiredKeywords: ['JOIN', 'ON'],
        xpReward: 85
      },
      {
        id: 'reto-03-02',
        title: 'Clientes sin Compras (LEFT JOIN)',
        subtitle: 'Detectando oportunidades con valores NULL',
        theory: {
          concept: 'LEFT JOIN e IS NULL: Descubrir ausencias',
          explanation: 'A diferencia de INNER JOIN, LEFT JOIN garantiza que TODOS los registros de la tabla izquierda (clientes) aparezcan, incluso si NO tienen pedidos en la tabla derecha. Cuando no hay pedidos, sus columnas se rellenan con NULL. Filtrando con WHERE p.id IS NULL descubres exactamente qué clientes nunca han comprado.',
          syntax: 'SELECT t1.campo_a, t1.campo_b FROM tabla_1 t1 LEFT JOIN tabla_2 t2 ON t1.id = t2.tabla_1_id WHERE t2.id IS NULL;',
          inPlainSpanish: 'Trae a todos los clientes e intenta emparejar sus pedidos. Luego quédate únicamente con los que tengan el pedido vacío (NULL).',
          detectiveTip: 'En SQL nunca se escribe "= NULL". Para validar si un dato está ausente o vacío, la única sintaxis válida es IS NULL (o IS NOT NULL).'
        },
        storyContext: 'Marketing quiere lanzar una campaña especial para clientes que se registraron pero NUNCA han realizado una compra. Debes encontrar quiénes son.',
        objective: 'Selecciona el "nombre" y "ciudad" de los clientes que NO tienen ningún pedido registrado (donde p.id IS NULL).',
        canonicalQuery: 'SELECT c.nombre, c.ciudad FROM clientes c LEFT JOIN pedidos p ON c.id = p.cliente_id WHERE p.id IS NULL;',
        initialQuery: '-- Escribe tu consulta SQL aquí:\n',
        hints: [
          'Usa LEFT JOIN para traer a TODOS los clientes aunque no tengan pedidos.',
          'Filtra en el WHERE con la condición "p.id IS NULL".'
        ],
        requiredKeywords: ['LEFT JOIN', 'IS NULL'],
        xpReward: 100
      }
    ]
  },
  {
    id: 'modulo-04',
    number: 4,
    title: 'Manipulación y Modificación de Datos (DML)',
    caseName: 'Caso #04: La Auditoría del Inventario en Quiebra',
    description: 'Aprende a insertar registros nuevos, actualizar precios y depurar inconsistencias en un almacén bajo intervención contable.',
    schemaSql: `
CREATE TABLE almacen (
  id INTEGER PRIMARY KEY,
  producto TEXT NOT NULL,
  categoria TEXT NOT NULL,
  precio REAL NOT NULL,
  stock INTEGER NOT NULL
);

INSERT INTO almacen (id, producto, categoria, precio, stock) VALUES
(1, 'Laptop Ultrabook', 'Tecnología', 999.99, 12),
(2, 'Auriculares Pro', 'Audio', 79.99, 25),
(3, 'Monitor 27 Pulgadas', 'Tecnología', 249.50, 6),
(4, 'Teclado Mecánico', 'Accesorios', 55.00, 18),
(5, 'Cable USB Defectuoso', 'Accesorios', 4.99, 0);
`,
    challenges: [
      {
        id: 'reto-04-01',
        title: 'El Registro Oculto (INSERT INTO)',
        subtitle: 'Incorporando un nuevo producto al almacén',
        theory: {
          concept: 'INSERT INTO: Añadir filas nuevas a la base de datos',
          explanation: 'La instrucción INSERT INTO te permite registrar nueva información en una tabla. Se define primero la tabla y las columnas entre paréntesis, seguida de VALUES y los valores a insertar en el mismo orden exacto.',
          syntax: 'INSERT INTO tabla (col1, col2, col3) VALUES (val1, val2, val3); SELECT * FROM tabla;',
          inPlainSpanish: 'Agrega a la tabla almacen un nuevo producto con los valores indicados y luego muéstrame el inventario.',
          detectiveTip: 'Los valores de texto van entre comillas simples (\'texto\'). Los números enteros y decimales van sin comillas. Finaliza cada sentencia con punto y coma (;).'
        },
        storyContext: 'El equipo de recepción encontró una caja sin registrar en la aduana con una "Cámara 4K". Debes insertarla en el inventario oficial.',
        objective: 'Inserta el producto con id = 6, producto = \'Cámara 4K\', categoria = \'Fotografía\', precio = 450.00, stock = 8. Luego ejecuta "SELECT * FROM almacen;" para verificar el ingreso.',
        canonicalQuery: "INSERT INTO almacen (id, producto, categoria, precio, stock) VALUES (6, 'Cámara 4K', 'Fotografía', 450.00, 8); SELECT * FROM almacen;",
        initialQuery: '-- Escribe tu sentencia INSERT y luego tu SELECT aquí:\n',
        hints: [
          "Recuerda la sintaxis: INSERT INTO almacen (id, producto, categoria, precio, stock) VALUES (6, 'Cámara 4K', 'Fotografía', 450.00, 8);",
          'Agrega al final: SELECT * FROM almacen;'
        ],
        requiredKeywords: ['INSERT', 'INTO', 'VALUES', 'SELECT'],
        timeLimitSeconds: 75,
        xpReward: 110
      },
      {
        id: 'reto-04-02',
        title: 'Ajuste de Precios de Emergencia (UPDATE)',
        subtitle: 'Modificando registros con condición estricta',
        theory: {
          concept: 'UPDATE ... WHERE: Modificar información con precisión',
          explanation: 'UPDATE permite modificar los valores de columnas en registros existentes. Se especifica qué columna cambia con SET y cuál es su nuevo valor. La cláusula WHERE es imprescindible: si omites el WHERE, ¡modificarás todas las filas de la tabla!',
          syntax: 'UPDATE tabla SET columna = nuevo_valor WHERE condicion; SELECT * FROM tabla WHERE condicion;',
          inPlainSpanish: 'Actualiza el precio a 89.99 únicamente para el producto con id = 2 y muéstramelo.',
          detectiveTip: 'El mayor terror de un administrador DBA es ejecutar un UPDATE sin WHERE. Escribe siempre primero el WHERE para asegurar qué fila vas a impactar.'
        },
        storyContext: 'La gerencia aprobó un nuevo precio de venta para los "Auriculares Pro" (id = 2). Debes actualizar su precio a 89.99.',
        objective: 'Actualiza el precio a 89.99 para el producto con id = 2 en la tabla "almacen". Luego ejecuta "SELECT * FROM almacen WHERE id = 2;".',
        canonicalQuery: 'UPDATE almacen SET precio = 89.99 WHERE id = 2; SELECT * FROM almacen WHERE id = 2;',
        initialQuery: '-- Escribe tu sentencia UPDATE y tu SELECT aquí:\n',
        hints: [
          'Usa: UPDATE almacen SET precio = 89.99 WHERE id = 2;',
          'Finaliza con: SELECT * FROM almacen WHERE id = 2;'
        ],
        requiredKeywords: ['UPDATE', 'SET', 'WHERE', 'SELECT'],
        timeLimitSeconds: 60,
        xpReward: 115
      },
      {
        id: 'reto-04-03',
        title: 'Depuración Forense de Mermas (DELETE)',
        subtitle: 'Eliminando registros obsoletos con stock en cero',
        theory: {
          concept: 'DELETE FROM ... WHERE: Purgar registros específicos',
          explanation: 'La sentencia DELETE elimina físicamente filas de la base de datos. Al igual que UPDATE, SIEMPRE debe acompañarse de WHERE para limitar el alcance del borrado exclusivamente a los registros que cumplen la condición.',
          syntax: 'DELETE FROM tabla WHERE condicion; SELECT * FROM tabla;',
          inPlainSpanish: 'Elimina de la tabla almacen todos los productos cuyo stock sea igual a 0, y luego lista los productos que sobrevivieron.',
          detectiveTip: 'Una vez que ejecutas DELETE sin transacción de respaldo, los datos desaparecen para siempre. Asegúrate de probar primero con un SELECT antes de lanzar el DELETE.'
        },
        storyContext: 'El auditor exige retirar del sistema todos los artículos con stock agotado (stock = 0) para cerrar el balance mensual.',
        objective: 'Elimina de "almacen" los registros donde stock = 0. Luego ejecuta "SELECT * FROM almacen;" para confirmar los productos activos.',
        canonicalQuery: 'DELETE FROM almacen WHERE stock = 0; SELECT * FROM almacen;',
        initialQuery: '-- Escribe tu sentencia DELETE y tu SELECT aquí:\n',
        hints: [
          'Escribe: DELETE FROM almacen WHERE stock = 0;',
          'Añade después: SELECT * FROM almacen;'
        ],
        requiredKeywords: ['DELETE', 'FROM', 'WHERE', 'SELECT'],
        timeLimitSeconds: 60,
        xpReward: 120
      }
    ]
  },
  {
    id: 'modulo-05',
    number: 5,
    title: 'Diseño y Definición de Estructuras (DDL)',
    caseName: 'Caso #05: La Red Social en Escala',
    description: 'Aprende a crear tablas con restricciones de integridad (PRIMARY KEY, NOT NULL, DEFAULT) y modificar esquemas con ALTER TABLE.',
    schemaSql: `
CREATE TABLE usuarios (
  id INTEGER PRIMARY KEY,
  usuario TEXT NOT NULL,
  email TEXT NOT NULL
);

INSERT INTO usuarios (id, usuario, email) VALUES
(1, 'sofia_dev', 'sofia@red.io'),
(2, 'matias_db', 'matias@red.io'),
(3, 'lucia_qa', 'lucia@red.io');
`,
    challenges: [
      {
        id: 'reto-05-01',
        title: 'Fundando la Red (CREATE TABLE)',
        subtitle: 'Bases de datos, tablas, columnas y tipos de datos',
        theory: {
          concept: 'CREATE DATABASE & CREATE TABLE: Tipos de Datos y Estructura',
          explanation: 'En motores servidor (MySQL/PostgreSQL) primero ejecutas "CREATE DATABASE red_social; USE red_social;" para crear el contenedor. En SQLite la base de datos ya está abierta en memoria y pasamos directo a diseñar las tablas con CREATE TABLE. Cada columna exige un nombre, un TIPO DE DATO (INTEGER = enteros, TEXT/VARCHAR = texto, REAL/DECIMAL = decimales, DATE = fechas, BLOB = binarios) y restricciones como PRIMARY KEY (ID único), NOT NULL (obligatorio) y DEFAULT (valor automático).',
          syntax: 'CREATE TABLE nombre_tabla (id INTEGER PRIMARY KEY, campo TEXT NOT NULL, contador INTEGER DEFAULT 0);',
          inPlainSpanish: 'Crea una tabla nueva llamada publicaciones definiendo cada columna, su tipo de dato exacto y sus reglas.',
          detectiveTip: 'Elegir bien los tipos de datos desde el día 1 evita errores de cálculo y ahorra gigabytes de disco. INTEGER PRIMARY KEY genera IDs únicos automáticamente.'
        },
        storyContext: 'La red social se expande y requiere una tabla para almacenar las publicaciones de sus usuarios.',
        objective: 'Crea la tabla "publicaciones" con: id INTEGER PRIMARY KEY, usuario_id INTEGER, contenido TEXT NOT NULL, likes INTEGER DEFAULT 0. Luego ejecuta "SELECT name FROM sqlite_master WHERE type=\'table\' AND name=\'publicaciones\';".',
        canonicalQuery: "CREATE TABLE publicaciones (id INTEGER PRIMARY KEY, usuario_id INTEGER, contenido TEXT NOT NULL, likes INTEGER DEFAULT 0); SELECT name FROM sqlite_master WHERE type='table' AND name='publicaciones';",
        initialQuery: '-- Escribe tu CREATE TABLE y verificación aquí:\n',
        hints: [
          'La sentencia de creación es: CREATE TABLE publicaciones (id INTEGER PRIMARY KEY, usuario_id INTEGER, contenido TEXT NOT NULL, likes INTEGER DEFAULT 0);',
          "La verificación es: SELECT name FROM sqlite_master WHERE type='table' AND name='publicaciones';"
        ],
        requiredKeywords: ['CREATE', 'TABLE', 'PRIMARY KEY'],
        timeLimitSeconds: 90,
        xpReward: 130
      },
      {
        id: 'reto-05-02',
        title: 'Expansión de Perfiles (ALTER TABLE)',
        subtitle: 'Agregando nuevas columnas con valores por defecto',
        theory: {
          concept: 'ALTER TABLE ADD COLUMN: Evolución del modelo de datos',
          explanation: 'Los sistemas vivos evolucionan. ALTER TABLE te permite modificar una tabla existente sin tener que borrarla o perder los datos existentes. Con ADD COLUMN puedes sumar una nueva columna asignándole un valor DEFAULT.',
          syntax: 'ALTER TABLE tabla ADD COLUMN nombre_columna TIPO DEFAULT valor; SELECT * FROM tabla;',
          inPlainSpanish: 'Añade a la tabla usuarios la columna rol con valor por defecto \'miembro\'.',
          detectiveTip: 'Al usar DEFAULT en una nueva columna, SQLite rellenará automáticamente las filas ya existentes con ese valor.'
        },
        storyContext: 'Para implementar permisos y moderación, el equipo de seguridad necesita que cada usuario tenga una columna "rol".',
        objective: 'Agrega a la tabla "usuarios" una columna "rol" de tipo TEXT con DEFAULT \'miembro\'. Luego ejecuta "SELECT * FROM usuarios;".',
        canonicalQuery: "ALTER TABLE usuarios ADD COLUMN rol TEXT DEFAULT 'miembro'; SELECT * FROM usuarios;",
        initialQuery: '-- Escribe tu sentencia ALTER TABLE y SELECT aquí:\n',
        hints: [
          "Usa: ALTER TABLE usuarios ADD COLUMN rol TEXT DEFAULT 'miembro';",
          'Añade después: SELECT * FROM usuarios;'
        ],
        requiredKeywords: ['ALTER', 'TABLE', 'ADD', 'COLUMN'],
        timeLimitSeconds: 70,
        xpReward: 135
      },
      {
        id: 'reto-05-03',
        title: 'Reglas e Integridad (FOREIGN KEY & CHECK)',
        subtitle: 'Conectando tablas y validando rangos desde el esquema',
        theory: {
          concept: 'Restricciones Relacionales: FOREIGN KEY, UNIQUE y CHECK',
          explanation: 'Una base de datos profesional no confía solo en el código de la app: protege sus propios datos con restricciones. FOREIGN KEY (clave foránea) obliga a que un valor exista en otra tabla (ej. un comentario debe pertenecer a un usuario real), UNIQUE impide duplicados (como emails repetidos) y CHECK valida reglas de negocio (como puntuaciones entre 1 y 5).',
          syntax: 'CREATE TABLE hija (id INTEGER PRIMARY KEY, padre_id INTEGER NOT NULL, nota INTEGER CHECK(nota >= 1 AND nota <= 5), FOREIGN KEY (padre_id) REFERENCES padre(id));',
          inPlainSpanish: 'Crea la tabla comentarios asegurando que cada comentario pertenezca a un usuario existente y tenga una puntuación válida del 1 al 5.',
          detectiveTip: 'Las claves foráneas (FOREIGN KEY) son el pegamento del modelo relacional: impiden datos huérfanos en producción.'
        },
        storyContext: 'La red social lanzará reseñas verificadas. Debes diseñar la tabla "comentarios" con validación de puntuación (1 a 5) y enlace obligatorio a "usuarios(id)".',
        objective: 'Crea la tabla "comentarios" con: id INTEGER PRIMARY KEY, usuario_id INTEGER NOT NULL, texto TEXT NOT NULL, puntuacion INTEGER CHECK(puntuacion >= 1 AND puntuacion <= 5) y FOREIGN KEY (usuario_id) REFERENCES usuarios(id). Verifica con "SELECT name FROM sqlite_master WHERE type=\'table\' AND name=\'comentarios\';".',
        canonicalQuery: "CREATE TABLE comentarios (id INTEGER PRIMARY KEY, usuario_id INTEGER NOT NULL, texto TEXT NOT NULL, puntuacion INTEGER CHECK(puntuacion >= 1 AND puntuacion <= 5), FOREIGN KEY (usuario_id) REFERENCES usuarios(id)); SELECT name FROM sqlite_master WHERE type='table' AND name='comentarios';",
        initialQuery: '-- Define la tabla comentarios con CHECK y FOREIGN KEY:\n',
        hints: [
          'Incluye: puntuacion INTEGER CHECK(puntuacion >= 1 AND puntuacion <= 5)',
          'Añade la relación al final: FOREIGN KEY (usuario_id) REFERENCES usuarios(id)'
        ],
        requiredKeywords: ['CREATE', 'TABLE', 'CHECK', 'FOREIGN KEY', 'REFERENCES'],
        timeLimitSeconds: 95,
        xpReward: 145
      }
    ]
  },
  {
    id: 'modulo-06',
    number: 6,
    title: 'Subconsultas y Tablas Temporales (CTEs)',
    caseName: 'Caso #06: El Organigrama Corporativo Secreto',
    description: 'Desglosa consultas complejas en pasos lógicos usando subconsultas correlacionadas y la elegante cláusula WITH (Common Table Expressions).',
    schemaSql: `
CREATE TABLE empleados (
  id INTEGER PRIMARY KEY,
  nombre TEXT NOT NULL,
  departamento TEXT NOT NULL,
  salario REAL NOT NULL
);

INSERT INTO empleados (id, nombre, departamento, salario) VALUES
(1, 'Carlos Mendoza', 'Tecnología', 62000),
(2, 'Marta Ibáñez', 'Tecnología', 48000),
(3, 'Luis Domínguez', 'Ventas', 32000),
(4, 'Valeria Rivas', 'Dirección', 85000),
(5, 'Esteban Morales', 'Ventas', 29000),
(6, 'Elena Fuentes', 'Tecnología', 54000);
`,
    challenges: [
      {
        id: 'reto-06-01',
        title: 'Sueldos por Encima del Promedio',
        subtitle: 'Subconsultas escalares en la cláusula WHERE',
        theory: {
          concept: 'Subconsultas en WHERE: Filtros dinámicos basados en cálculos',
          explanation: 'Una subconsulta es una consulta dentro de otra consulta encerrada entre paréntesis. En lugar de calcular el salario promedio en un papel y escribirlo a mano en el WHERE, dejas que la subconsulta (SELECT AVG(salario) FROM empleados) lo calcule dinámicamente en tiempo real.',
          syntax: 'SELECT col1, col2 FROM tabla WHERE columna > (SELECT AVG(columna) FROM tabla);',
          inPlainSpanish: 'Fíltra los empleados cuyo salario sea estrictamente mayor al promedio calculado de toda la empresa.',
          detectiveTip: 'Las subconsultas en WHERE que devuelven un único valor (escalar) se comparan con operadores estándar como >, < o =.'
        },
        storyContext: 'Recursos Humanos necesita identificar a los colaboradores cuyo salario supera el promedio general de la empresa para la auditoría de nómina.',
        objective: 'Selecciona "nombre", "departamento" y "salario" de los empleados cuyo salario sea mayor al promedio (AVG(salario)) de la tabla "empleados".',
        canonicalQuery: 'SELECT nombre, departamento, salario FROM empleados WHERE salario > (SELECT AVG(salario) FROM empleados);',
        initialQuery: '-- Escribe tu consulta con subconsulta aquí:\n',
        hints: [
          'Estructura básica: SELECT nombre, departamento, salario FROM empleados WHERE salario > (subconsulta);',
          'La subconsulta interna es: (SELECT AVG(salario) FROM empleados)'
        ],
        requiredKeywords: ['SELECT', 'WHERE', 'AVG'],
        timeLimitSeconds: 70,
        xpReward: 140
      },
      {
        id: 'reto-06-02',
        title: 'Presupuestos Departamentales (WITH CTE)',
        subtitle: 'Consultas limpias con Common Table Expressions',
        theory: {
          concept: 'Cláusula WITH (CTEs): Modularizar consultas complejas',
          explanation: 'Una CTE (Common Table Expression) te permite definir una tabla temporal legible al inicio de tu consulta usando WITH nombre_cte AS (...). Esto hace que tu código sea infinitamente más limpio y fácil de mantener que anidar subconsultas interminables.',
          syntax: 'WITH nombre_cte AS (SELECT col, SUM(monto) as total FROM tabla GROUP BY col) SELECT * FROM nombre_cte WHERE total > valor;',
          inPlainSpanish: 'Crea una tabla temporal con el total de salarios por departamento, y luego muéstrame los departamentos con presupuesto mayor a 50000.',
          detectiveTip: 'Las CTEs son el sello distintivo de los analistas de datos y DBAs profesionales. Empieza siempre con WITH.'
        },
        storyContext: 'La junta directiva quiere ver qué departamentos tienen una masa salarial consolidada superior a 50,000 euros.',
        objective: 'Define una CTE llamada "resumen_dept" que seleccione "departamento" y "SUM(salario) as total_salarios" agrupando por departamento. Luego, desde esa CTE, filtra los registros con "total_salarios > 50000".',
        canonicalQuery: 'WITH resumen_dept AS (SELECT departamento, SUM(salario) as total_salarios FROM empleados GROUP BY departamento) SELECT departamento, total_salarios FROM resumen_dept WHERE total_salarios > 50000;',
        initialQuery: '-- Escribe tu consulta con CTE (WITH) aquí:\n',
        hints: [
          'Inicia con: WITH resumen_dept AS (SELECT departamento, SUM(salario) as total_salarios FROM empleados GROUP BY departamento)',
          'Luego haz: SELECT departamento, total_salarios FROM resumen_dept WHERE total_salarios > 50000;'
        ],
        requiredKeywords: ['WITH', 'AS', 'GROUP BY'],
        timeLimitSeconds: 85,
        xpReward: 150
      }
    ]
  },
  {
    id: 'modulo-07',
    number: 7,
    title: 'Funciones Analíticas y de Ventana',
    caseName: 'Caso #07: El Fraude en la Bolsa de Valores',
    description: 'Calcula rankings, particiones y desplazamientos temporales con ROW_NUMBER y LAG sin reducir o colapsar las filas devueltas.',
    schemaSql: `
CREATE TABLE transacciones (
  id INTEGER PRIMARY KEY,
  broker TEXT NOT NULL,
  ticker TEXT NOT NULL,
  monto REAL NOT NULL,
  fecha TEXT NOT NULL
);

INSERT INTO transacciones (id, broker, ticker, monto, fecha) VALUES
(1, 'AlphaCapital', 'TECH', 125000, '2026-11-01'),
(2, 'AlphaCapital', 'TECH', 85000, '2026-11-03'),
(3, 'AlphaCapital', 'HEALTH', 45000, '2026-11-04'),
(4, 'BetaBrokers', 'TECH', 210000, '2026-11-01'),
(5, 'BetaBrokers', 'BANK', 95000, '2026-11-02'),
(6, 'BetaBrokers', 'BANK', 140000, '2026-11-05');
`,
    challenges: [
      {
        id: 'reto-07-01',
        title: 'Ranking por Broker (ROW_NUMBER)',
        subtitle: 'Enumerando transacciones por grupo con PARTITION BY',
        theory: {
          concept: 'Window Functions: ROW_NUMBER() OVER(PARTITION BY ...)',
          explanation: 'A diferencia de GROUP BY (que colapsa varias filas en una sola), las funciones de ventana calculan métricas manteniendo cada fila individual intacta. La cláusula OVER(PARTITION BY broker ORDER BY monto DESC) divide los datos por broker y asigna un número de ranking (1, 2, 3...) según el monto.',
          syntax: 'SELECT col1, col2, ROW_NUMBER() OVER (PARTITION BY grupo ORDER BY valor DESC) as num_fila FROM tabla;',
          inPlainSpanish: 'Asigna a cada transacción su posición del 1 al N dentro del grupo de su respectivo broker.',
          detectiveTip: 'PARTITION BY actúa como un GROUP BY interno sin aplastar filas. Si no pones PARTITION BY, el ranking se aplicará a toda la tabla junta.'
        },
        storyContext: 'La Comisión de Valores sospecha que ciertos brokers concentran operaciones gigantes. Necesitamos numerar las transacciones de cada broker ordenadas de mayor a menor monto.',
        objective: 'Selecciona "broker", "ticker", "monto" y calcula el número de fila con "ROW_NUMBER() OVER (PARTITION BY broker ORDER BY monto DESC) as fila_num" desde la tabla "transacciones".',
        canonicalQuery: 'SELECT broker, ticker, monto, ROW_NUMBER() OVER (PARTITION BY broker ORDER BY monto DESC) as fila_num FROM transacciones;',
        initialQuery: '-- Escribe tu consulta de ventana analítica aquí:\n',
        hints: [
          'Usa: ROW_NUMBER() OVER (PARTITION BY broker ORDER BY monto DESC) as fila_num',
          'Selecciona los campos: broker, ticker, monto, fila_num'
        ],
        requiredKeywords: ['OVER', 'PARTITION BY', 'ROW_NUMBER'],
        timeLimitSeconds: 90,
        xpReward: 160
      },
      {
        id: 'reto-07-02',
        title: 'Detección de Saltos con LAG()',
        subtitle: 'Comparando cada transacción con su valor anterior',
        theory: {
          concept: 'LAG(): Acceder a la fila anterior en la misma consulta',
          explanation: 'La función LAG(columna, 1) te permite inspeccionar el valor de la fila inmediatamente anterior sin tener que hacer un auto-join. Es indispensable para calcular diferencias de precios entre días consecutivos.',
          syntax: 'SELECT col, LAG(col, 1) OVER (ORDER BY fecha ASC) as valor_previo FROM tabla;',
          inPlainSpanish: 'Para cada registro, muéstrame el monto de esta operación y el monto de la operación anterior ordenada cronológicamente.',
          detectiveTip: 'Para la primera fila del resultado, LAG() siempre devolverá NULL porque no existe ninguna fila previa.'
        },
        storyContext: 'Investigamos fluctuaciones anómalas en el ticker "TECH". Queremos comparar el monto de cada transacción de "TECH" con la transacción anterior.',
        objective: 'Filtra las transacciones donde ticker = \'TECH\'. Selecciona "ticker", "fecha", "monto" y el monto anterior usando "LAG(monto, 1) OVER (ORDER BY fecha ASC) as monto_previo".',
        canonicalQuery: "SELECT ticker, fecha, monto, LAG(monto, 1) OVER (ORDER BY fecha ASC) as monto_previo FROM transacciones WHERE ticker = 'TECH';",
        initialQuery: '-- Escribe tu consulta con LAG aquí:\n',
        hints: [
          'Usa en el SELECT: LAG(monto, 1) OVER (ORDER BY fecha ASC) as monto_previo',
          "Asegúrate de filtrar en el WHERE: WHERE ticker = 'TECH'"
        ],
        requiredKeywords: ['LAG', 'OVER', 'ORDER BY'],
        timeLimitSeconds: 85,
        xpReward: 170
      }
    ]
  },
  {
    id: 'modulo-08',
    number: 8,
    title: 'Optimización Forense y Consultas Complejas',
    caseName: 'Caso #08: Optimización Forense de Big Data',
    description: 'Domina la velocidad y la lógica condicional con CASE WHEN, análisis forense de índices y respuestas analíticas en microsegundos.',
    schemaSql: `
CREATE TABLE auditoria_financiera (
  id INTEGER PRIMARY KEY,
  cuenta_origen TEXT NOT NULL,
  monto REAL NOT NULL,
  estado TEXT NOT NULL,
  pais TEXT NOT NULL
);

INSERT INTO auditoria_financiera (id, cuenta_origen, monto, estado, pais) VALUES
(1, 'ACC-9921', 75000, 'VERIFICADA', 'Panamá'),
(2, 'ACC-1044', 3200, 'VERIFICADA', 'España'),
(3, 'ACC-8832', 120000, 'SOSPECHOSA', 'Panamá'),
(4, 'ACC-3312', 18500, 'VERIFICADA', 'Suiza'),
(5, 'ACC-5520', 9500, 'VERIFICADA', 'Colombia'),
(6, 'ACC-7741', 52000, 'SOSPECHOSA', 'Islas Caimán');
`,
    challenges: [
      {
        id: 'reto-08-01',
        title: 'Semáforo de Riesgo (CASE WHEN)',
        subtitle: 'Lógica condicional empresarial dentro del SELECT',
        theory: {
          concept: 'CASE WHEN: Las sentencias condicionales en SQL',
          explanation: 'CASE WHEN funciona de manera análoga al condicional IF-THEN-ELSE de la programación. Evalúa condiciones en orden y devuelve el valor asociado a la primera coincidencia verdadera, cerrando siempre con la palabra clave END.',
          syntax: 'SELECT col, CASE WHEN monto >= 50000 THEN \'Alto\' WHEN monto >= 15000 THEN \'Medio\' ELSE \'Bajo\' END as riesgo FROM tabla;',
          inPlainSpanish: 'Crea una columna calculada llamada nivel_riesgo clasificando cada cuenta según rangos de dinero.',
          detectiveTip: 'El orden de las cláusulas WHEN es crítico: se evalúan de arriba a abajo. Pon siempre las condiciones más restrictivas primero.'
        },
        storyContext: 'La Unidad de Inteligencia Financiera exige etiquetar cada movimiento: si el monto es >= 50000 es \'Alto Riesgo\', si es >= 15000 es \'Riesgo Medio\', y cualquier otro es \'Riesgo Bajo\'.',
        objective: 'Selecciona "cuenta_origen", "monto" y una columna calculada usando CASE WHEN que asigne \'Alto Riesgo\' (>= 50000), \'Riesgo Medio\' (>= 15000) o \'Riesgo Bajo\' con alias "nivel_riesgo".',
        canonicalQuery: "SELECT cuenta_origen, monto, CASE WHEN monto >= 50000 THEN 'Alto Riesgo' WHEN monto >= 15000 THEN 'Riesgo Medio' ELSE 'Riesgo Bajo' END as nivel_riesgo FROM auditoria_financiera;",
        initialQuery: '-- Escribe tu sentencia CASE WHEN aquí:\n',
        hints: [
          "Sintaxis: CASE WHEN monto >= 50000 THEN 'Alto Riesgo' WHEN monto >= 15000 THEN 'Riesgo Medio' ELSE 'Riesgo Bajo' END as nivel_riesgo",
          'Recuerda seleccionar también cuenta_origen y monto.'
        ],
        requiredKeywords: ['CASE', 'WHEN', 'THEN', 'END'],
        maxExecutionTimeMs: 15,
        timeLimitSeconds: 70,
        xpReward: 180
      },
      {
        id: 'reto-08-02',
        title: 'Cirugía de Índices (CREATE INDEX)',
        subtitle: 'Aceleración forense y el examen definitivo del DBA',
        theory: {
          concept: 'CREATE INDEX: Acelerar búsquedas críticas en millones de filas',
          explanation: 'Sin índices, la base de datos debe escanear fila por fila toda la tabla (Full Table Scan). Al crear un índice B-Tree sobre una columna clave (como país), las búsquedas se realizan en tiempo logarítmico O(log N), reduciendo el tiempo de respuesta a microsegundos.',
          syntax: 'CREATE INDEX nombre_indice ON tabla(columna); SELECT * FROM tabla WHERE columna = \'valor\';',
          inPlainSpanish: 'Construye un índice sobre el país para búsquedas ultra-rápidas y luego extrae las cuentas de Panamá.',
          detectiveTip: 'Los índices aceleran drásticamente los SELECT, pero tienen un coste menor en espacio y velocidad de INSERT/UPDATE. Úsalos en columnas con alta frecuencia de búsqueda.'
        },
        storyContext: '¡El último enigma! Los servidores de la fiscalía están saturados. Debes indexar la columna "pais" en "auditoria_financiera" y devolver todas las transacciones de "Panamá" ordenadas por monto de mayor a menor.',
        objective: 'Crea el índice "idx_auditoria_pais" sobre la columna "pais" de "auditoria_financiera". Luego selecciona todos los registros donde pais = \'Panamá\' ordenados por "monto DESC".',
        canonicalQuery: "CREATE INDEX idx_auditoria_pais ON auditoria_financiera(pais); SELECT * FROM auditoria_financiera WHERE pais = 'Panamá' ORDER BY monto DESC;",
        initialQuery: '-- Escribe tu CREATE INDEX y tu consulta optimizada aquí:\n',
        hints: [
          'Paso 1: CREATE INDEX idx_auditoria_pais ON auditoria_financiera(pais);',
          "Paso 2: SELECT * FROM auditoria_financiera WHERE pais = 'Panamá' ORDER BY monto DESC;"
        ],
        requiredKeywords: ['CREATE', 'INDEX', 'WHERE', 'ORDER BY'],
        maxExecutionTimeMs: 10,
        timeLimitSeconds: 60,
        xpReward: 200
      }
    ]
  },
  {
    id: 'modulo-09',
    number: 9,
    title: 'Texto, Fechas, Rangos y Valores Nulos',
    caseName: 'Caso #09: El Historial Perdido del Hospital Central',
    description: 'Domina búsquedas parciales con LIKE, limpieza de datos nulos con COALESCE y filtros temporales con BETWEEN e IN en historias clínicas.',
    schemaSql: `
CREATE TABLE pacientes (
  id INTEGER PRIMARY KEY,
  nombre TEXT NOT NULL,
  especialidad TEXT NOT NULL,
  telefono TEXT,
  fecha_ingreso TEXT NOT NULL,
  costo_consulta REAL NOT NULL
);

INSERT INTO pacientes (id, nombre, especialidad, telefono, fecha_ingreso, costo_consulta) VALUES
(1, 'Laura Méndez', 'Cardiología Clínica', '+34 600-1122', '2026-02-14', 180.00),
(2, 'Jorge Salinas', 'Neurología', NULL, '2026-03-22', 220.00),
(3, 'Camila Ortega', 'Cardiología Pediátrica', NULL, '2026-05-10', 195.50),
(4, 'Ricardo Peña', 'Traumatología', '+34 611-8899', '2026-04-01', 140.00),
(5, 'Mariana Silva', 'Neurología', '+34 622-3344', '2026-08-19', 230.00),
(6, 'Héctor Navarro', 'Cardiología Clínica', '+34 655-7700', '2026-09-05', 185.00);
`,
    challenges: [
      {
        id: 'reto-09-01',
        title: 'Búsqueda Parcial y Rescate de Nulos',
        subtitle: 'Combinando LIKE y COALESCE en expedientes médicos',
        theory: {
          concept: 'LIKE (% comodín) y COALESCE(): Limpieza de texto y NULL',
          explanation: 'En bases de datos reales los textos varían y muchos campos vienen vacíos (NULL). El operador LIKE junto al comodín % busca coincidencias parciales (ej. \'%Cardio%\' encuentra Cardiología Clínica y Cardiología Pediátrica). Por su parte, COALESCE(columna, \'valor_respaldo\') reemplaza automáticamente cualquier NULL por un texto seguro.',
          syntax: "SELECT nombre, COALESCE(telefono, 'Sin teléfono') AS contacto FROM tabla WHERE especialidad LIKE '%Cardio%';",
          inPlainSpanish: 'Encuentra todos los pacientes cuya especialidad contenga "Cardio" y muestra "Sin teléfono" cuando el campo telefono sea NULL.',
          detectiveTip: 'El símbolo % en LIKE representa cero, uno o muchos caracteres. Si olvidas los %, LIKE funcionará igual que un signo =.'
        },
        storyContext: 'El área de Cardiología debe contactar urgentemente a sus pacientes, pero varios registros tienen el teléfono vacío (NULL).',
        objective: 'Selecciona "nombre", "especialidad" y "COALESCE(telefono, \'Sin teléfono\') AS contacto" de la tabla "pacientes" donde "especialidad" contenga \'Cardio\' usando LIKE.',
        canonicalQuery: "SELECT nombre, especialidad, COALESCE(telefono, 'Sin teléfono') AS contacto FROM pacientes WHERE especialidad LIKE '%Cardio%';",
        initialQuery: '-- Filtra con LIKE y reemplaza NULL con COALESCE:\n',
        hints: [
          "Usa COALESCE(telefono, 'Sin teléfono') AS contacto en el SELECT.",
          "Filtra con WHERE especialidad LIKE '%Cardio%';"
        ],
        requiredKeywords: ['COALESCE', 'LIKE', 'AS'],
        timeLimitSeconds: 75,
        xpReward: 155
      },
      {
        id: 'reto-09-02',
        title: 'Auditoría Semestral (BETWEEN e IN)',
        subtitle: 'Filtrando rangos de fechas y listas de valores',
        theory: {
          concept: 'BETWEEN e IN: Filtros elegantes para fechas y categorías',
          explanation: 'En lugar de encadenar múltiples OR o condiciones >= y <=, SQL ofrece dos operadores ultra limpios: BETWEEN val1 AND val2 (inclusivo en ambos extremos, ideal para fechas en formato ISO YYYY-MM-DD) e IN (val1, val2, ...) para verificar pertenencia a una lista.',
          syntax: "SELECT col1, col2 FROM tabla WHERE fecha BETWEEN '2026-01-01' AND '2026-06-30' AND categoria IN ('A', 'B') ORDER BY fecha ASC;",
          inPlainSpanish: 'Devuelve los pacientes ingresados durante el primer semestre de 2026 que pertenezcan a Neurología o Traumatología, ordenados cronológicamente.',
          detectiveTip: 'Guardar fechas en formato estándar ISO (YYYY-MM-DD) permite ordenarlas y filtrarlas con BETWEEN de forma 100% exacta en cualquier motor SQL.'
        },
        storyContext: 'La dirección médica audita los ingresos del primer semestre de 2026 exclusivamente para las áreas de "Neurología" y "Traumatología".',
        objective: 'Selecciona "nombre", "especialidad" y "fecha_ingreso" de "pacientes" donde "fecha_ingreso" esté BETWEEN \'2026-01-01\' AND \'2026-06-30\' y "especialidad" esté IN (\'Neurología\', \'Traumatología\'), ordenado por "fecha_ingreso ASC".',
        canonicalQuery: "SELECT nombre, especialidad, fecha_ingreso FROM pacientes WHERE fecha_ingreso BETWEEN '2026-01-01' AND '2026-06-30' AND especialidad IN ('Neurología', 'Traumatología') ORDER BY fecha_ingreso ASC;",
        initialQuery: '-- Usa BETWEEN para las fechas e IN para las especialidades:\n',
        hints: [
          "Rango de fechas: fecha_ingreso BETWEEN '2026-01-01' AND '2026-06-30'",
          "Lista de especialidades: especialidad IN ('Neurología', 'Traumatología')"
        ],
        requiredKeywords: ['BETWEEN', 'IN', 'ORDER BY'],
        strictOrder: true,
        timeLimitSeconds: 75,
        xpReward: 165
      }
    ]
  },
  {
    id: 'modulo-10',
    number: 10,
    title: 'Conjuntos (UNION) y Vistas (CREATE VIEW)',
    caseName: 'Caso #10: Crisis en el Puerto de Carga Global',
    description: 'Consolida manifiestos de múltiples fuentes con UNION ALL y crea vistas SQL seguras y reutilizables (CREATE VIEW) para reportes ejecutivos.',
    schemaSql: `
CREATE TABLE envios_maritimos (
  id INTEGER PRIMARY KEY,
  codigo TEXT NOT NULL,
  destino TEXT NOT NULL,
  peso_kg INTEGER NOT NULL
);

CREATE TABLE envios_aereos (
  id INTEGER PRIMARY KEY,
  codigo TEXT NOT NULL,
  destino TEXT NOT NULL,
  peso_kg INTEGER NOT NULL
);

INSERT INTO envios_maritimos (id, codigo, destino, peso_kg) VALUES
(1, 'MAR-101', 'Rotterdam', 12400),
(2, 'MAR-102', 'Valparaíso', 3800),
(3, 'MAR-103', 'Shanghái', 8900);

INSERT INTO envios_aereos (id, codigo, destino, peso_kg) VALUES
(1, 'AIR-501', 'Madrid', 950),
(2, 'AIR-502', 'Miami', 1420);
`,
    challenges: [
      {
        id: 'reto-10-01',
        title: 'Manifiesto Unificado (UNION ALL)',
        subtitle: 'Combinando resultados de distintas tablas verticalmente',
        theory: {
          concept: 'UNION vs UNION ALL: Unificación vertical de consultas',
          explanation: 'Mientras JOIN une columnas horizontalmente, UNION apila filas verticalmente provenientes de dos o más SELECT que tengan el mismo número de columnas. UNION elimina filas duplicadas (más lento), mientras que UNION ALL conserva todas las filas y es mucho más rápido.',
          syntax: "SELECT col1, 'Fuente A' AS origen FROM tabla_a UNION ALL SELECT col1, 'Fuente B' AS origen FROM tabla_b;",
          inPlainSpanish: 'Une en un solo listado los envíos marítimos y los envíos aéreos añadiendo una columna que indique su vía de transporte.',
          detectiveTip: 'Ambos SELECT unidos con UNION ALL deben tener exactamente la misma cantidad de columnas y en el mismo orden.'
        },
        storyContext: 'Aduanas exige un manifiesto consolidado que incluya tanto los contenedores marítimos como la carga aérea, identificando la vía de cada envío.',
        objective: 'Une con UNION ALL: de "envios_maritimos" selecciona "codigo", "destino", "peso_kg" y el texto \'Marítimo\' AS via; y de "envios_aereos" selecciona "codigo", "destino", "peso_kg" y \'Aéreo\' AS via.',
        canonicalQuery: "SELECT codigo, destino, peso_kg, 'Marítimo' AS via FROM envios_maritimos UNION ALL SELECT codigo, destino, peso_kg, 'Aéreo' AS via FROM envios_aereos;",
        initialQuery: '-- Consolida ambas tablas con UNION ALL:\n',
        hints: [
          "Primer bloque: SELECT codigo, destino, peso_kg, 'Marítimo' AS via FROM envios_maritimos",
          "Agrega UNION ALL y repite para envios_aereos con 'Aéreo' AS via."
        ],
        requiredKeywords: ['UNION', 'ALL', 'AS'],
        timeLimitSeconds: 80,
        xpReward: 170
      },
      {
        id: 'reto-10-02',
        title: 'Tablas Virtuales Seguras (CREATE VIEW)',
        subtitle: 'Encapsulando consultas complejas en vistas reutilizables',
        theory: {
          concept: 'CREATE VIEW: Consultas guardadas como tablas virtuales',
          explanation: 'Una VIEW (vista) es una consulta SELECT almacenada en la base de datos con un nombre propio. No duplica datos en disco: cada vez que consultas la vista, el motor ejecuta la consulta subyacente en tiempo real. Se usa para simplificar reportes y ocultar columnas sensibles.',
          syntax: 'CREATE VIEW nombre_vista AS SELECT col1, col2 FROM tabla WHERE condicion; SELECT * FROM nombre_vista;',
          inPlainSpanish: 'Crea una vista llamada vista_carga_pesada con los envíos marítimos de 5000 kg o más, y luego consúltala ordenada por peso.',
          detectiveTip: 'Una vez creada una vista, cualquier analista puede hacer SELECT sobre ella exactamente igual que si fuera una tabla real.'
        },
        storyContext: 'Las grúas de alto tonelaje necesitan consultar constantemente los contenedores marítimos cuyo peso sea mayor o igual a 5000 kg sin reescribir el filtro cada día.',
        objective: 'Crea la vista "vista_carga_pesada" que seleccione "codigo", "destino" y "peso_kg" de "envios_maritimos" donde "peso_kg >= 5000". Luego ejecuta "SELECT * FROM vista_carga_pesada ORDER BY peso_kg DESC;".',
        canonicalQuery: 'CREATE VIEW vista_carga_pesada AS SELECT codigo, destino, peso_kg FROM envios_maritimos WHERE peso_kg >= 5000; SELECT * FROM vista_carga_pesada ORDER BY peso_kg DESC;',
        initialQuery: '-- Crea la vista y consúltala:\n',
        hints: [
          'Define la vista: CREATE VIEW vista_carga_pesada AS SELECT codigo, destino, peso_kg FROM envios_maritimos WHERE peso_kg >= 5000;',
          'Consúltala al final: SELECT * FROM vista_carga_pesada ORDER BY peso_kg DESC;'
        ],
        requiredKeywords: ['CREATE', 'VIEW', 'AS', 'ORDER BY'],
        strictOrder: true,
        timeLimitSeconds: 85,
        xpReward: 180
      }
    ]
  },
  {
    id: 'modulo-11',
    number: 11,
    title: 'Arquitectura de Bases de Datos desde Cero',
    caseName: 'Caso #11: Arquitecto de la Fintech NovaBank',
    description: 'Aprende el ciclo completo de diseño de una base de datos real: modelado multi-tabla, tipos de datos, UNIQUE, CHECK, FOREIGN KEY, poblamiento y DROP TABLE.',
    schemaSql: `
CREATE TABLE clientes_banco (
  id INTEGER PRIMARY KEY,
  nombre TEXT NOT NULL,
  pais TEXT NOT NULL
);

CREATE TABLE borrador_antiguo (
  id INTEGER PRIMARY KEY,
  nota TEXT
);

INSERT INTO clientes_banco (id, nombre, pais) VALUES
(1, 'Elena Vega', 'España'),
(2, 'Tomás Herrera', 'Chile'),
(3, 'Sofía Paredes', 'México');

INSERT INTO borrador_antiguo (id, nota) VALUES
(1, 'Tabla temporal de migración 2024 - obsoleta');
`,
    challenges: [
      {
        id: 'reto-11-01',
        title: 'Diseñando el Core Bancario (DDL Completo)',
        subtitle: 'Tipos de datos, PRIMARY KEY, UNIQUE, CHECK y DEFAULT',
        theory: {
          concept: 'Modelado de Base de Datos: Del Diagrama a SQL',
          explanation: 'Al iniciar un proyecto real (en PostgreSQL/MySQL ejecutarías primero "CREATE DATABASE novabank;"), diseñas el esquema definiendo: 1) Clave Primaria (PRIMARY KEY) para identificar cada fila, 2) Tipos estrictos (INTEGER, TEXT, REAL), 3) UNIQUE para códigos irrepetibles como el IBAN, 4) CHECK para reglas financieras inviolables (ej. saldo >= 0) y 5) FOREIGN KEY para enlazar con el cliente dueño.',
          syntax: "CREATE TABLE cuentas (id INTEGER PRIMARY KEY, cliente_id INTEGER NOT NULL, iban TEXT NOT NULL UNIQUE, saldo REAL NOT NULL DEFAULT 0 CHECK(saldo >= 0), FOREIGN KEY (cliente_id) REFERENCES clientes_banco(id));",
          inPlainSpanish: 'Construye la tabla cuentas_bancarias con todas sus protecciones financieras, registra la primera cuenta y muéstrala.',
          detectiveTip: 'Si alguien intentara insertar un saldo negativo (-100) en una columna con CHECK(saldo >= 0), el motor SQL rechazaría la operación automáticamente.'
        },
        storyContext: 'Eres el arquitecto principal de NovaBank. Debes crear la tabla oficial "cuentas_bancarias" enlazada a "clientes_banco", insertar la cuenta de Elena Vega (cliente_id = 1) y verificar su creación.',
        objective: 'Crea la tabla "cuentas_bancarias" con: id INTEGER PRIMARY KEY, cliente_id INTEGER NOT NULL, iban TEXT NOT NULL UNIQUE, saldo REAL NOT NULL CHECK(saldo >= 0), y FOREIGN KEY (cliente_id) REFERENCES clientes_banco(id). Inserta (1, 1, \'ES99-0001\', 2500.50) y ejecuta "SELECT * FROM cuentas_bancarias;".',
        canonicalQuery: "CREATE TABLE cuentas_bancarias (id INTEGER PRIMARY KEY, cliente_id INTEGER NOT NULL, iban TEXT NOT NULL UNIQUE, saldo REAL NOT NULL CHECK(saldo >= 0), FOREIGN KEY (cliente_id) REFERENCES clientes_banco(id)); INSERT INTO cuentas_bancarias (id, cliente_id, iban, saldo) VALUES (1, 1, 'ES99-0001', 2500.50); SELECT * FROM cuentas_bancarias;",
        initialQuery: '-- 1) CREATE TABLE cuentas_bancarias (...) \n-- 2) INSERT INTO cuentas_bancarias ...\n-- 3) SELECT * FROM cuentas_bancarias;\n',
        hints: [
          'Define las columnas con sus tipos y restricciones: id INTEGER PRIMARY KEY, cliente_id INTEGER NOT NULL, iban TEXT NOT NULL UNIQUE, saldo REAL NOT NULL CHECK(saldo >= 0), FOREIGN KEY (cliente_id) REFERENCES clientes_banco(id)',
          "Luego inserta: INSERT INTO cuentas_bancarias (id, cliente_id, iban, saldo) VALUES (1, 1, 'ES99-0001', 2500.50); SELECT * FROM cuentas_bancarias;"
        ],
        requiredKeywords: ['CREATE', 'TABLE', 'UNIQUE', 'CHECK', 'FOREIGN KEY', 'INSERT', 'SELECT'],
        timeLimitSeconds: 110,
        xpReward: 190
      },
      {
        id: 'reto-11-02',
        title: 'Tablas Relacionadas + Cruce en Vivo',
        subtitle: 'Creando, poblando y consultando una relación 1 a N',
        theory: {
          concept: 'Relaciones 1:N en Producción (DDL + DML + JOIN)',
          explanation: 'Un cliente puede tener múltiples tarjetas bancarias (relación Uno a Muchos / 1:N). Para implementarlo en SQL creas la tabla hija "tarjetas" con una columna cliente_id apuntando a clientes_banco(id), insertas los registros y luego los unes con INNER JOIN.',
          syntax: 'CREATE TABLE tarjetas (...); INSERT INTO tarjetas VALUES (...); SELECT c.nombre, t.tipo FROM clientes_banco c INNER JOIN tarjetas t ON c.id = t.cliente_id;',
          inPlainSpanish: 'Crea la tabla tarjetas, emite una tarjeta Platinum para Tomás Herrera (cliente_id = 2) y cruza ambas tablas para mostrar el dueño y el tipo de tarjeta.',
          detectiveTip: 'Este flujo completo (CREATE → INSERT → JOIN) es el pan de cada día de un ingeniero backend o DBA.'
        },
        storyContext: 'NovaBank activa su módulo de tarjetas. Crea la tabla "tarjetas", asigna una tarjeta \'Platinum\' a Tomás Herrera (cliente_id = 2) y verifica el cruce con "clientes_banco".',
        objective: 'Crea la tabla "tarjetas" (id INTEGER PRIMARY KEY, cliente_id INTEGER NOT NULL, tipo TEXT NOT NULL, FOREIGN KEY (cliente_id) REFERENCES clientes_banco(id)). Inserta (1, 2, \'Platinum\'). Luego selecciona "c.nombre" y "t.tipo" uniendo "clientes_banco c" con "tarjetas t" mediante INNER JOIN.',
        canonicalQuery: "CREATE TABLE tarjetas (id INTEGER PRIMARY KEY, cliente_id INTEGER NOT NULL, tipo TEXT NOT NULL, FOREIGN KEY (cliente_id) REFERENCES clientes_banco(id)); INSERT INTO tarjetas (id, cliente_id, tipo) VALUES (1, 2, 'Platinum'); SELECT c.nombre, t.tipo FROM clientes_banco c INNER JOIN tarjetas t ON c.id = t.cliente_id;",
        initialQuery: '-- Crea la tabla tarjetas, inserta el registro y haz el INNER JOIN:\n',
        hints: [
          'CREATE TABLE tarjetas (id INTEGER PRIMARY KEY, cliente_id INTEGER NOT NULL, tipo TEXT NOT NULL, FOREIGN KEY (cliente_id) REFERENCES clientes_banco(id));',
          "INSERT INTO tarjetas (id, cliente_id, tipo) VALUES (1, 2, 'Platinum'); SELECT c.nombre, t.tipo FROM clientes_banco c INNER JOIN tarjetas t ON c.id = t.cliente_id;"
        ],
        requiredKeywords: ['CREATE', 'TABLE', 'INSERT', 'INNER JOIN'],
        timeLimitSeconds: 110,
        xpReward: 200
      },
      {
        id: 'reto-11-03',
        title: 'Demolición Controlada (DROP TABLE)',
        subtitle: 'Limpiando tablas temporales obsoletas con seguridad',
        theory: {
          concept: 'DROP TABLE IF EXISTS: Eliminar estructuras sin errores',
          explanation: 'A diferencia de DELETE (que borra filas pero deja la tabla vacía), DROP TABLE destruye por completo la tabla, sus columnas, índices y datos. Agregar la cláusula IF EXISTS es una buena práctica obligatoria en scripts de migración para evitar errores si la tabla ya fue eliminada.',
          syntax: 'DROP TABLE IF EXISTS tabla_obsoleta;',
          inPlainSpanish: 'Elimina definitivamente la tabla borrador_antiguo del esquema y lista las tablas que permanecen activas.',
          detectiveTip: 'Verifica siempre con "Esquema BD" antes de ejecutar un DROP TABLE: en entornos productivos esta operación es irreversible.'
        },
        storyContext: 'Antes de pasar a producción, auditoría detectó una tabla vieja llamada "borrador_antiguo". Debes eliminarla de la base de datos.',
        objective: 'Elimina la tabla "borrador_antiguo" usando "DROP TABLE IF EXISTS borrador_antiguo;". Luego lista las tablas activas con "SELECT name FROM sqlite_master WHERE type=\'table\' AND name NOT LIKE \'sqlite_%\' ORDER BY name;".',
        canonicalQuery: "DROP TABLE IF EXISTS borrador_antiguo; SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name;",
        initialQuery: '-- Elimina borrador_antiguo y verifica el catálogo:\n',
        hints: [
          'Usa: DROP TABLE IF EXISTS borrador_antiguo;',
          "Verifica con: SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name;"
        ],
        requiredKeywords: ['DROP', 'TABLE', 'IF EXISTS'],
        timeLimitSeconds: 65,
        xpReward: 175
      }
    ]
  },
  {
    id: 'modulo-12',
    number: 12,
    title: 'Transacciones ACID y Auditoría Maestra',
    caseName: 'Caso #12: El Ataque al Banco Central (ACID)',
    description: 'El expediente final del campus: ejecuta transferencias atómicas con BEGIN TRANSACTION / COMMIT y construye una auditoría integral de nivel DBA.',
    schemaSql: `
CREATE TABLE bovedas (
  id INTEGER PRIMARY KEY,
  sucursal TEXT NOT NULL,
  saldo REAL NOT NULL
);

CREATE TABLE alertas_seguridad (
  id INTEGER PRIMARY KEY,
  boveda_id INTEGER NOT NULL,
  severidad TEXT NOT NULL,
  monto_riesgo REAL NOT NULL,
  FOREIGN KEY (boveda_id) REFERENCES bovedas(id)
);

INSERT INTO bovedas (id, sucursal, saldo) VALUES
(1, 'Sede Central', 500000),
(2, 'Bóveda Norte', 250000),
(3, 'Sucursal Puerto', 120000);

INSERT INTO alertas_seguridad (id, boveda_id, severidad, monto_riesgo) VALUES
(1, 1, 'CRITICA', 85000),
(2, 1, 'ALTA', 45000),
(3, 2, 'CRITICA', 110000),
(4, 2, 'MEDIA', 25000),
(5, 3, 'BAJA', 15000);
`,
    challenges: [
      {
        id: 'reto-12-01',
        title: 'Transferencia Atómica (BEGIN & COMMIT)',
        subtitle: 'Garantizando integridad ACID en operaciones críticas',
        theory: {
          concept: 'TCL (Transaction Control Language): BEGIN TRANSACTION, COMMIT y ROLLBACK',
          explanation: 'Imagina transferir dinero entre dos cuentas: si se descuenta de la cuenta A y el servidor se apaga antes de sumar a la cuenta B, ¡el dinero desaparecería! Las transacciones ACID envuelven múltiples cambios entre BEGIN TRANSACTION y COMMIT para que se apliquen TODOS juntos o NINGUNO (si ocurre un error se revierte con ROLLBACK).',
          syntax: 'BEGIN TRANSACTION; UPDATE bovedas SET saldo = saldo - 50000 WHERE id = 1; UPDATE bovedas SET saldo = saldo + 50000 WHERE id = 2; COMMIT; SELECT * FROM bovedas;',
          inPlainSpanish: 'Transfiere 50000 de forma atómica desde la bóveda 1 hacia la bóveda 2 dentro de una transacción oficial y muestra el nuevo balance.',
          detectiveTip: 'ACID significa Atomicidad, Consistencia, Aislamiento y Durabilidad: los 4 pilares sagrados de las bases de datos bancarias.'
        },
        storyContext: 'Protocolo de emergencia activado: debes trasladar exactamente 50000 desde "Sede Central" (id = 1) hacia "Bóveda Norte" (id = 2) dentro de una transacción atómica.',
        objective: 'Inicia con "BEGIN TRANSACTION;", resta 50000 al saldo donde id = 1, suma 50000 al saldo donde id = 2, confirma con "COMMIT;" y ejecuta "SELECT id, sucursal, saldo FROM bovedas ORDER BY id ASC;".',
        canonicalQuery: 'BEGIN TRANSACTION; UPDATE bovedas SET saldo = saldo - 50000 WHERE id = 1; UPDATE bovedas SET saldo = saldo + 50000 WHERE id = 2; COMMIT; SELECT id, sucursal, saldo FROM bovedas ORDER BY id ASC;',
        initialQuery: '-- Escribe tu transacción atómica BEGIN ... COMMIT aquí:\n',
        hints: [
          'Abre con BEGIN TRANSACTION; y haz ambos UPDATE (saldo - 50000 en id = 1 y saldo + 50000 en id = 2).',
          'Cierra con COMMIT; y finaliza con SELECT id, sucursal, saldo FROM bovedas ORDER BY id ASC;'
        ],
        requiredKeywords: ['BEGIN', 'UPDATE', 'COMMIT', 'SELECT'],
        strictOrder: true,
        timeLimitSeconds: 95,
        xpReward: 210
      },
      {
        id: 'reto-12-02',
        title: 'Informe Ejecutivo Final del Gran DBA',
        subtitle: 'Integrando JOIN, GROUP BY, HAVING, ORDER BY y LIMIT',
        theory: {
          concept: 'Maestría SQL Completa: Orden Lógico de Ejecución',
          explanation: 'Para cerrar tu formación al 100%, combinarás todas las piezas maestras del lenguaje DQL en una sola consulta de nivel senior: FROM → INNER JOIN → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT.',
          syntax: 'SELECT b.sucursal, COUNT(a.id) AS total_alertas, SUM(a.monto_riesgo) AS riesgo_total FROM bovedas b INNER JOIN alertas_seguridad a ON b.id = a.boveda_id GROUP BY b.sucursal HAVING SUM(a.monto_riesgo) > 100000 ORDER BY riesgo_total DESC LIMIT 2;',
          inPlainSpanish: 'Genera el top 2 de sucursales cuyo riesgo acumulado supere los 100000, mostrando su cantidad de alertas y el monto total en riesgo.',
          detectiveTip: 'Al resolver este reto habrás dominado DQL, DML, DDL, DCL/Vistas y TCL (Transacciones): ¡el 100% del estándar SQL!'
        },
        storyContext: '¡Misión final antes del Examen de Certificación! El Directorio necesita las 2 sucursales más expuestas cuyo monto de riesgo acumulado supere los 100000.',
        objective: 'Une "bovedas b" con "alertas_seguridad a" (ON b.id = a.boveda_id). Selecciona "b.sucursal", "COUNT(a.id) AS total_alertas" y "SUM(a.monto_riesgo) AS riesgo_total". Agrupa por "b.sucursal", filtra con "HAVING SUM(a.monto_riesgo) > 100000", ordena por "riesgo_total DESC" y aplica "LIMIT 2".',
        canonicalQuery: 'SELECT b.sucursal, COUNT(a.id) AS total_alertas, SUM(a.monto_riesgo) AS riesgo_total FROM bovedas b INNER JOIN alertas_seguridad a ON b.id = a.boveda_id GROUP BY b.sucursal HAVING SUM(a.monto_riesgo) > 100000 ORDER BY riesgo_total DESC LIMIT 2;',
        initialQuery: '-- Construye el informe ejecutivo final combinando JOIN, GROUP BY, HAVING, ORDER BY y LIMIT:\n',
        hints: [
          'SELECT b.sucursal, COUNT(a.id) AS total_alertas, SUM(a.monto_riesgo) AS riesgo_total FROM bovedas b INNER JOIN alertas_seguridad a ON b.id = a.boveda_id',
          'GROUP BY b.sucursal HAVING SUM(a.monto_riesgo) > 100000 ORDER BY riesgo_total DESC LIMIT 2;'
        ],
        requiredKeywords: ['INNER JOIN', 'GROUP BY', 'HAVING', 'ORDER BY', 'LIMIT'],
        strictOrder: true,
        timeLimitSeconds: 100,
        xpReward: 250
      }
    ]
  }
];
