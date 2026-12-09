# Gestión de campeonatos deportivos

Proyecto de portafolio de Gustavo Ferro. Aplicación web de gestión de fútbol amateur, con una demostración interactiva sin altas reales ni contratación.

## Funcionalidades
- Portal de consulta con campeonato ficticio de 24 equipos.
- Campeonato editable de hasta 4 equipos y 5 jugadores por equipo.
- Inscripciones simuladas por delegados, confirmación y aprobación de planteles.
- Fixture, resultados, tablas, estadísticas, disciplina y reportes.

## Arquitectura
El proyecto original se desarrolló con HTML, CSS, JavaScript, Node.js, Firebase Authentication, Firestore y un servicio en Render. La versión de portafolio ejecuta la simulación en el navegador, con almacenamiento local y roles ficticios; no requiere credenciales ni conecta con el backend real. `motor-deportivo/` conserva una muestra de los módulos de cálculo del servidor, sin configuración de producción. No incluye el backend completo.

## Ejecutar localmente
Desde la raíz del repositorio: `python -m http.server 8091 --bind 127.0.0.1 --directory public`. Abrir http://127.0.0.1:8091. Usar exclusivamente datos ficticios. Restablecer demo borra los cambios de la simulación.

## Estado
Versión candidata de portafolio con recursos gráficos y plantillas de ejemplo incorporados. Pendiente de comprobar en el navegador y de revisión final antes de publicar. No subir los respaldos ni el proyecto comercial original. La configuración Firebase de este paquete sirve solo para Hosting; no despliega reglas ni bases de datos.
