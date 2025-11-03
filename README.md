Podcaster – Prueba Front-End (Vite + React + TypeScript)

SPA que consume el Top 100 de podcasts y el detalle de episodios desde iTunes.
Incluye cacheo con TTL en localStorage, filtro instantáneo, rutas limpias y un pequeño feat adicional de “Últimos vistos”.

🧱 Stack

Vite + React 18 + TypeScript

react-router-dom v6

CSS plano (sin frameworks)

Cache de datos con localStorage (TTL 24h)

Proxy allorigins para CORS

▶️ Demo local

# Requisitos: Node.js 18+

# 1) Instalar deps

npm i

# 2) Desarrollo

npm run dev

# 3) Build de producción

npm run build

# 4) Previsualizar build

npm run preview

Si el proyecto marca error de rutas o enlaces, asegúrate de tener instalada la dependencia:

npm i react-router-dom

📁 Estructura
src/
├─ api/
│ └─ itunes.ts
├─ components/
│ ├─ Header.tsx
│ ├─ LoadingDot.tsx
│ ├─ PodcastCard.tsx
│ ├─ Sidebar.tsx
│ └─ Table.tsx
├─ context/
│ └─ LoadingContext.tsx
├─ lib/
│ ├─ cache.ts
│ └─ format.ts
├─ pages/
│ ├─ Home.tsx
│ ├─ PodcastDetail.tsx
│ └─ EpisodeDetail.tsx
├─ main.tsx
├─ router.tsx
└─ styles.css

✅ Requisitos cubiertos

Rutas limpias (sin hash):

/

/podcast/:podcastId

/podcast/:podcastId/episode/:episodeId

3 vistas:

Home (listado + filtro)

Detalle de podcast (sidebar + tabla de episodios)

Detalle de episodio (descripción HTML + audio)

Filtro instantáneo por título/autor en Home.

Cache 24h en localStorage:

Top 100 (toppodcasts)

Detalle + episodios por podcast (lookup)

Indicador de carga en header mientras hay peticiones.

Audio HTML5 en el detalle de episodio.

UI pulida ligera (sombras, hover, search input con icono).

Feat extra: “Últimos vistos” (hasta 3) persistidos en localStorage.

🔎 Datos y CORS

Top 100:
https://itunes.apple.com/us/rss/toppodcasts/limit=100/genre=1310/json

Detalle + episodios:
https://itunes.apple.com/lookup?id={podcastId}&media=podcast&entity=podcastEpisode&limit=200

Se usa allorigins:

https://api.allorigins.win/raw?url={URL_ENCODED}

Puedes cambiarlo en src/api/itunes.ts función proxy().

🧩 Feature extra: “Últimos vistos”

En PodcastDetail.tsx se guarda (id, title, image) en localStorage bajo recent@podcasts.

En Home.tsx se muestra una banda horizontal con mini-cards de los últimos 3 podcasts abiertos.

🧪 Prueba manual rápida

Abrir / → aparecen 100 cards, contador y filtro.

Escribir en el filtro → la lista se actualiza en vivo.

Entrar a un podcast → ver sidebar, contador de episodios y tabla.

Entrar a un episodio → ver descripción (HTML) y reproductor (si hay URL).

Volver a / → sección “Últimos vistos” aparece con el podcast visitado.

Refrescar la página → datos deben venir del cache si > 0 y < 24h.

🎨 Ajustes de diseño incluidos

Header con sombra sutil.

Hover en .card con elevación ligera.

input con esquinas redondeadas e icono de búsqueda embebido (SVG data-URI).

Tipografías y espaciados consistentes.

🛠️ Notas y resolución de problemas

Import de estilos: usa siempre la extensión completa.

import "./styles.css";

Archivo del router: debe ser .tsx (contiene JSX).

src/router.tsx

Tipos de fetch: si TS te dice que fetch no existe, revisa tsconfig.json:

"lib": ["ES2020", "DOM", "DOM.Iterable"]

Errores de CORS o JSON: confirma que el proxy allorigins responde
y que la URL está encodeURIComponent-ada en proxy().

📋 Scripts
{
"scripts": {
"dev": "vite",
"build": "tsc -b && vite build",
"preview": "vite preview"
}
}

📌 Decisiones técnicas

Estado de carga centralizado con LoadingContext (contador de peticiones).

Cache TTL de 24h para minimizar llamadas y cumplir el enunciado.

Separación de responsabilidades: API pura en api/, UI en components/, vistas en pages/.

Sin dependencias UI para mantenerlo liviano y legible en una prueba técnica.
