# Caravana Navideña en vivo — La Pintana

Dos páginas:

- **index.html** — página pública para redes. Muestra el mapa con el recorrido del día, el carro moviéndose en vivo, el sector por donde va, el siguiente y la barra de avance. Elige sola el recorrido según la fecha (21 dic: El Roble · Antumapu · Centro; 22 dic: Santo Tomás · La Platina · El Castillo). También se puede forzar: `index.html?ruta=elroble` o `index.html?ruta=santotomas`.
- **transmitir.html** — la abre el celular que va en el carro. Inicia sesión, envía la ubicación GPS cada 5 s (y cada 20 s aunque el carro esté detenido) y permite marcar el recorrido como terminado.

`index.html?demo=1` simula el recorrido completo en 2 minutos, sin Firebase (sirve para revisar el diseño).

## Configurar Firebase (10 minutos, plan gratuito Spark)

1. Entra a https://console.firebase.google.com con una cuenta municipal → **Agregar proyecto** (por ejemplo `caravana-lapintana`). Google Analytics no es necesario.
2. **Compilación → Realtime Database → Crear base de datos** → ubicación *Estados Unidos (us-central1)* → **modo bloqueado**.
3. En la pestaña **Reglas**, pega el contenido de `reglas-firebase.json` y publica. Si usas otro correo para transmitir, cámbialo en las reglas.
4. **Compilación → Authentication → Comenzar → Correo electrónico/contraseña → Habilitar**. En **Usuarios → Agregar usuario** crea `caravana@lapintana.cl` con una contraseña segura (es solo para el carro).
5. **Configuración del proyecto (⚙) → Tus apps → Web (</>)** → registra la app → copia el bloque `firebaseConfig` y pégalo en `config.js`. Verifica que tenga `databaseURL`.
6. En **Authentication → Configuración → Dominios autorizados** agrega el dominio donde publicarás (por ejemplo `www.lapintana.cl` o `caravana-lapintana.netlify.app`).

## Publicar

Sube la carpeta completa (index.html, transmitir.html, config.js, rutas.js, img/) a cualquier hosting estático con **https** (el GPS del navegador exige https): web municipal, Netlify (arrastrar la carpeta en app.netlify.com/drop) o GitHub Pages.

- Enlace para redes: `https://TU-DOMINIO/` (o `/index.html`)
- Enlace para el carro (no publicar): `https://TU-DOMINIO/transmitir.html`

## Día del recorrido

- Celular del carro: datos móviles, cargador, brillo bajo. Abrir `transmitir.html` en Chrome (Android) o Safari (iPhone), entrar, elegir el recorrido y tocar **Iniciar transmisión**. Aceptar el permiso de ubicación. **No cambiar de app ni bloquear la pantalla.**
- Al terminar: **Marcar recorrido terminado**.
- Si se hizo una prueba antes, usar **Borrar datos de prueba** para que la página pública vuelva a "desde las 18:30".
- Respaldo: tener lista la *ubicación en tiempo real* de Google Maps desde un segundo celular.

## Privacidad

La base de datos guarda solo la última posición del carro y el estado del recorrido (no guarda historial ni datos de personas). Al día siguiente se pueden borrar desde la página del carro o desde la consola.

## Señal débil (actualización 22 dic)

- Si el carro pierde señal, el mapa público **no se desconecta**: mantiene el carro en la última posición y lo hace avanzar sobre el recorrido a la velocidad que traía (máximo 8 minutos o 1,8 km). Al volver la señal se corrige suavemente.
- El celular del carro calcula su avance y velocidad sobre el recorrido y los envía junto con la ubicación.
- Sin datos móviles, el celular guarda solo la ubicación más reciente y la envía apenas vuelve la señal (indicadores «Conexión» y «Pendientes»).
- Si se recarga la página del carro a mitad de recorrido, retoma el avance guardado.
- «Borrar datos de prueba» pide escribir BORRAR para evitar borrados accidentales durante la caravana.
