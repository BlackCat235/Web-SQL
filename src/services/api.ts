/**
 * Resuelve la ruta adecuada de la API PHP en Laragon
 * Compatible tanto con:
 * - Vite dev server (http://localhost:5173/ -> /api/...)
 * - VirtualHost de Laragon (http://web-sql.test/ -> /api/...)
 * - Subcarpeta estándar de Apache (http://localhost/Web-SQL/ -> /Web-SQL/api/...)
 */
export function getApiEndpoint(endpoint: string): string {
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint.slice(1) : endpoint;
  const path = window.location.pathname;
  if (path.startsWith('/Web-SQL')) {
    return `/Web-SQL/api/${cleanEndpoint}`;
  }
  return `/api/${cleanEndpoint}`;
}
