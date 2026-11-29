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
        storyContext: 'El gerente no necesita ver todos los detalles técnicos. Solo te pide una lista limpia con el título del libro y su precio de venta.',
        objective: 'Obtén únicamente las columnas "titulo" y "precio" de la tabla "libros".',
        canonicalQuery: 'SELECT titulo, precio FROM libros;',
        initialQuery: 'SELECT titulo, precio FROM libros;\n',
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
        storyContext: 'Hay clientes molestos porque buscan libros que no están disponibles. Necesitas identificar con urgencia los títulos que tienen un stock exactamente igual a 0.',
        objective: 'Obtén el "titulo" y el "genero" de todos los libros cuyo "stock" sea igual a 0.',
        canonicalQuery: 'SELECT titulo, genero FROM libros WHERE stock = 0;',
        initialQuery: 'SELECT titulo, genero FROM libros WHERE stock = 0;\n',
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
        storyContext: 'La librería lanzará una promoción de libros accesibles. Debes listar los títulos que cuesten menos de 20.00 y que además tengan al menos 1 unidad en stock (stock > 0).',
        objective: 'Selecciona "titulo", "precio" y "stock" de los libros con precio < 20.00 y stock > 0.',
        canonicalQuery: 'SELECT titulo, precio, stock FROM libros WHERE precio < 20.00 AND stock > 0;',
        initialQuery: '',
        hints: [
          'Usa el operador lógico AND para enlazar ambas condiciones.',
          'Estructura: WHERE precio < 20.00 AND stock > 0'
        ],
        requiredKeywords: ['WHERE', 'AND'],
        xpReward: 80
      },
      {
        id: 'reto-01-05',
        title: 'Ranking de Precios',
        subtitle: 'Ordenando con ORDER BY',
        storyContext: 'Para reorganizar la vidriera principal, el dueño quiere ver los libros ordenados desde el más caro hasta el más barato.',
        objective: 'Selecciona "titulo" y "precio" de todos los libros ordenados por "precio" de forma descendente (DESC).',
        canonicalQuery: 'SELECT titulo, precio FROM libros ORDER BY precio DESC;',
        initialQuery: '',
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
(1, 'Rosalía', 'España'),
(2, 'Bad Bunny', 'Puerto Rico'),
(3, 'Bizarrap', 'Argentina'),
(4, 'Shakira', 'Colombia');

INSERT INTO canciones (id, titulo, artista_id, duracion_segundos, reproducciones) VALUES
(1, 'Despechá', 1, 157, 850000),
(2, 'Motomami', 1, 190, 420000),
(3, 'Tití Me Preguntó', 2, 243, 1200000),
(4, 'Me Porto Bonito', 2, 178, 1450000),
(5, 'Monaco', 2, 267, 980000),
(6, 'Bzrp Music Sessions #53', 3, 213, 1600000),
(7, 'Bzrp Music Sessions #52', 3, 201, 1800000),
(8, 'Hips Don''t Lie', 4, 218, 1100000),
(9, 'Acróstico', 4, 170, 650000);
`,
    challenges: [
      {
        id: 'reto-02-01',
        title: 'Conteo Total del Catálogo',
        subtitle: 'La función COUNT en acción',
        storyContext: 'El nuevo inversionista quiere saber exactamente cuántas pistas hay cargadas en el catálogo de la plataforma.',
        objective: 'Calcula el número total de canciones en la tabla "canciones" dándole el alias "total_canciones".',
        canonicalQuery: 'SELECT COUNT(*) AS total_canciones FROM canciones;',
        initialQuery: 'SELECT COUNT(*) AS total_canciones FROM canciones;\n',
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
        storyContext: 'Para calcular las regalías que debe pagar el servicio de streaming, el equipo financiero necesita saber la suma total de reproducciones de todas las canciones combinadas.',
        objective: 'Calcula la suma total de "reproducciones" de la tabla "canciones" con el alias "total_reproducciones".',
        canonicalQuery: 'SELECT SUM(reproducciones) AS total_reproducciones FROM canciones;',
        initialQuery: '',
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
        storyContext: 'Se está preparando un informe de productividad discográfica. Queremos ver cuántas canciones tiene cada artista_id en la base de datos.',
        objective: 'Selecciona "artista_id" y el conteo de canciones con el alias "cantidad_canciones" agrupado por "artista_id".',
        canonicalQuery: 'SELECT artista_id, COUNT(*) AS cantidad_canciones FROM canciones GROUP BY artista_id;',
        initialQuery: '',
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
        storyContext: 'Solo queremos premiar a los artistas prolíficos: aquellos que tengan estrictamente más de 2 canciones en la base de datos.',
        objective: 'Muestra "artista_id" y "COUNT(*) AS total" de aquellos artistas que tengan más de 2 canciones utilizando HAVING.',
        canonicalQuery: 'SELECT artista_id, COUNT(*) AS total FROM canciones GROUP BY artista_id HAVING COUNT(*) > 2;',
        initialQuery: '',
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
        storyContext: 'El departamento de logística necesita emitir las facturas. Necesitamos una lista con el nombre del cliente y el monto de cada pedido que haya realizado.',
        objective: 'Selecciona "c.nombre" y "p.monto" uniendo la tabla "clientes c" con "pedidos p" usando INNER JOIN.',
        canonicalQuery: 'SELECT c.nombre, p.monto FROM clientes c INNER JOIN pedidos p ON c.id = p.cliente_id;',
        initialQuery: 'SELECT c.nombre, p.monto\nFROM clientes c\nINNER JOIN pedidos p ON c.id = p.cliente_id;\n',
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
        storyContext: 'Marketing quiere lanzar una campaña especial para clientes que se registraron pero NUNCA han realizado una compra. Debes encontrar quiénes son.',
        objective: 'Selecciona el "nombre" y "ciudad" de los clientes que NO tienen ningún pedido registrado (donde p.id IS NULL).',
        canonicalQuery: 'SELECT c.nombre, c.ciudad FROM clientes c LEFT JOIN pedidos p ON c.id = p.cliente_id WHERE p.id IS NULL;',
        initialQuery: '',
        hints: [
          'Usa LEFT JOIN para traer a TODOS los clientes aunque no tengan pedidos.',
          'Filtra en el WHERE con la condición "p.id IS NULL".'
        ],
        requiredKeywords: ['LEFT JOIN', 'IS NULL'],
        xpReward: 100
      }
    ]
  }
];
