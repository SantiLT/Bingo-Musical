# Bingo Musical Navideño

Frontend estático (`public/`) + 2 funciones serverless (`api/`) + Firebase Realtime Database para las salas.

## Puesta en marcha

1. **Spotify**: en https://developer.spotify.com/dashboard crea una app (tu cuenta necesita Premium).
   Anota `Client ID` y `Client Secret`. No hace falta redirect URI, porque nadie inicia sesión.
2. **Firebase**: crea un proyecto, activa *Realtime Database* y en Reglas pega:
   `{ "rules": { ".read": true, ".write": true } }` (abierto: sirve para una fiesta; borra la base después).
   Copia la URL de la base (`https://xxxx-default-rtdb.firebaseio.com`).
3. En `public/index.html` pega esa URL en `const DB = "..."`.
4. **Vercel**: sube esta carpeta (`vercel` desde la terminal, o un repo de GitHub) y define las variables de entorno
   `SPOTIFY_CLIENT_ID` y `SPOTIFY_CLIENT_SECRET`.
5. Prueba con una playlist pública real: si `/api/playlist` falla, el buscador sigue funcionando.

## Pendiente a verificar
- Si Spotify permite leer playlists con credenciales de app (sin login de usuario). Si no, queda el buscador.
- Playlists solo públicas. Máx. 200 canciones por importación.
