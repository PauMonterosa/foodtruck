# FoodTruck

Prototipo PWA para planificar menu semanal, generar lista de compra, estimar macros, comparar precios en Aldi, Consum, Bonpreu y Lidl, puntuar productos por codigo de barras y exportar recordatorios al calendario de iPhone.

## Como probarlo

Abre `index.html` en un navegador o sirve la carpeta con un servidor local:

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

Luego entra en `http://127.0.0.1:8765`.

## Camino a producto real

- Precios: conectar adaptadores por supermercado para Aldi, Consum, Bonpreu y Lidl. El prototipo usa precios de muestra y una capa preparada para sustituirlos por datos reales.
- Ubicacion: la app puede pedir permiso de ubicacion y buscar supermercados cercanos con OpenStreetMap/Overpass desde el navegador. Si no hay permiso o conexion, mantiene la lista local.
- Correccion de precios: cualquier precio del comparador se puede editar desde la pestaña Precios y queda guardado en el dispositivo.
- Macros: la pestaña Macros calcula TMB con Mifflin-St Jeor y propone limites diarios de calorias, proteina, carbohidratos y grasa.
- Productos: la pestaña Productos permite guardar codigos de barras, macros por 100 g, precio y una score interna A-E.
- Ideas online: la pestaña Menu puede cargar platos aleatorios de TheMealDB con preparacion resumida y usa ideas guardadas si no hay conexion.
- Recomendacion inteligente: el menu se ordena por puntuacion segun tiempo disponible, temporada, objetivo nutricional, macros y coste estimado.
- iPhone: publicar como PWA con HTTPS para instalar desde Safari. Para recordatorios nativos, usar exportacion `.ics` ahora o una app Expo/React Native mas adelante.
- Backend: necesario para claves, cache de precios, usuarios, menus guardados, notificaciones push y consulta real de productos por codigo de barras.
