# Santiago Bauer — Portfolio V6.1
## GitHub Pages Production Edition

Versión estática adaptada para GitHub Pages. Conserva el diseño, las animaciones Canvas, los gráficos procedurales, la galería, los temas y el sistema ES/EN de V6.

**URL de publicación prevista:** https://santiagobauer.github.io/index.html/

> La configuración presupone que el repositorio se llama `index.html` y que Pages lo publica como sitio de proyecto. Confirmá el nombre real del repositorio antes de publicar.

## 1. Desarrollo local en Windows

Extraé el ZIP. Abrí PowerShell en la carpeta raíz y ejecutá:

```powershell
py tools/serve.py
```

Abrí `http://127.0.0.1:8000`. Detené el servidor con `Ctrl + C`.

No abras `index.html` con doble clic: el catálogo JSON se carga mediante `fetch()` y requiere HTTP.

## 2. Validar y preparar

```powershell
py tools/check.py
py tools/prepare_pages.py --output _site
```

`_site` contiene solo los archivos estáticos del sitio. Python es una herramienta de desarrollo, no una dependencia de producción.

## 3. Configurar el repositorio

1. Abrí `santiagobauer/index.html` (si ese es efectivamente su nombre).
2. Subí el contenido de esta carpeta a la raíz del repositorio, no la carpeta contenedora `portfolio_v6_1`.
3. Confirmá que `index.html`, `404.html`, `favicon.svg`, `styles/`, `js/` y `data/` queden en la raíz.
4. Conservá `.nojekyll` y `.github/workflows/pages.yml`.

## 4. Publicar con GitHub Actions

El workflow `.github/workflows/pages.yml` se ejecuta ante push a `main` o `master`, y también manualmente. Valida archivos, prepara `_site`, sube el artefacto y despliega con las acciones oficiales de GitHub Pages.

En GitHub:
1. Entrá a **Settings → Pages**.
2. En **Build and deployment → Source**, seleccioná **GitHub Actions**.
3. En **Actions**, revisá la ejecución del workflow.
4. Una vez completado, abrí la URL indicada por GitHub.

El workflow no se ejecutó contra tu repositorio y no se realizó ninguna publicación desde esta entrega.

## 5. Alternativa manual

En **Settings → Pages**, seleccioná **Deploy from a branch**, elegí la rama (por ejemplo `main`) y la carpeta `/ (root)`. No mezcles dos métodos de publicación sin definir la fuente activa.

## 6. Rutas y subdirectorios

Los CSS y el módulo principal usan rutas relativas al documento. Los imports ES son relativos entre módulos. El catálogo se carga con `new URL("../data/projects.json", import.meta.url)`. Esto permite publicar desde `/` o desde un subdirectorio como `/index.html/`.

La canonical, Open Graph URL, robots y sitemap están configurados para la URL suministrada. Si cambia el nombre del repositorio o el dominio, actualizá esas referencias antes de publicar.

## 7. Actualizar proyectos

Editá `data/projects.json`. Cada proyecto conserva `id`, `name`, `category`, `summary`, `detail`, `status`, `type`, `technologies` y `visual`; los textos deben tener valores `es` y `en`.

## 8. Imágenes

Colocá imágenes publicables en `assets/images/`. Para optimizar JPG/PNG a WebP:

```powershell
py -m pip install Pillow
py tools/optimize_images.py --quality 82
```

Los originales se conservan.

## 9. SEO y contacto

Se configuraron title, description, canonical, Open Graph, Twitter summary, favicon, robots y sitemap con la URL compartida. El botón de contacto apunta al perfil público de GitHub `santiagobauer`, porque no se proporcionó un correo electrónico para publicar.

## 10. Solución de problemas

- **Sin estilos:** verificá que `styles/` esté junto a `index.html`.
- **Galería vacía:** verificá `data/projects.json` y serví el sitio por HTTP/HTTPS.
- **Módulo no encontrado:** revisá mayúsculas/minúsculas; GitHub Pages distingue mayúsculas.
- **404 al refrescar:** la web usa una sola página con anclas y diálogo; no necesita rutas dinámicas.
- **Workflow sin permisos:** elegí GitHub Actions como source en Settings → Pages.
- **Dominio propio:** actualizá canonical, Open Graph, `robots.txt` y `sitemap.xml` después de configurarlo en Pages.

## 11. Arquitectura

- `index.html`: documento principal.
- `styles/`: tokens, temas, layout, componentes y animaciones.
- `js/`: idioma, tema, galería, motion y renderers.
- `data/projects.json`: catálogo.
- `assets/`: recursos visuales.
- `tools/`: servidor, validación, preparación y optimización.
- `.github/workflows/pages.yml`: validación y despliegue.

## 12. Estado de verificación

La validación estructural se ejecuta con `py tools/check.py`. El artefacto estático se prepara con `py tools/prepare_pages.py --output _site`.

Esta entrega no fue publicada y no se verificó una ejecución real del workflow ni el sitio en producción. Antes de anunciarla como publicada, probá el enlace real, idiomas, temas, galería y menú móvil.

No incluye fotografías reales ni zoom fotográfico: los gráficos Canvas son ilustrativos, como en V6.
