# Clon Netflix (organizado)

Instrucciones de organización y configuración de variables de entorno:

- Crea un archivo `.env.local` en la raíz del proyecto con tu API key (no lo subas al repositorio):

  VITE_API_KEY=tu_api_key_aqui

- Usa `import.meta.env.VITE_API_KEY` (ya se expone a través de `src/utils/api.js` como `API_KEY`).
- He creado `src/utils/api.js` con:

```js
export const API_KEY = import.meta.env.VITE_API_KEY;
export const BASE_URL = 'https://api.themoviedb.org/3';
```

- He copiado los estilos a `src/styles/` y actualizado los imports en los componentes.
- No apliqué cambios de indentado ni corrí Prettier automáticamente (me pediste no reindentar). Si quieres que instale Prettier y lo ejecute, dime y lo hago.
# clon-netflix
# clon-netflix
