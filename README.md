🏋️‍♂️ TP Final – Herramienta para Entrenadores Personales

Aplicación creada con React + Vite para ayudar a entrenadores personales a llevar la gestión y organización de sus alumnos, incluyendo entrenamientos, dietas y control de pagos.

📌 Descripción General del Proyecto

Este proyecto es una herramienta web de gestión diseñada para entrenadores personales que trabajan con múltiples alumnos.
El objetivo es permitirles administrar fácilmente:

Datos personales de cada alumno

Rutinas de entrenamiento

Planes de alimentación

Estado y fechas de pagos

Búsqueda rápida de información

La aplicación está construida con React, organiza sus vistas mediante una estructura de componentes y utiliza React Router para navegar entre páginas sin recargar la web.

🧭 Secciones Principales de la Aplicación
1️⃣ Página de Inicio (Home)

Presenta la aplicación y funciona como punto de acceso a las demás secciones.

Brinda una descripción breve de la herramienta y sus beneficios para entrenadores.

2️⃣ Gestión de Alumnos

Aquí el entrenador puede ver la lista completa de alumnos cargados en el sistema.

Funcionalidades:
🔍 Buscador de alumnos

Permite buscar por nombre.

Filtra en tiempo real mientras el usuario escribe.

Útil cuando el entrenador tiene muchos alumnos y necesita encontrar uno rápidamente.

📄 Vista de cada alumno

Cada alumno muestra:

Nombre

Objetivo

Estado de pago

Enlace para ver sus rutinas/dietas

Esto permite una visión rápida y ordenada.

3️⃣ Entrenamientos

Sección destinada a asignar y visualizar rutinas de entrenamiento.

Funcionalidades:

Muestra la rutina correspondiente a cada alumno.

Las rutinas están organizadas por días o por grupos musculares (dependiendo de tu implementación).

El entrenador puede consultar fácilmente qué debe realizar cada alumno.

4️⃣ Dietas

Sección destinada a planificaciones alimenticias personalizadas para cada alumno.

Funcionalidades:

Visualización de la dieta asignada.

Organización por días, comidas o plan semanal (según tu contenido).

Permite complementar el plan de entrenamiento con la planificación nutricional.

5️⃣ Pagos

Aquí el entrenador puede consultar el estado de pago de cada alumno.

Funcionalidades:

Mostrar si un pago está:

Pendiente

Al día

Vencido

Visualizar fecha de último pago o próximo vencimiento.

Facilita el seguimiento económico del entrenador.

⚙️ Cómo Funciona la Aplicación
✔️ Componentes reutilizables

La app está construida en React con componentes separados para:

Alumnos

Cards individuales

Formularios

Secciones de detalle

Barras de búsqueda (inputs controlados)

Esto mejora la escalabilidad y claridad del código.

✔️ React Router

Permite navegar entre secciones:

/ → Home

/alumnos

/entrenamientos

/dietas

/pagos

Todo esto sin recargar la página.

✔️ Datos

Los datos pueden estar:

en archivos locales (JSON o arrays dentro de servicios), o

simulados como base de datos local

La página muestra esa información organizada en listas y componentes.

🔎 Buscadores

Los buscadores usan inputs controlados + .filter() para filtrar resultados dinámicamente.

Características:

Filtrado instantáneo

Insensible a mayúsculas/minúsculas

Mejora usabilidad del entrenador

Ejemplo:
Escribís “Juan”, y solo aparece ese alumno.

📦 Scripts del Proyecto
Instalar dependencias
npm install

Modo desarrollo
npm run dev

Build de producción
npm run build

Deploy a GitHub Pages
npm run deploy


La app se publica automáticamente en GitHub Pages dentro de la carpeta dist.

🚀 Tecnologías Utilizadas

React 19

Vite

React Router DOM

CSS / Tailwind (si usaste)

gh-pages (para deploy)

🧑‍🏫 Objetivo del Trabajo Práctico

Crear una aplicación web funcional con React

Implementar componentes reutilizables

Navegación mediante React Router

Manejo de estado y eventos (inputs, buscadores, listas)

Presentación visual clara y profesional

Deploy funcionando en GitHub Pages

📌 Conclusión

Esta herramienta facilita el trabajo de los entrenadores personales permitiéndoles centralizar información importante de cada alumno: rutinas, dietas, pagos y datos personales, todo en una interfaz limpia, rápida y organizada.
