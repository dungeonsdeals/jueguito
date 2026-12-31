# Dungeon Deals · Contadores de la mazmorra

Aplicación móvil hecha con **Expo SDK 58** y **React Native**, compatible con **Android**, **iPhone** y **Expo Go**. Tiene cuatro contadores medievales —**Vueltas**, **Stops**, **Simpatía** y **Propiedades**— que van del **1 al 20**, con flechas a izquierda y derecha para sumar o restar de uno en uno.

El título de la barra **Propiedades** es además un **menú desplegable**: al pulsarlo se elige una de las **10 propiedades** de la mazmorra y se abre su ficha con todas sus reglas. Todo el progreso (contadores y propiedad elegida) se guarda localmente en el teléfono.

![Dungeon Deals · pantalla principal](capturas/01-inicio.png)

## Probar ahora en tu teléfono

El servidor está levantado con un túnel público de Expo. El código QR está en la raíz del proyecto:

- **Imagen del QR:** [`dungeon-deals-qr.png`](dungeon-deals-qr.png)
- **Página para escanear más cómodamente:** [`dungeon-deals-qr.html`](dungeon-deals-qr.html)
- **Enlace del túnel:** `exp://3c0kpck-anonymous-8081.exp.direct`

Pasos:

1. Instala **Expo Go** actualizado desde Google Play (Android) o la App Store (iPhone).
2. Escanea el QR:
   - **Android:** abre Expo Go → *Scan QR code*.
   - **iPhone:** abre la app Cámara o el escáner de Expo Go.
3. La app **Dungeon Deals** se cargará dentro de Expo Go. La primera vez verás los cuatro contadores en **1**.

> **Importante:** el QR y el enlace del túnel solo funcionan mientras el servidor de esta computadora siga encendido. El túnel es anónimo y cambia si se reinicia el servidor. Si el QR deja de funcionar, ejecuta `iniciar.bat` y escanea el nuevo QR que aparecerá en la terminal.

### Volver a iniciar el servidor

Haz doble clic en **`iniciar.bat`** o, desde una terminal en esta carpeta:

```bat
iniciar.bat
```

El script agrega Node.js al `PATH` de esa ventana y ejecuta `expo start --tunnel ngrok`. También puedes usar directamente:

```bat
set "PATH=%LOCALAPPDATA%\Programs\nodejs;%PATH%"
npx expo start --tunnel ngrok
```

Si algún día falta el proveedor del túnel:

```bat
npm install -g @expo/ngrok@^4.1.0
```

**En la misma red Wi-Fi** también puedes arrancar sin túnel:

```bat
set "PATH=%LOCALAPPDATA%\Programs\nodejs;%PATH%"
npx expo start --lan
```

## Cómo se usa

- **Cuatro barras:** `VUELTAS` (oro), `STOPS` (ascua), `SIMPATÍA` (violeta) y `PROPIEDADES` (musgo). Cada una tiene su placa, su color y su escudo.
- **Rango 1–20:** cada flecha suma o resta exactamente 1. Al llegar a 1 la flecha izquierda se desactiva; al llegar a 20 se desactiva la derecha. Debajo de cada contador hay 20 marcas que se encienden según el valor.
- **Desplegable de propiedades:** el título de la barra `PROPIEDADES` lleva una flecha hacia abajo. Al pulsarlo se abre una lista con las 10 propiedades, su icono, su impuesto y el número de copias cuando corresponde.
- **Ficha de propiedad:** al tocar una propiedad, el menú se cierra, la barra pasa a mostrar el nombre elegido (por ejemplo `CEMENTERIO` o `PUENTE DE LOS ACERTIJOS`) y se abre una pantalla con su descripción completa: impuesto, copias, explicación y efectos por tirada o por rol (dueño/rivales). Desde ahí se puede **CAMBIAR** de propiedad o **VOLVER** a los contadores.
- **Propiedad recordada:** la propiedad elegida se conserva al cerrar y volver a abrir la app, y también al pulsar «Reiniciar».
- **Reinicio seguro:** el botón «Reiniciar» pide confirmación antes de devolver los cuatro contadores a 1.
- **Estilo medieval:** muro de piedra, arco gótico, antorchas con resplandor animado, escudos con remaches, tipografía gótica y paleta de oro viejo, bronce, piedra, musgo, ascuas y violeta.
- **Animaciones y respuesta táctil:** el escudo hace un pequeño salto al cambiar el número, la ficha entra con un fundido suave y las pulsaciones tienen vibración háptica en Android e iOS.
- **Diseño adaptable:** tres tamaños de barra (`regular`, `compact` y `tiny`) según el alto y ancho disponibles, probados desde 360 × 640 sin desbordamiento horizontal.
- **Sin cuentas ni servidores externos:** no hay publicidad, analítica ni conexiones a servicios de terceros.

## Propiedades incluidas

Las reglas están escritas tal como se indicaron, con correcciones ligeras de ortografía y redacción. Se incluyen **10 propiedades**:

| Propiedad | Impuesto | Copias | Idea principal |
| --- | --- | --- | --- |
| **Cementerio** | Sin impuesto | ×1 | Puntos por esbirro derrotado y «Susto fantasmal» si un rival no paga. |
| **Fuente de la Diosa** | 20 | ×1 | Restaura salud lanzando una moneda; el dueño recupera la mitad de su salud máxima. |
| **Granja** | 0 | ×2 | +5 de oro al pasar por Salida y al comprar territorios a los lados; con ambas granjas se duplica (máximo +60). |
| **Tierra de Hongos** | 0 | ×1 | Sin impuestos, siempre hay esporas; el dueño y los rivales tiran D10 con efectos opuestos. |
| **Mano del Rey Muerto** | 0 | ×1 | +2 al dado de ataque (D12) del dueño, Guardián para los rivales y «Corona Usurpada». |
| **Puente de los Acertijos** | 30 | — | Acertijo del troll con 3 oportunidades, 4 de daño si falla y +10 de oro por Salida y territorio. |
| **Río** | 20 | — | El dueño pesca una vez por turno; los rivales pueden ser arrastrados y perder un turno. |
| **Ruinas** | 0 | — | Cartas adicionales; el dueño gana un objeto con D10 par y los rivales roban una trampa con impar. |
| **Montañas** | 20 | — | NPC hostil para adquirirla o cruzar sin pagar; «Mina de oro» con D10 para dueño y rivales. |
| **Bosques** | 15 | — | «Recolección silvestre»: hierbas medicinales, materiales valiosos o tesoro oculto; los rivales pueden obtener 10 de oro. |

> **Nota sobre la lista original:** en el mensaje se nombraron nueve títulos, pero se describieron diez propiedades. Se incluyó **Montañas** con su descripción y se usó el nombre **Bosques** para la propiedad de «Recolección silvestre» (impuesto 15).

## Capturas

| Inicio (1 · 1 · 1 · 1) | Contadores en uso |
| --- | --- |
| ![Inicio](capturas/01-inicio.png) | ![Contadores](capturas/02-contadores.png) |

| Menú desplegable de propiedades | Ficha de Cementerio |
| --- | --- |
| ![Menú de propiedades](capturas/03-menu-propiedades.png) | ![Ficha de Cementerio](capturas/04-ficha-cementerio.png) |

| Puente de los Acertijos | Montañas |
| --- | --- |
| ![Ficha de Puente de los Acertijos](capturas/05-ficha-puente-de-los-acertijos.png) | ![Ficha de Montañas](capturas/06-ficha-montanas.png) |

| Bosques | Confirmar reinicio |
| --- | --- |
| ![Ficha de Bosques](capturas/07-ficha-bosques.png) | ![Confirmar reinicio](capturas/08-confirmar-reinicio.png) |

| Título largo en la barra | Vista compacta (360 × 640) |
| --- | --- |
| ![Título largo](capturas/09-inicio-titulo-largo.png) | ![Vista compacta](capturas/10-compacto-360x640.png) |

| Menú en vista compacta | Ficha de Bosques en vista compacta |
| --- | --- |
| ![Menú compacto](capturas/11-menu-compacto-360x640.png) | ![Ficha de Bosques compacta](capturas/12-ficha-bosques-360x640.png) |

| Montañas en 360 × 640 | iPhone SE (375 × 667) |
| --- | --- |
| ![Ficha de Montañas compacta](capturas/13-ficha-montanas-360x640.png) | ![Vista 375 × 667](capturas/14-375x667.png) |

| Ficha de Granja en 390 × 780 |
| --- |
| ![Ficha de Granja en 390 × 780](capturas/15-ficha-granja-390x780.png) |

## Detalles técnicos

- **Expo SDK 58** (`~58.1.5`), React Native `0.88.2`, React `19.3.0`, TypeScript estricto.
- 100 % compatible con **Expo Go** (no requiere desarrollo nativo ni prebuild).
- Persistencia con `@react-native-async-storage/async-storage`:
  - `@dungeon-deals/counters/v1`: los cuatro contadores.
  - `@dungeon-deals/property/v1`: la propiedad seleccionada en la barra de Propiedades.
- Navegación entre contadores y ficha mediante estado de React (sin librerías de navegación). En Android, el botón físico «atrás» vuelve de la ficha a los contadores.
- Animaciones con la API `Animated` de React Native; háptica con `expo-haptics`; degradados con `expo-linear-gradient`; iconos, ornamentos y los 10 glifos de propiedades con `react-native-svg`.
- Tipografías incluidas en el bundle: **Grenze Gotisch** (título y nombres de propiedad), **Cinzel** (etiquetas y textos) y **Cinzel Decorative** (números).
- Icono, splash, icono adaptativo de Android, icono monocromo y favicon propios, generados en `assets/` con `sharp` y `opentype.js` a partir de un escudo con el número 20.
- Fondo de mazmorra dibujado con SVG (ladrillos, arco, luces y viñeta) para que se vea nítido en cualquier densidad de pantalla.

## Estructura

```text
.
├── App.tsx                         # Raíz: fuentes, estado, persistencia, inicio, ficha y menú
├── app.json                        # Configuración de Expo (nombre, iconos, splash, plugins)
├── index.ts                        # Registro del componente raíz
├── iniciar.bat                     # Arranque fácil con túnel para Expo Go
├── dungeon-deals-qr.png            # QR de la sesión actual
├── dungeon-deals-qr.html           # Página de escaneo con el QR en grande
├── capturas/                       # Capturas reales de la app en tamaño móvil
├── scripts/
│   └── generate-icons.mjs          # Generación de iconos de marca con sharp + opentype.js
├── src/
│   ├── components/
│   │   ├── CounterCard.tsx         # Barra-contador: placa, flechas, escudo, número y 20 marcas
│   │   ├── MedievalBackdrop.tsx    # Fondo SVG: muro de piedra, arco, luz y viñeta
│   │   ├── PropertyGlyph.tsx       # Glifos SVG de las 10 propiedades
│   │   ├── PropertyMenu.tsx        # Menú desplegable modal de propiedades
│   │   ├── PropertyScreen.tsx      # Ficha de reglas de una propiedad
│   │   ├── ResetDialog.tsx         # Modal de confirmación para reiniciar
│   │   └── Torch.tsx               # Antorcha SVG con resplandor animado
│   ├── accents.ts                  # Paletas de color (oro, ascua, violeta, musgo, marea, piedra)
│   ├── counters.ts                 # Configuración de las 4 barras y límites 1–20
│   ├── properties.ts               # Las 10 propiedades, su impuesto, copias, glifos y reglas
│   ├── storage.ts                  # Carga/guardado en AsyncStorage
│   ├── theme.ts                    # Colores y fuentes
│   └── types.ts                    # Tipos compartidos
├── assets/                         # Iconos, splash y favicon
└── package.json
```

## Comandos

| Comando | Qué hace |
| --- | --- |
| `iniciar.bat` | Arranca Expo con túnel ngrok y muestra el QR en la terminal. |
| `npm run start:tunnel` | Equivale a `expo start --tunnel ngrok`. |
| `npm run start:lan` | Arranca en la red local (misma Wi-Fi). |
| `npm start` | Arranca Expo en modo LAN por defecto. |
| `npm run android` | Abre en un emulador/dispositivo Android conectado. |
| `npm run ios` | Abre en el simulador de iOS (requiere macOS). |
| `npm run web` | Vista previa en navegador. |
| `npm run typecheck` | Comprueba tipos con TypeScript. |
| `npm run icons` | Regenera los iconos e imágenes de marca. |

## Verificación realizada

- `npx tsc --noEmit`: sin errores.
- `npx expo-doctor`: 19/20 comprobaciones superadas. El único aviso indica que no puede confirmar con Git que `.expo/` esté ignorado porque Git no está instalado en este entorno; `.expo/` sí figura en `.gitignore`.
- `npx expo export --platform android` y `--platform ios`: bundles de producción generados correctamente.
- Prueba funcional automatizada con Chrome móvil (Playwright), **164 comprobaciones superadas**, en 390 × 844, 360 × 640, 375 × 667 y 390 × 780:
  - Las cuatro barras y sus títulos visibles, sin desbordamiento horizontal.
  - Flechas desactivadas en 1 y en 20; los clics forzados no alteran el valor.
  - Sumas y restas de 1 en 1; paso por 3, 6, 19 y 20; Simpatía llega a 20 y baja a 19.
  - Apertura del menú desplegable con las 10 propiedades en orden; selección con marca de propiedad activa; cierre con la X y tocando fuera.
  - Recorrido por las 10 fichas: título, impuesto, copias y textos de cada descripción; la ficha siempre se abre desde arriba (incluida Montañas, que necesita desplazamiento) y sin desbordamiento horizontal.
  - La barra de Propiedades muestra el nombre elegido, incluido el título más largo (`PUENTE DE LOS ACERTIJOS`), sin recortes.
  - Persistencia de los cuatro contadores y de la propiedad elegida tras recargar.
  - Diálogo de reinicio: cancelar conserva los valores; confirmar devuelve los cuatro contadores a 1, conserva la propiedad elegida y el reinicio persiste.
  - Vistas compactas 360 × 640, 375 × 667 y 390 × 780 con el pie visible, el menú dentro de la pantalla y las fichas sin desbordamiento.
  - Cero errores y cero advertencias de consola.
- QR generado con corrección de errores alta y verificado con decodificador: coincide exactamente con el enlace del túnel activo.
- Manifiesto y bundle de Android e iOS descargados a través del túnel: respuesta 200 con la app **Dungeon Deals** y runtime `exposdk:58.0.0`.

## Notas

- Los valores siempre se mantienen entre 1 y 20, incluso si se manipula el almacenamiento local.
- El botón «Reiniciar» solo actúa tras confirmar en el diálogo y no borra la propiedad seleccionada.
- Para borrar todos los datos locales basta con eliminar los datos de Expo Go o desinstalarla.
- La prueba funcional se hizo en la vista web móvil y mediante exportación de los bundles nativos; no había un dispositivo físico conectado a este entorno.
