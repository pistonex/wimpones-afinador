# Wimpones Afinador

Afinador cromático para guitarra y bajo construido con React Native (Expo).

<p align="center">
  <img src="assets/screen.jpg" width="280" alt="Pantalla principal del afinador" />
  <img src="assets/screen1.jpg" width="280" alt="Afinador detectando nota" />
</p>

## Características

- **Detección de tono en tiempo real** — algoritmo de autocorrelación con interpolación parabólica
- **Modo automático** — detecta la cuerda más cercana automáticamente
- **Modo manual** — seleccioná una cuerda específica para afinar
- **5 afinaciones de guitarra**: Estándar, Drop D, Half Step Down, Open G, DADGAD
- **3 afinaciones de bajo**: Estándar, Drop D, Half Step Down
- **Gauge circular animado** con indicador visual de cents y colores por precisión
- **Calibración A4 ajustable** (416–466 Hz)
- **Splash animado** con la marca Wimpones
- **Interfaz oscura** con acentos rojos

## Tecnologías

- [Expo](https://expo.dev) ~56.0
- [React](https://react.dev) 19.2
- [React Native](https://reactnative.dev) 0.85
- [react-native-svg](https://github.com/software-mansion/react-native-svg) — gauge circular
- [expo-audio](https://docs.expo.dev/versions/latest/sdk/audio/) — captura de micrófono en tiempo real
- TypeScript

## Instalación

```bash
npm install
npx expo start
```

Para correr en Android:
```bash
npx expo run:android
```

Para correr en iOS:
```bash
npx expo run:ios
```

## Estructura

```
wimpones-afinador/
├── App.tsx                  # Componente principal
├── index.ts                 # Punto de entrada (Expo)
├── app.json                 # Configuración de Expo
├── assets/                  # Imágenes e iconos
│   ├── screen.jpg           # Screenshot 1
│   ├── screen1.jpg          # Screenshot 2
│   ├── logo.png             # Logo de la app
│   ├── icon.png             # Icono de la app
│   ├── guitar-headstock.png # Paleta de guitarra (selector)
│   └── bass-headstock.png   # Paleta de bajo (selector)
├── src/
│   ├── components/
│   │   ├── TunerDisplay.tsx       # Display principal de nota y frecuencia
│   │   ├── CircularGauge.tsx      # Gauge SVG animado con aguja y zonas
│   │   ├── CentIndicator.tsx      # Barra lineal de cents
│   │   ├── InstrumentSelector.tsx # Selector de instrumento y afinación
│   │   ├── StringSelector.tsx     # Selector de cuerda manual/auto
│   │   └── SplashScreen.tsx       # Pantalla de inicio animada
│   ├── hooks/
│   │   └── useTuner.ts           # Hook principal: estado, audio, detección
│   ├── constants/
│   │   └── tunings.ts            # Definiciones de afinaciones y notas
│   └── tuner/
│       └── pitchDetection.ts     # Algoritmo de detección de tono
└── LICENSE                    # MIT
```

## Licencia

MIT
