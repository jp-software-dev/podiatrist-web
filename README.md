<div align="center">

# 🦶 Clínica de Podología — Página de aterrizaje

**Sitio de una sola página para un consultorio de podología clínica avanzada, enfocado en conversión, confianza y rendimiento.**

🌐 **Sitio en vivo:** [consultorio-podologico.vercel.app](https://consultorio-podologico.vercel.app)

![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)
![GSAP](https://img.shields.io/badge/gsap-%2388CE02.svg?style=for-the-badge&logo=greensock&logoColor=white)
![Vercel](https://img.shields.io/badge/vercel-%23000000.svg?style=for-the-badge&logo=vercel&logoColor=white)

![Peso en escritorio](https://img.shields.io/badge/peso%20escritorio-659%20KB-2ea44f?style=flat-square)
![Peso en móvil](https://img.shields.io/badge/peso%20m%C3%B3vil-470%20KB-2ea44f?style=flat-square)
![Reducción](https://img.shields.io/badge/reducci%C3%B3n-%E2%88%9292%25-2ea44f?style=flat-square)
![Sin compilación](https://img.shields.io/badge/compilaci%C3%B3n-no%20requerida-informational?style=flat-square)

</div>

---

## Recorrido del sitio

<img src="docs/recorrido.gif" alt="Recorrido en video de todo el sitio" width="100%">

<table>
<tr><td width="50%" valign="top"><img src="docs/inicio.jpg" alt="Inicio" width="100%"><br><sub>Inicio</sub></td><td width="50%" valign="top"><img src="docs/sobre-mi.jpg" alt="Sobre mí" width="100%"><br><sub>Sobre mí</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/servicios.jpg" alt="Servicios" width="100%"><br><sub>Servicios</sub></td><td width="50%" valign="top"><img src="docs/ubicacion.jpg" alt="Ubicación" width="100%"><br><sub>Ubicación</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/contacto.jpg" alt="Contacto" width="100%"><br><sub>Contacto</sub></td></tr>
</table>

El pie enlaza a las redes sociales y el botón flotante abre WhatsApp.

## 📑 Contenido

- [Descripción general](#-descripción-general)
- [Funciones](#-funciones)
- [Servicios incluidos](#-servicios-incluidos)
- [Rendimiento](#-rendimiento)
- [Tecnologías](#-tecnologías)
- [Estructura del proyecto](#-estructura-del-proyecto)
- [Ejecución local](#-ejecución-local)
- [Guía de mantenimiento](#-guía-de-mantenimiento)
- [Despliegue](#-despliegue)
- [Convención de commits](#-convención-de-commits)
- [Autor](#-autor)

---

## 📌 Descripción general

Página de aterrizaje profesional y adaptable para una clínica de podología. Presenta al especialista, el catálogo de tratamientos, la ubicación del consultorio y los canales de contacto directo, con el objetivo de convertir las visitas en citas agendadas por WhatsApp.

El proyecto sigue una **arquitectura esencial**: HTML, CSS y JavaScript puros, sin frameworks ni paso de compilación, lo que mantiene simple el mantenimiento y mínimos los tiempos de carga.

## ✨ Funciones

| | Función | Descripción |
| --- | --- | --- |
| 🧭 | **Una sola página** | Navegación con desplazamiento suave entre Inicio, Sobre mí, Servicios, Ubicación y Contacto, sin recargas. |
| 💬 | **Conversión por WhatsApp** | Botón flotante que abre un chat directo para agendar citas. |
| 🎬 | **Portada con video** | Video de fondo ligero con un degradado que mantiene legible el texto. |
| 🩺 | **Catálogo de servicios** | Nueve tratamientos en filas editoriales con imagen, descripción, beneficios y precio inicial. |
| 👨‍⚕️ | **Sección «Sobre mí»** | Perfil del especialista con foto, formación, especialización y experiencia. |
| 📍 | **Ubicación interactiva** | Mapa incrustado y datos de contacto accesibles. |
| ✨ | **Animaciones de aparición** | Entrada escalonada en la portada y apariciones al desplazarse con GSAP y ScrollTrigger. Si el sistema pide movimiento reducido, solo hay un fundido. |
| 📱 | **Totalmente adaptable** | Diseño pensado primero para móvil que se ajusta a teléfonos, tabletas y escritorio. |

## 🩺 Servicios incluidos

La sección de servicios presenta nueve tratamientos, cada uno con imagen, descripción, beneficios y precio inicial en pesos mexicanos. Al ser un sitio de ejemplo, los precios son ficticios:

1. Consulta de diagnóstico — desde $400 MXN
2. Uñas enterradas — desde $700 MXN
3. Quiropodia clínica — desde $500 MXN
4. Onicomicosis — desde $600 MXN
5. Pie diabético — desde $650 MXN
6. Ortopodología — desde $2,200 MXN
7. Análisis biomecánico de la marcha — desde $900 MXN
8. Tratamiento de verrugas plantares — desde $750 MXN
9. Terapia láser podológica — desde $600 MXN

## ⚡ Rendimiento

Medido con Chrome contra el sitio servido en local, con la caché desactivada:

| Métrica | Antes | Ahora | Mejora |
| --- | ---: | ---: | ---: |
| Peso total — escritorio | 8.4 MB | **659 KB** | −92% |
| Peso total — móvil | 6.3 MB | **470 KB** | −93% |
| Imágenes (10) | ~21 MB | ~1.5 MB | −93% |
| Video de portada | 3.5 MB | 286 KB / 97 KB | −92% / −97% |
| Fuente de iconos | 760 KB | 6 KB | −99% |

> El LCP se midió sin simular una red lenta. Para obtener valores reales, ejecuta [PageSpeed Insights](https://pagespeed.web.dev/) sobre la URL de producción.

### Técnicas aplicadas

- **Imágenes WebP** (calidad 85, resolución original) servidas con `<picture>` y el PNG original como respaldo para navegadores sin soporte.
- **Dimensiones reales** (`width` / `height`) en cada imagen y en el video para reservar su espacio y evitar saltos de diseño (CLS).
- **Carga diferida** con `loading="lazy"` y `decoding="async"` en todas las imágenes.
- **Video de portada propio**, sin pista de audio, en dos resoluciones: 720p para escritorio y 360p para móvil (`<source media>`).
- **Póster WebP** del primer cuadro del video, precargado con `fetchpriority="high"` para acelerar el LCP.
- **Subconjunto de iconos**: la fuente de Tabler Icons contiene solo los 25 iconos que usa el sitio.
- **Caché de larga duración** (`max-age=31536000, immutable`) para todos los recursos de `/public` en Vercel.

## 🛠 Tecnologías

| Área | Herramienta |
| --- | --- |
| Marcado | HTML5 semántico |
| Estilos | CSS3: propiedades personalizadas, Flexbox y Grid |
| Interacción | JavaScript puro (ES6+) |
| Animaciones | GSAP 3 + ScrollTrigger |
| Iconos | Tabler Icons 2.47.0 (subconjunto propio) |
| Tipografía | Montserrat y Open Sans (Google Fonts) |
| Control de versiones | Git y GitHub |
| Alojamiento | Vercel (despliegue continuo desde `main`) |

## 📁 Estructura del proyecto

```
podiatrist-web/
├── index.html                     # Estructura de la página
├── css/
│   ├── styles.css                 # Estilos y puntos de quiebre
│   └── tabler-icons-subset.css    # Reglas de los iconos de Tabler usados
├── js/
│   └── main.js                    # Navegación, desplazamiento suave y animaciones
├── public/
│   ├── icono_circular.ico         # Favicon
│   ├── fonts/                     # Fuente de iconos reducida (~6 KB)
│   ├── images/                    # Imágenes WebP + PNG originales de respaldo
│   └── videos/                    # Video de portada (720p y 360p) y su póster WebP
├── vercel.json                    # Cabeceras de caché para recursos estáticos
└── README.md
```

## 🚀 Ejecución local

**Requisitos:** un navegador moderno. Node.js es opcional, solo para levantar un servidor local.

```bash
# 1. Clonar el repositorio
git clone https://github.com/jp-software-dev/podiatrist-web.git

# 2. Entrar a la carpeta
cd podiatrist-web

# 3. Iniciar un servidor estático (o abrir index.html directamente)
npx serve .
```

No hay dependencias que instalar ni paso de compilación.

## 🧰 Guía de mantenimiento

### Agregar o reemplazar imágenes

1. Convierte la imagen a **WebP** (calidad 85, máximo 1600 px de ancho) y conserva el PNG original junto a ella en `public/images/`.
2. Insértala con `<picture>`, primero el `<source>` WebP y el `<img>` PNG como respaldo:

   ```html
   <picture>
     <source srcset="public/images/Name.webp" type="image/webp">
     <img src="public/images/Name.png" alt="Description" width="1402" height="1122" loading="lazy" decoding="async">
   </picture>
   ```

3. Usa siempre el `width` y `height` reales de la imagen.

### Reemplazar el video de portada

1. Exporta dos versiones MP4 (H.264) **sin audio**: 1280×720 y 640×360.
2. Extrae el primer cuadro y guárdalo como póster WebP.
3. Ponlos en `public/videos/` con **nombres nuevos** y actualiza las rutas en `index.html` (video, `<source>` y `<link rel="preload">`).

### Agregar iconos

La fuente de iconos solo incluye los 25 que usa el sitio. Para agregar uno de [Tabler Icons](https://tabler.io/icons), vuelve a generar `public/fonts/tabler-icons-subset.woff` incluyendo su código y añade su regla a `css/tabler-icons-subset.css`. De lo contrario, el icono no se mostrará.

### Caché y nombres de archivo

El navegador guarda los recursos de `/public` durante **un año**. Cuando reemplaces una imagen, un video o una fuente, **cambia el nombre del archivo**; si reutilizas el nombre, las visitas seguirán viendo la versión anterior.

## 🚢 Despliegue

El sitio se publica en **Vercel** con despliegue continuo:

1. Cada subida a `main` en GitHub crea un despliegue nuevo automáticamente.
2. Las cabeceras de caché y seguridad (`X-Frame-Options`, `X-Content-Type-Options`) se definen en `vercel.json` y solo aplican al despliegue de Vercel.
3. `development` es la rama de trabajo: los cambios se prueban ahí (Vercel genera una vista previa) y después se integran a `main`.

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "DENY" }
      ]
    },
    {
      "source": "/public/(.*)",
      "headers": [
        { "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }
      ]
    }
  ]
}
```

## 📝 Convención de commits

El historial sigue [Conventional Commits](https://www.conventionalcommits.org/es/):

| Prefijo | Uso |
| --- | --- |
| `feat` | Función o sección nueva |
| `fix` | Corrección de errores |
| `perf` | Mejora de rendimiento |
| `style` | Cambios visuales o de estilo que no alteran la lógica |
| `docs` | Documentación |

## 👤 Autor

**Juan Pablo Mercado** — [@jp-software-dev](https://github.com/jp-software-dev)
