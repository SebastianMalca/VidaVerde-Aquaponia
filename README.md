# VidaVerde · Aquaponía

Landing page de una sola página para presentar el proyecto **VidaVerde**: un sistema de acuaponía que conecta peces, bacterias y plantas. Incluye un panel de telemetría con lecturas reales exportadas de **AquaLab**, el ciclo del sistema y una sección de video para explicar el proyecto.

> Las lecturas provienen del export `aqualab-b1032-default-rtdb-export.json` (Firebase Realtime Database).

## Stack

- **React 19** + **Vite 8**
- **Recharts 3** para las gráficas
- CSS puro con variables de diseño
- Tipografías **Fraunces** (títulos) e **Inter** (texto)
- Listo para desplegar en **Vercel**

## Empezar

```bash
npm install
npm run dev
```

Abre `http://localhost:5173`.

```bash
npm run build     # genera dist/
npm run preview   # sirve la build de producción
```

## Estructura

```text
.
├── public/
│   ├── favicon.svg
│   ├── poster.svg            # Portada del video
│   └── video/                # Coloca aquí tu video
├── src/
│   ├── components/
│   │   ├── Charts.jsx        # Gráficas y tooltips
│   │   ├── CycleSection.jsx  # Peces → bacterias → plantas
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx          # Portada + panel de estado
│   │   ├── Icons.jsx         # Iconos SVG propios
│   │   ├── Navbar.jsx
│   │   ├── SectionHead.jsx
│   │   ├── StatGrid.jsx      # Tarjetas de KPIs
│   │   └── VideoSection.jsx  # Reproductor con fallback
│   ├── data/
│   │   ├── aqualab.js        # Procesa el export real y genera KPIs/series
│   │   └── aquaponics.js     # Contenido editorial (capítulos del video)
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
└── vite.config.js
```

## Datos

Las lecturas reales viven en el export de Firebase que está en la raíz del proyecto:

```text
aqualab-b1032-default-rtdb-export.json
```

`src/data/aqualab.js` importa ese archivo y lo procesa al cargar la app:

- Ordena las lecturas por `timestamp` y descarta timestamps inválidos.
- Filtra valores fuera de rangos físicos razonables (pH, temperatura, TDS, humedad y distancia).
- Separa el histórico en sesiones cuando hay más de 30 minutos sin datos.
- Genera la serie suavizada de la última sesión para las gráficas.
- Calcula los KPIs (`kpis`), el resumen del dataset (`summary`) y el estado del relé.
- Expone `latestReading`, `firstReading`, `series` y `lastSessionReadings`.

Para actualizar la página con datos nuevos, reemplaza el JSON por otro export de AquaLab. No hace falta tocar los componentes.

> La serie de las gráficas usa la **última sesión registrada** para que las lecturas sean legibles. El histórico completo se refleja en los KPIs, las tarjetas y el resumen del relé.

## Video

La sección de video acepta un archivo local o una URL pública en formato **MP4/WebM**.

### Opción 1: archivo local

Copia tu video en:

```text
public/video/Acuaponia.mp4
```

No hace falta cambiar código.

El archivo actual mide aproximadamente 105 MB y supera el límite de 100 MiB de GitHub, por lo que no se podrá subir al repositorio tal cual. También supera el límite de carga de archivos estáticos de 100 MB de Vercel Hobby. Reduce el tamaño del MP4 por debajo de ambos límites antes de subir y desplegarlo.

### Opción 2: URL externa

Crea un archivo `.env` en la raíz:

```bash
VITE_VIDEO_URL=https://tu-dominio.com/video/aquaponics.mp4
```

También puedes configurar esta variable en Vercel. El reproductor usa `/video/Acuaponia.mp4` si la variable está vacía.

Si el video no existe o falla, la interfaz muestra un mensaje amable con un enlace a los datos, sin romper la página.

> Para YouTube o Vimeo sería necesario cambiar el `<video>` por un `<iframe>` en `VideoSection.jsx`.

## Desplegar en Vercel

### Desde el panel

1. Sube el repositorio a GitHub, GitLab o Bitbucket.
2. En Vercel, pulsa **Add New → Project** e importa el repositorio.
3. Vercel detecta Vite automáticamente. Verifica:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Pulsa **Deploy**.

No se necesitan rewrites: la app es una sola página sin rutas internas.

### Desde la CLI

```bash
npx vercel
npx vercel --prod
```

Si usas `VITE_VIDEO_URL`, añádela en **Project Settings → Environment Variables** y vuelve a desplegar.

## Diseño

Paleta natural inspirada en acuaponía:

| Uso | Color |
| --- | --- |
| Bosque profundo | `#12281C` / `#1B3A28` |
| Verde hoja | `#5B8F63` |
| Salvia | `#8FB08F` |
| Agua | `#4F9E91` |
| Menta | `#A7D8CF` |
| Crema | `#FBFAF6` / `#F4F1E8` |

Detalles de la interfaz:

- Botones tipo píldora, con hover suave y sombras tenues.
- Tarjetas redondeadas, bordes cálidos y fondos translúcidos.
- Gráficas con tooltips personalizados y colores de la paleta.
- Layout responsive: 4 columnas → 2 → 1.
- Respeto por `prefers-reduced-motion`.
- Enlace para saltar al contenido y foco visible.

## Antes de publicar

- [x] Mostrar las lecturas reales del export de AquaLab.
- [ ] Añadir el video del proyecto.
- [ ] Actualizar el título, la descripción y las etiquetas Open Graph en `index.html`.
- [ ] Revisar el texto del pie y los rangos ideales de cada variable.
- [ ] Verificar la licencia de las imágenes o videos que agregues.

## Scripts

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción en `dist/` |
| `npm run preview` | Vista previa de la build |
