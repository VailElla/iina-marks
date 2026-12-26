<p align="center">
  <a href="./README.md">English</a> &nbsp;·&nbsp; <a href="./README.zh-CN.md">简体中文</a> &nbsp;·&nbsp; <a href="./README.zh-TW.md">繁體中文</a> &nbsp;·&nbsp; <a href="./README.ja.md">日本語</a> &nbsp;·&nbsp; <a href="./README.ko.md">한국어</a><br>
  <strong>Español</strong> &nbsp;·&nbsp; <a href="./README.fr.md">Français</a> &nbsp;·&nbsp; <a href="./README.de.md">Deutsch</a> &nbsp;·&nbsp; <a href="./README.ru.md">Русский</a> &nbsp;·&nbsp; <a href="./README.pt-BR.md">Português</a>
</p>

# IINA Marks

Marca un momento con **B**, o presiona **I** y **O** para guardar un rango mientras ves un video local en [IINA](https://iina.io/). Añade notas más tarde y pasa solo el JSON o CSV de ese video a un editor o a un script.

[Descarga el plugin](https://github.com/VailElla/iina-marks/releases/latest/download/iina-marks.iinaplgz)

## Instalar

En IINA Settings → Plugins, instala desde GitHub usando `VailElla/iina-marks`. Alternativamente, abre el archivo `.iinaplgz` descargado con IINA. Habilita **IINA Marks** y vuelve a abrir tu video. Probado con IINA 1.5.2 en Apple Silicon. No se requieren herramientas adicionales.

| Clave | Acción |
| --- | --- |
| B | Guardar un punto de inmediato |
| I | Iniciar un rango |
| O | Terminar el rango en una posición posterior |
| J / K | Saltar a la marca anterior o siguiente y continuar desde el otro extremo al llegar al límite |
| Control + M | Abrir la barra lateral de Marcas |

Pulsa las teclas de letra sin Shift. Todas las acciones están disponibles en el menú de plugins. Para evitar conflictos con otro plugin, cambia los nombres de teclas mpv en las preferencias del plugin o escribe `none`, luego reinicia IINA.

## Revisión y exportación

Haz clic en una hora en la barra lateral para saltar a ella. **Nota** reemplaza la nota de esa fila. Usa **×** para eliminar una marca después de confirmar. Se pueden añadir puntos dentro de un rango. Termina o cancela un rango abierto antes de exportar.

Haz clic en **JSON** o **CSV** en la parte inferior de la barra lateral. Para `Interview.mp4`, el complemento crea `Interview.json` o `Interview.csv` junto a la fuente. Los nombres de archivo existentes obtienen un sufijo numérico. El directorio debe ser de escritura. Cada exportación incluye el nombre del archivo y solo las marcas del video correspondiente, en orden cronológico. Usa JSON para conservar el texto de las notas exactamente. CSV añade un apóstrofe antes del texto similar a fórmulas para los lectores de hojas de cálculo.

```json
{
  "version": 1,
  "video": "Interview.mp4",
  "unit": "seconds",
  "marks": [
    {"id":"a","type":"point","start":18.25,"end":null,"note":"Check spelling"},
    {"id":"b","type":"range","start":42.3,"end":69.8,"note":"Opening answer"}
  ]
}
```

## Almacenamiento y privacidad

Las marcas y rangos inacabados se guardan automáticamente en el directorio de datos local del plugin, clasificados por la ruta de archivo absoluta. Mover o renombrar un video rompe la asociación. Exporta primero. Reemplazar un video en la misma ruta reutiliza sus marcas. Las exportaciones omiten la ruta padre. Son archivos de transferencia manual y no pueden importarse en esta versión.

El complemento utiliza la pantalla de visualización y el acceso a archivos de IINA para el almacenamiento local y las exportaciones. No realiza solicitudes de red, no ejecuta comandos externos y nunca escribe en el video. Las notas y los nombres de archivo pueden contener información privada. Reviselos antes de compartirlos.

## Desarrollo

Ejecuta `node --test test.js` con Node.js 22 o posterior. Ejecuta `./package.sh` en macOS para compilar el archivo de descarga. El propio plugin utiliza JavaScript y HTML puros. Para comprobar la reproducción, usa un video temporal, marca dos puntos y un rango en pantalla completa, añade una nota, vuelve a abrir, busca y compara ambos exportes.

La convención de navegación J/K se inspiró en [Bookmarks Pro](https://github.com/aminozuur/iina-bookmarks-pro). Este complemento se desarrolló de forma independiente con OpenAI Codex. Licenciado bajo la [Licencia MIT](LICENSE).
