# Calco de la ramita de moringa

Genera `src/components/ui/ramitaCalcada.ts` a partir de la foto libre Pexels 9521514
(ramas de moringa sobre fondo negro), recortada a la ramita de la derecha.

1. `mascara.py recorte.jpg 45 6 41 3 3 3000 r2.png`: separa cada folíolo por su borde claro.
2. `ramita.py 120`: ajusta cada folíolo a su largo, ancho y ángulo reales, traza el eje y
   escribe `pinna-norm.json` (base del eje en 0,0, punta hacia arriba, unas 112 unidades).

Las rutas se leen de la carpeta `RAMITA_DIR` (por defecto la actual). Requiere numpy, scipy y Pillow.
