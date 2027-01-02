# Dungeon Deals · Contadores de la mazmorra

Aplicación móvil hecha con **Expo SDK 58** y **React Native**, compatible con **Android**, **iPhone** y **Expo Go**. El recorrido empieza eligiendo **jugador (1–5)**, sigue en una **sala principal** con cuatro botones —**Contadores**, **DLC taroc**, **Jugabilidad** y **Dados**— y reúne en un solo lugar los contadores de la partida, los cuadros de misión, los títulos que dan puntos de victoria, las reglas de las ciudades, las 78 cartas del tarot, la explicación completa del combate, la guía de cartas principales y secundarias y los dados de **D4, D6, D10, D12 y D20**.

![Dungeon Deals · sala principal](capturas/02-sala-principal.png)

## Probar ahora en tu teléfono

El servidor está levantado con un túnel público de Expo. El código QR está en la raíz del proyecto:

- **Imagen del QR:** [`dungeon-deals-qr.png`](dungeon-deals-qr.png)
- **Página para escanear más cómodamente:** [`dungeon-deals-qr.html`](dungeon-deals-qr.html)

> **Nota:** el enlace del túnel (`exp://…exp.direct`) cambia en cada reinicio del servidor. El QR de arriba muestra el último túnel usado; si ya no funciona, ejecuta `iniciar.bat` y escanea el nuevo QR que aparece en la terminal.

Pasos:

1. Instala **Expo Go** actualizado desde Google Play (Android) o la App Store (iPhone).
2. Escanea el QR:
   - **Android:** abre Expo Go → *Scan QR code*.
   - **iPhone:** abre la app Cámara o el escáner de Expo Go.
3. La app **Dungeon Deals** se cargará dentro de Expo Go. La primera vez verás la pantalla para elegir jugador.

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

### 1 · Elegir jugador

- Pantalla inicial con **5 jugadores** (`JUGADOR 1` a `JUGADOR 5`) y su color: **ORO**, **ASCUA**, **VIOLETA**, **MUSGO** y **MAREA**.
- Se cambia con las flechas laterales, tocando los discos numerados o deslizando sobre la tarjeta; **ENTRAR A LA MAZMORRA** confirma y abre la sala principal.
- El jugador elegido se recuerda entre sesiones y tiñe toda la app con su color (placas, bordes, escudos y botones).

### 2 · Sala principal

Cuatro botones, en este orden:

1. **Contadores** — abre la pantalla de contadores de la partida.
2. **DLC taroc** — abre las 5 categorías y las 78 cartas del tarot.
3. **Jugabilidad** — abre las reglas; dentro están **Combate** (`1*`) y **Cartas** (`2*`).
4. **Dados** — abre la pantalla de dados con **D4, D6, D10, D12 y D20**.

La barra superior muestra el jugador activo y el botón **CAMBIAR**, que vuelve a la selección de jugador. En Android, el botón físico «atrás» recorre el mismo camino: Contadores → Sala, DLC taroc → Sala, Jugabilidad → Sala (y dentro de Jugabilidad, Cartas o Combate → lista de temas), Dados → Sala o Contadores (según desde dónde se abriera) y Sala → Selección de jugador.

### 3 · Contadores

Seis barras principales, cada una con su placa, su color, su escudo y sus marcas de rango:

| Barra | Rango | Notas |
| --- | --- | --- |
| **Vueltas** | 0–15 | Flechas − / +. |
| **Stops** | 0–5 | Flechas − / +. |
| **Misiones exitosas** | 0–10 | Tarjeta dividida en dos mitades: a la izquierda el contador 0–10; a la derecha los **4 cuadros de misión** (Two crowns, Dark night, New lands, Tortuga), sin título encima. Debajo, **Simpatía** y el desplegable **Ciudades**. |
| **Propiedades** | 0–15 | El título de la barra siempre dice `PROPIEDADES`; al tocarlo se abre la lista de las 10 propiedades. |
| **Esbirros derrotados** | 0–10 | Flechas − / +. |
| **Puntos de victoria** | 0–5 | **Automático**: no tiene flechas; muestra `AUTO` y la fracción `PV / 5`. Sale de los títulos iluminados. |

- Las flechas se desactivan al llegar al mínimo o al máximo y los clics forzados no alteran el valor.
- Debajo de cada barra hay marcas que se encienden según el valor (las de Puntos de victoria son 5, una por punto).
- Debajo del título de la pantalla hay un botón **DADOS** (`D4 · D6 · D10 · D12 · D20`) que abre la misma pantalla de dados que el botón **Dados** de la sala principal; al volver desde ahí, la flecha superior dice **VOLVER** y regresa a Contadores.

#### Cuadros de misión (mitad derecha de Misiones exitosas)

La tarjeta morada de **Misiones exitosas** está dividida en dos mitades por una línea vertical: la izquierda conserva el contador 0–10 con sus flechas, su escudo y sus marcas; la derecha contiene una rejilla de **4 cuadros seleccionables**, centrada verticalmente y **sin título**: ya no muestra el encabezado «CUADROS» ni sus líneas decorativas, solo los cuatro cuadros:

| Cuadro | Nombre visible | Estado |
| --- | --- | --- |
| `two-crowns` | **TWO CROWNS** | Se enciende o se apaga al tocarlo. |
| `dark-night` | **DARK NIGHT** | Se enciende o se apaga al tocarlo. |
| `new-lands` | **NEW LANDS** | Se enciende o se apaga al tocarlo. |
| `tortuga` | **TORTUGA** | Se enciende o se apaga al tocarlo. |

- Tocar un cuadro lo **ilumina** (fondo violeta claro y texto oscuro) y tocarlo de nuevo lo **apaga**; cada uno es independiente de los demás.
- Los cuadros **no modifican** el contador numérico de Misiones exitosas ni la Simpatía.
- Se guardan en `@dungeon-deals/missions/v1`, se conservan al recargar y **se apagan todos al reiniciar**.

#### Simpatía y Ciudades (dentro de Misiones exitosas)

- **Simpatía** es un contador interior, con flechas propias, que va de **−5 a 5**; no es una barra principal.
- **Ciudades** abre un desplegable con las reglas de las propiedades especiales y un resumen de lo que permite la Simpatía actual:
  1. Son propiedades especiales, que inicialmente no puedes adquirir: primero debes ganar simpatía en la ciudad.
  2. Dependiendo de la dificultad de la misión, ganarás más o menos simpatía.
  3. **2 de simpatía:** puedes comprar la ciudad.
  4. **4 o más de simpatía:** la ciudad es otorgada sin pago.
- El resumen inferior cambia con el valor: con menos de 2, «Todavía no puedes adquirir la ciudad»; con 2 o 3, «Puedes comprar la ciudad»; con 4 o más, «La ciudad es otorgada sin pago».

#### Propiedades y fichas

- El título de la barra **Propiedades** es un desplegable con las **10 propiedades**, su icono, su impuesto y el número de copias cuando corresponde.
- Al elegir una se abre su **ficha** con la descripción completa: impuesto, copias, explicación y efectos por tirada o por rol (dueño/rivales). Desde la ficha se puede **CAMBIAR** de propiedad o **VOLVER** a los contadores.
- El título de la barra nunca cambia: sigue diciendo `PROPIEDADES` aunque haya una propiedad elegida (el menú marca la activa y el texto accesible la nombra).
- La propiedad elegida se conserva al recargar y también al pulsar «Reiniciar».

#### Puntos de victoria y títulos

El contador de Puntos de victoria (0–5) se abre tocando su título y muestra la **sumatoria de títulos iluminados**: «El juego gana sumando 5 puntos de victoria». Cada jugador puede obtener cada título **1 vez por partida** (no se pueden repetir los títulos). Tocar un título lo ilumina o lo apaga; los iluminados suman sus PV en la barra principal.

**El exceso no bloquea títulos:** ningún título se desactiva aunque la suma supere 5 PV; todos se pueden iluminar. La barra y el contador siempre marcan como máximo **5** (si la suma real es 6, 7, 9…, marcan 5). Cuando hay exceso, el resumen del desplegable añade una línea dorada que lo aclara, por ejemplo «Títulos iluminados: 6 PV · el contador marca 5». Al apagar títulos, el contador baja según la suma real que quede.

| Título | Cómo se consigue | PV |
| --- | --- | --- |
| **Magnate** | Adquiere 8 propiedades. | +3 |
| **100 acres** | Adquiere todos los bosques. | +2 |
| **Sobreviviente** | Sé el último jugador con vida. | +4 |
| **Héroe Legendario** | Derrota a un jefe: **+3** en solitario o **+2** en conjunto (2 PV c/u). Las dos opciones son excluyentes. | +3 / +2 |
| **Conquistador** | Elimina a otro jugador. | +2 |
| **Aventurero** | Termina con éxito 3 misiones cualesquiera. | +2 |
| **Cazador de bestias** | Elimina 4 esbirros. | +1 |
| **Viajero** | Visita cada ciudad del tablero. | +1 |
| **Explorador** | Pasa por la casilla de salida 4 veces. | +1 |
| **Contrabandista** | Vende 3 objetos en el mercado negro. | +1 |

Al llegar a 5 PV (suma exacta o con exceso) el desplegable anuncia **¡VICTORIA!**. Los títulos iluminados se guardan y se vuelven a cargar al abrir la app; la barra principal siempre refleja su suma con tope en 5.

#### Modificadores

El botón **Modificadores** (al final de la pantalla de contadores) despliega un panel con **Ataque**, **Defensa** y **Movimiento**, y se vuelve a plegar al tocarlo otra vez. Al abrirse, la pantalla baja sola hasta el panel para dejar los tres contadores a la vista.

- **Ataque** lleva el icono de la **espada**, **Defensa** el del **escudo** y **Movimiento** una **silueta corriendo**.
- Los tres van de **−8 a 8**, con flechas − / +, su propio color y marcas de rango; se conservan al plegar el panel, al recargar y al cambiar de pantalla.

#### Reiniciar

El botón **Reiniciar** pide confirmación antes de actuar. El diálogo avisa de que **Vueltas, Stops, Misiones exitosas, Simpatía, Propiedades, Esbirros derrotados, Puntos de victoria, Ataque, Defensa y Movimiento** vuelven a 0 y de que se **apagan los títulos de victoria y los cuadros de misión Two crowns, Dark night, New lands y Tortuga**; el jugador y la propiedad elegida se conservan. Cancelar no cambia nada (ni los cuadros encendidos).

### 4 · Dados

Pantalla accesible desde el cuarto botón de la sala principal (**Dados**) o desde el botón **DADOS** de Contadores. Tiene un panel de resultado y cinco botones, en este orden:

| Botón | Caras | Resultado |
| --- | --- | --- |
| **D4** | 4 | Entero del **1 al 4**. |
| **D6** | 6 | Entero del **1 al 6**. |
| **D10** | 10 | Entero del **1 al 10**. |
| **D12** | 12 | Entero del **1 al 12**. |
| **D20** | 20 | Entero del **1 al 20**. |

- Al tocar un dado se lanza al instante: el panel superior muestra **RESULTADO · Dx** con el número obtenido y la frase «Salió un N en el Dx.»; antes de la primera tirada muestra `?` y «Toca un dado para lanzarlo.».
- El dado lanzado queda resaltado en azul marea y cada botón guarda en una pequeña placa su última tirada.
- Cada lanzamiento es independiente y aleatorio (un entero uniforme entre 1 y el número de caras); los resultados **no se guardan** al cerrar la app ni afectan a los contadores de la partida.
- La flecha superior vuelve a la pantalla desde la que se entró: **SALA** si se abrió desde la sala principal o **VOLVER** si se abrió desde Contadores (en Android, el botón físico «atrás» hace lo mismo).

### 5 · DLC taroc

Cinco cuadros seleccionables; cada uno abre su lista de cartas con marca, nombre y efecto:

| Cuadro | Palos | Cartas |
| --- | --- | --- |
| **1\* Arcanos Mayores** | 0 a XXI | 22 |
| **2\* Copas** | As–10, Rey, Caballero, Sota y Reina | 14 |
| **3\* Bastos** | As–10, Rey, Caballero, Sota y Reina | 14 |
| **4\* Oros** | As–10, Rey, Caballero, Sota y Reina | 14 |
| **5\* Espadas** | As–10, Rey, Caballero, Sota y Reina | 14 |

En total **5 palos · 78 cartas**. Los textos de efectos se tomaron tal cual del documento original, con corrección ligera de tildes, mayúsculas y espaciado. La pantalla es de consulta: no modifica contadores. Desde la lista de cartas se vuelve a los cinco cuadros y desde ahí a la sala principal.

**Iconos de las figuras:** en los cuatro palos menores (Copas, Bastos, Oros y Espadas), las 4 figuras de cada palo llevan un icono propio dentro de la placa de la marca, encima del texto:

| Figura | Icono | Etiqueta accesible |
| --- | --- | --- |
| **Rey** | Corona de rey (con cruz y tres joyas) | Corona de rey |
| **Caballero** | Armadura con hombreras y yelmo | Armadura de caballero |
| **Sota** | Mensaje (sobre cerrado) | Mensaje de sota |
| **Reina** | Corona de reina (distinta de la del rey: tres puntas con perlas, sin cruz) | Corona de reina |

Las cartas del As al 10 y los Arcanos Mayores no llevan icono de rango; la placa con el icono es un poco más alta para que el nombre quepa completo (incluido «Caballero»).

### 6 · Jugabilidad → Combate

**Jugabilidad** muestra dos temas: **1\* Combate** y **2\* Cartas**. Al tocar **Combate** se abre su descripción completa:

- **Al desarrollar un combate:**
  1. El jugador que tenga el turno tendrá la ventaja y atacará de primero.
  2. Si es contra un NPC, un esbirro u otro jugador, el jugador lanza el dado de **PRESICIÓN**: **D12**. Si supera los puntos de defensa del contrincante, lanza daño (de cada personaje). Los hechizos deben superar la defensa mágica del objetivo.
  3. Si el dado de PRESICIÓN no supera los puntos de defensa, el contrincante accionará su daño directamente.
  4. Los jugadores tienen en su haber objetos, armas adicionales y hechizos.
  5. En combate contra jugadores, los objetos, armas y hechizos se pueden usar reemplazando el «ataque». Contra NPC y esbirros, se pueden usar ambos al pasar el dado de PRESICIÓN: **ataque + otro**.
- **Contra jefes:**
  - El dado de PRESICIÓN pasa a ser un **D20**. En caso de que entren varios jugadores a la batalla, tomarán turnos según su dado de PRESICIÓN; el jefe también lanzará su dado de PRESICIÓN y se ordenarán por ataques.
- **Ejemplos:**
  - **Batalla vs un esbirro (esqueleto):** el caballero lanza el dado de PRESICIÓN → **D12 = 8** frente a una **defensa del esqueleto de 5** → pasa, ataque efectivo. Daño fijo + modificador por esbirro: **3 de daño fijo + D4 = 4 → 7 de daño total**. Vida del esqueleto: 5 → **muere**.
  - **Batalla vs otro jugador (marqués oscuro):** el caballero lanza el dado de PRESICIÓN → **D12 = 4** frente a una **defensa del marqués oscuro de 6** → no pasa, ataque inefectivo. El marqués contraataca con **4 de daño fijo**; vida del caballero: 15, decide utilizar 1 PArm. **Termina la batalla.**

### 7 · Jugabilidad → Cartas

El tema **2\* Cartas** (debajo de Combate) abre la guía «Cartas · principales y secundarias». Tiene tres bloques:

#### Principales

«Las cartas principales son:» **Hechizos, Objetos, Tesoros, Trampas, Fogata, Misiones y Territorios**, cada uno con su icono.

#### Elementos de las cartas principales

«Dentro de las cartas principales podemos ver ciertos elementos que describen sus funciones.» Cada elemento se explica con su dibujo real:

- **Puntos de conjuro (Hechizos):** icono **azul redondeado** con un número dentro que indica cuántos puntos de conjuro se necesitan (el ejemplo muestra `3`).
- **Espacios libres (Objetos y ciertas cartas):** cada jugador cuenta con **5 espacios de carta**. El icono son **3 mini cartas en blanco** una al lado de la otra; las blancas son espacios libres y las grises los espacios que ocupa la carta:

  | Espacios | Mini cartas |
  | --- | --- |
  | **0 espacios** | 3 blancas |
  | **1 espacio** | 2 blancas + 1 gris |
  | **2 espacios** | 1 blanca + 2 grises |
  | **3 espacios** | 3 grises |

- **Trampas:** icono de una **trampa de oso** con un número dentro (el ejemplo muestra `3`); ese número indica las **chances** que tiene un jugador para tratar de evitar la trampa.
- **Dirección y rango (todas las cartas principales):** un **rombo** con un número dentro indica la cantidad de casillas que tiene efecto la carta; un **círculo** indica que **no tiene límite**. Las **flechas** a izquierda y derecha indican si se puede dirigir en una dirección o en **ambas a la vez**. La guía muestra dos ejemplos dibujados: «Rango 3 · Ambas direcciones» (rombo entre dos flechas) y «Sin límite · Una dirección» (círculo con una flecha).
- **Fogata:** se lanza una moneda; dependiendo del lanzamiento sale una carta **buena** o una carta **mala**.
- **Misiones:** se adquieren en las **ciudades** y hay que pasar sus condiciones para ganar **simpatía**.
- **Territorios:** las cartas indican sus **precios**.

#### Secundarias

**Personajes, Jefes y Esbirros**: «Son las cartas que indican **estadísticas y habilidades**». Cada clase tiene su icono (caballero, corona de jefe y calavera con cuernos) y se resumen las dos etiquetas: **ESTADÍSTICAS** y **HABILIDADES**.

### Estilo y diseño

- **Estilo medieval:** muro de piedra, arco gótico, antorchas con resplandor animado, escudos con remaches, tipografía gótica y paleta de oro viejo, bronce, piedra, musgo, ascuas, violeta y marea.
- **Animaciones y respuesta táctil:** el escudo hace un pequeño salto al cambiar el número, las fichas y los desplegables entran con un fundido suave y las pulsaciones tienen vibración háptica en Android e iOS.
- **Diseño adaptable:** las barras usan tres tamaños (`regular`, `compact` y `tiny`) según el alto y ancho disponibles; probado desde 360 × 640 sin desbordamiento horizontal, con desplazamiento vertical cuando hace falta.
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

| Selección de jugador | Sala principal |
| --- | --- |
| ![Selección de jugador](capturas/01-seleccion-jugador.png) | ![Sala principal](capturas/02-sala-principal.png) |

| Contadores en partida (cuadros de misión encendidos) | Títulos de victoria con exceso (6 PV reales, contador 5) |
| --- | --- |
| ![Contadores](capturas/03-contadores.png) | ![Títulos de victoria](capturas/04-titulos-victoria.png) |

| Modificadores desplegados | Ciudades y Simpatía |
| --- | --- |
| ![Modificadores](capturas/05-modificadores.png) | ![Ciudades](capturas/06-ciudades.png) |

| Menú de propiedades | Ficha de Cementerio |
| --- | --- |
| ![Menú de propiedades](capturas/07-menu-propiedades.png) | ![Ficha de Cementerio](capturas/08-ficha-cementerio.png) |

| DLC taroc | Arcanos Mayores |
| --- | --- |
| ![DLC taroc](capturas/09-dlc-taroc.png) | ![Arcanos Mayores](capturas/10-tarot-arcanos.png) |

| Copas: Rey, Caballero, Sota y Reina con su icono | Jugabilidad: Combate y Cartas |
| --- | --- |
| ![Copas con iconos de rango](capturas/11-tarot-copas.png) | ![Jugabilidad](capturas/12-jugabilidad.png) |

| Combate | Ejemplos de combate |
| --- | --- |
| ![Combate](capturas/13-combate.png) | ![Ejemplos de combate](capturas/14-combate-ejemplos.png) |

| Cartas · portada y principales | Cartas · puntos de conjuro, espacios libres y trampas |
| --- | --- |
| ![Cartas](capturas/15-cartas.png) | ![Cartas: elementos](capturas/16-cartas-elementos.png) |

| Cartas · dirección y rango | Cartas · secundarias |
| --- | --- |
| ![Cartas: dirección y rango](capturas/17-cartas-rango.png) | ![Cartas: secundarias](capturas/18-cartas-secundarias.png) |

| Dados: D4, D6, D10, D12 y D20 | Dados en 360 × 640 |
| --- | --- |
| ![Dados](capturas/19-dados.png) | ![Dados compactos](capturas/20-dados-360x640.png) |

| Confirmar reinicio | Vista compacta 360 × 640 |
| --- | --- |
| ![Confirmar reinicio](capturas/21-confirmar-reinicio.png) | ![Vista compacta](capturas/22-compacto-360x640.png) |

| Modificadores en 360 × 640 | Tarot con iconos de rango en 360 × 640 |
| --- | --- |
| ![Modificadores compactos](capturas/23-modificadores-360x640.png) | ![Tarot compacto](capturas/24-tarot-copas-360x640.png) |

| Cartas en 360 × 640 |
| --- |
| ![Cartas compactas](capturas/25-cartas-360x640.png) |

## Detalles técnicos

- **Expo SDK 58** (`~58.1.5`), React Native `0.88.2`, React `19.3.0`, TypeScript estricto.
- 100 % compatible con **Expo Go** (no requiere desarrollo nativo ni prebuild).
- Persistencia con `@react-native-async-storage/async-storage`:
  - `@dungeon-deals/counters/v3`: `vueltas`, `stops`, `misiones`, `simpatia`, `propiedades`, `esbirros`, `puntos_victoria`, `ataque`, `defensa` y `movimiento`.
  - `@dungeon-deals/victory/v1`: los títulos iluminados y la variante elegida de Héroe Legendario (pueden sumar más de 5 PV).
  - `@dungeon-deals/missions/v1`: los 4 cuadros de misión encendidos (`two-crowns`, `dark-night`, `new-lands`, `tortuga`); si ninguno está encendido se borra la clave.
  - `@dungeon-deals/property/v1`: la propiedad seleccionada.
  - `@dungeon-deals/player/v1`: el jugador activo.
  - **Migración desde v2:** si solo existen datos de `@dungeon-deals/counters/v2`, se cargan `simpatia` como Simpatía interior, `espada` → `ataque`, `escudo` → `defensa` y `flecha` → `movimiento`; el resto de contadores nuevos empieza en 0.
- Navegación con estado de React (sin librerías de navegación): `player | hub | counters | property | tarot | gameplay | dice`, con `tarotCategory`, `combatOpen`, `cardsOpen`, `diceOrigin`, `modifiersOpen`, `menuVisible` y `resetVisible`. En Android, el botón físico «atrás» sigue la jerarquía de pantallas y cierra los modales abiertos (dentro de Jugabilidad, primero Cartas/Combate → lista de temas → Sala; Dados vuelve a Contadores o a la Sala según su origen).
- Los dados viven en `src/dice.ts`: `DICE` define D4, D6, D10, D12 y D20 con sus caras y `rollDie(sides, rng?)` devuelve `Math.floor(rng() * caras) + 1` (entero uniforme de 1 a caras, con `Math.random` por defecto y un generador opcional para pruebas). `DiceScreen` no guarda estado en AsyncStorage: cada lanzamiento es independiente.
- Los puntos de victoria nunca se editan a mano: se calculan como la suma de los títulos iluminados con tope en 5 PV (`getVictoryRawPoints` da la suma real y `getVictoryPoints` aplica `min(5, real)`). Ningún título se bloquea por exceso y los datos guardados conservan todos los títulos iluminados. Al cargar datos guardados se sanean títulos y variantes, se resincroniza el contador y se sanean los cuadros de misión.
- Animaciones con la API `Animated` de React Native; háptica con `expo-haptics`; degradados con `expo-linear-gradient`; iconos, ornamentos, glifos de propiedades y los modificadores con `react-native-svg`.
- Tipografías incluidas en el bundle: **Grenze Gotisch** (título y nombres de propiedad), **Cinzel** (etiquetas y textos) y **Cinzel Decorative** (números).
- Icono, splash, icono adaptativo de Android, icono monocromo y favicon propios, generados en `assets/` con `sharp` y `opentype.js` a partir de un escudo con el número 20.
- Fondo de mazmorra dibujado con SVG (ladrillos, arco, luces y viñeta) para que se vea nítido en cualquier densidad de pantalla.

## Estructura

```text
.
├── App.tsx                         # Raíz: fuentes, estado, hidratación, autoguardado, rutas y «atrás» de Android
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
│   │   ├── CardsGuide.tsx          # Detalle «Jugabilidad → Cartas»: principales, elementos y secundarias
│   │   ├── CitiesDialog.tsx        # Desplegable «Ciudades» con reglas y Simpatía actual
│   │   ├── CounterCard.tsx         # Barra-contador (manual o automática) con escudo, número, marcas y mitad derecha opcional
│   │   ├── CountersScreen.tsx      # Pantalla de contadores, botón Dados, cuadros de misión, Simpatía, PV y Modificadores
│   │   ├── Diamond.tsx             # Rombo decorado compartido por todas las pantallas
│   │   ├── DiceScreen.tsx          # «Dados»: resultado y botones D4, D6, D10, D12 y D20
│   │   ├── GameplayScreen.tsx      # «Jugabilidad»: lista de temas, «Combate» y «Cartas»
│   │   ├── HubScreen.tsx           # Sala principal con los cuatro botones
│   │   ├── MedievalBackdrop.tsx    # Fondo SVG: muro de piedra, arco, luz y viñeta
│   │   ├── PlayerBar.tsx           # Barra del jugador activo con «CAMBIAR»
│   │   ├── PlayerCrest.tsx         # Escudo del jugador
│   │   ├── PlayerSelectScreen.tsx  # Selección de jugador 1–5
│   │   ├── PropertyGlyph.tsx       # Glifos SVG de las 10 propiedades
│   │   ├── PropertyMenu.tsx        # Menú desplegable modal de propiedades
│   │   ├── PropertyScreen.tsx      # Ficha de reglas de una propiedad
│   │   ├── ResetDialog.tsx         # Modal de confirmación para reiniciar
│   │   ├── ScreenTopBar.tsx        # Barra superior de las pantallas interiores
│   │   ├── StatCounterCard.tsx     # Tarjeta de Ataque, Defensa o Movimiento (−8 a 8)
│   │   ├── TarotScreen.tsx         # «DLC taroc»: categorías, listas de cartas e iconos de Rey/Caballero/Sota/Reina
│   │   ├── Torch.tsx               # Antorcha SVG con resplandor animado
│   │   └── VictoryMenu.tsx         # «Puntos de victoria»: títulos iluminables sin bloqueos y aviso de exceso
│   ├── accents.ts                  # Paletas de color (oro, ascua, violeta, musgo, marea, piedra)
│   ├── counters.ts                 # Barras, Simpatía, Modificadores y límites
│   ├── dice.ts                     # Dados D4, D6, D10, D12 y D20 y lanzamiento aleatorio
│   ├── missions.ts                 # Cuadros de misión: Two crowns, Dark night, New lands y Tortuga
│   ├── players.ts                  # Jugadores 1–5 y sus colores
│   ├── properties.ts               # Las 10 propiedades, su impuesto, copias, glifos y reglas
│   ├── storage.ts                  # Carga/guardado en AsyncStorage (incluidos los cuadros de misión) y migración v2 → v3
│   ├── tarot.ts                    # 5 palos, las 78 cartas del tarot y los rangos Rey/Caballero/Sota/Reina
│   ├── theme.ts                    # Colores y fuentes
│   ├── types.ts                    # Tipos compartidos
│   └── victory.ts                  # Títulos de victoria, suma real, tope de 5 y saneado sin bloqueos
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
- `npx expo-doctor`: 20/20 comprobaciones superadas.
- `npx expo export --platform android`, `--platform ios` y `--platform web`: bundles de producción generados correctamente.
- Prueba funcional automatizada con Chrome móvil (Playwright), **729 comprobaciones superadas y 0 fallos**, en 390 × 844, 360 × 640, 375 × 667, 390 × 780 y 1280 × 800:
  - **Flujo:** selección → sala principal (cuatro accesos: Contadores, DLC taroc, Jugabilidad y Dados) → cada pantalla; «CAMBIAR» vuelve a la selección; cada pantalla regresa a su padre y el jugador y su color se mantienen.
  - **Contadores:** las 6 barras con títulos correctos; rangos Vueltas 0–15, Stops 0–5, Misiones exitosas 0–10, Propiedades 0–15, Esbirros derrotados 0–10, con flechas bloqueadas en mínimo y máximo y clics forzados sin efecto.
  - **Misiones exitosas (cuadros):** la tarjeta está dividida en dos mitades (contador a la izquierda; rejilla 2×2 de cuadros a la derecha) **sin el título «CUADROS»** ni líneas decorativas, con los cuatro cuadros centrados verticalmente; los 4 cuadros Two crowns, Dark night, New lands y Tortuga se encienden y se apagan de forma independiente sin alterar el contador ni la Simpatía; se comprueba su ajuste en 360 × 640 y que se conservan al recargar y se apagan al reiniciar.
  - **Dados:** el cuarto botón de la sala principal (tarjeta azul marea con rango `D4 · D6 · D10 · D12 · D20`) abre la pantalla Dados; los cinco botones aparecen en orden D4, D6, D10, D12 y D20 con su rango visible y etiqueta accesible; el panel muestra `?` al entrar y luego **RESULTADO · Dx** con la frase «Salió un N en el Dx.»; con decenas de tiradas por dado todos los valores son enteros dentro de 1–caras (D4 → 1–4, D6 → 1–6, D10 → 1–10, D12 → 1–12, D20 → 1–20), los resultados varían, el dado lanzado queda resaltado con su última tirada y solo uno seleccionado; Dados se abre también desde el botón **DADOS** de Contadores, cuya flecha vuelve a Contadores (no a la sala), mientras que desde la sala la flecha dice **SALA** y vuelve a la sala; en los 5 tamaños no hay desbordamientos y el panel de resultado cabe en pantalla.
  - **Simpatía:** rango −5 a 5 con bloqueo en ambos extremos, sin alterar Misiones exitosas; el desplegable Ciudades muestra las 4 reglas y el estado correcto para cada valor (menos de 2, 2–3 y 4 o más).
  - **Puntos de victoria:** introducción, regla de una vez por partida, los 10 títulos con su descripción y PV, 10 tarjetas + 2 variantes de Héroe Legendario; iluminar, apagar, cambiar de variante sin acumular; **sin ningún título deshabilitado**; con 3 + 4 = 7 PV reales, 5 + 2 = 9, etc. el contador marca 5, se muestra el aviso «Títulos iluminados: N PV · el contador marca 5», se anuncia ¡VICTORIA! y al apagar títulos el contador baja según la suma real; el aviso de exceso cabe también en 360 × 640.
  - **Propiedades:** el título de la barra permanece fijo en `PROPIEDADES`; el menú lista las 10 propiedades, la selección abre su ficha, «CAMBIAR» recuerda la activa y «VOLVER» regresa a Contadores.
  - **Modificadores:** ocultos al inicio; el botón despliega Ataque (espada), Defensa (escudo) y Movimiento (silueta corriendo), con rangos −8 a 8, bloqueo en los extremos, plegado/desplegado con conservación de valores y auto-desplazamiento hasta el panel.
  - **DLC taroc:** los 5 cuadros en orden (1\* a 5\*), 22 + 14 + 14 + 14 + 14 = 78 cartas, texto exacto de marca, nombre y efecto de cada carta, y navegación de vuelta. En los 4 palos menores, cada fila de Rey, Caballero, Sota y Reina lleva su icono con la etiqueta accesible correcta (corona de rey, armadura de caballero, mensaje de sota, corona de reina), dentro de su fila, sin que el texto se corte (incluido «Caballero»); As–10 y Arcanos no llevan icono de rango.
  - **Jugabilidad → Combate:** reglas de combate, bloque contra jefes, ejemplos del esqueleto y del marqués oscuro, y vuelta a Jugabilidad y a la sala.
  - **Jugabilidad → Cartas:** el ítem 2\* Cartas abre su detalle con Principales (Hechizos, Objetos, Tesoros, Trampas, Fogata, Misiones y Territorios), Elementos y Secundarias; se comprueba el icono azul redondeado de puntos de conjuro con su número, las 4 filas de espacios libres con los colores reales de las 3 mini cartas (3/0, 2/1, 1/2, 0/3 blancas/grises), la trampa de oso con número, el rombo con número y el círculo sin límite, las flechas de una y ambas direcciones, la moneda de la fogata, las misiones en ciudades, los precios de territorios y las fichas de Personajes, Jefes y Esbirros; vuelta con el botón inferior y con la flecha, y sin desbordamientos en los 5 tamaños.
  - **Persistencia, migración y reinicio:** recarga con todos los contadores, Simpatía, modificadores, títulos, cuadros de misión y propiedad; migración desde `counters/v2` (incluida `flecha` → `movimiento`); saneado de `missions/v1` con datos corruptos; cancelar reinicio no cambia nada (conserva cuadros encendidos); confirmar deja todo en 0, apaga los títulos y los 4 cuadros, conserva jugador y propiedad, y persiste (se borran `victory/v1` y `missions/v1`).
  - **Vistas:** sin desbordamiento horizontal en todas las pantallas y en todos los tamaños; los cuatro accesos de la sala principal son alcanzables y caben en 390 × 844 y 360 × 640; la pantalla Dados cabe completa en 360 × 640 y 1280 × 800; diálogos de Ciudades y Títulos dentro de la pantalla; panel de Modificadores visible tras desplegarse incluso en 360 × 640.
  - **Cero errores de consola** en todo el recorrido.
- QR regenerado con corrección de errores alta y verificado con decodificador: coincide exactamente con el enlace del túnel activo.
- Manifiestos y bundles de Android e iOS descargados a través del túnel: respuesta 200 con la app **Dungeon Deals**, runtime `exposdk:58.0.0` y los identificadores de las pantallas y funciones nuevas (`hub-screen`, `hub-dice`, `counters-screen`, `counters-dice-button`, `dice-screen`, `dice-button-`, `dice-result-value`, `dice-back`, `tarot-screen`, `gameplay-screen`, `combat-detail`, `cards-detail`, `mission-boxes`, `tarot-rank-caballero`, `cards-slots-icon-2`, `victory-menu-excess`…); se comprueba además que el antiguo rótulo `CUADROS` ya no viaja en el bundle.

## Notas

- Los valores siempre se mantienen dentro de su rango (0–15, 0–5, 0–10, −5–5, −8–8) incluso si se manipula el almacenamiento local. Los títulos de victoria pueden sumar más de 5 PV reales, pero el contador de Puntos de victoria se recalcula desde los títulos y **nunca muestra más de 5**.
- El botón «Reiniciar» solo actúa tras confirmar en el diálogo y no borra al jugador ni la propiedad seleccionada; sí apaga los 4 cuadros de misión.
- Los títulos de victoria y los cuadros de misión se pueden marcar y desmarcar en cualquier momento; al reiniciar se apagan todos.
- Los dados no se guardan: cada lanzamiento es independiente y volver a abrir Dados empieza sin resultado (`?`) y sin placas de última tirada.
- Para borrar todos los datos locales basta con eliminar los datos de Expo Go o desinstalarla.
- La prueba funcional se hizo en la vista web móvil y mediante exportación de los bundles nativos; no había un dispositivo físico conectado a este entorno.
