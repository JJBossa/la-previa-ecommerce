# Prueba A/B del botón «Ver catálogo»

## Qué cambia

| Versión | Relleno | Texto | Contorno exterior | Contraste texto/fondo |
| --- | --- | --- | --- | ---: |
| A · Contorno | Transparente sobre `#17271C` | `#FFFFFF` | `#FFFFFF`, 2 px | 15,63:1 |
| B · Relleno sólido | `#FFFFFF` | `#17230E` | `#FFFFFF`, 2 px | 16,37:1 |

El ejercicio evalúa si el relleno sólido frente al contorno facilita identificar la acción principal. Ambas versiones conservan texto, dimensiones, posición, espaciado, tipografía, esquinas, foco y destino `#catalogo`. Con el puntero encima, ambas subrayan el texto y mantienen sus colores y su contraste. El contorno y el indicador de foco blancos alcanzan 15,63:1 frente a la portada verde oscura. Las relaciones se calculan con luminancia relativa sRGB.

Antes de las sesiones se sustituyó la comparación de bordes interiores de 1 y 4 px del [PR #5](https://github.com/JJBossa/la-previa-ecommerce/pull/5). La comparación anterior no se aplicó a participantes. Ese cambio preparó el instrumento experimental. Las [dos correcciones posteriores](correcciones.md) se documentan por separado.

## Aplicación

Participan tres personas voluntarias externas al equipo, de 18 años o más.

1. Abre `/?evaluacion=ab` en el mismo origen de la tienda. El selector «Evaluación A/B» aparece al final de la portada. Elige la versión asignada con ratón, toque o las flechas del teclado. Sin el parámetro, aparece el botón blanco habitual y se oculta el selector. Una recarga en modo experimental vuelve a A. El selector se usa solo durante la preparación de cada intento.
2. Vuelve al inicio de la portada antes de mostrar la pantalla. Retira el puntero del botón y centra el foco fuera del enlace. Oculta al participante el ajuste de versión. En el segundo intento vuelve a la misma posición inicial y conserva tamaño de ventana, zoom y método de interacción.
3. Lee en voz alta en cada intento: «Desde esta pantalla, abre el catálogo para empezar a buscar una bebida. Puedes comenzar». Cronometra desde la señal hasta que el encabezado «Explora el catálogo» esté visible tras activar el botón «Ver catálogo». Si la persona usa otra ruta, anota qué acceso eligió y marca este intento como incompleto para el criterio del botón. Si se retira o pasan 60 segundos, registra «Incompleta» y el tiempo observado. Evita dar pistas durante el intento.
4. Pregunta al terminar: «¿Qué viste primero? ¿Qué te facilitó o dificultó encontrar el acceso?». Repite el procedimiento con la otra versión y registra el orden. Cuando ambas terminen, continúa con la [tarea funcional](guia-de-sesion.md).

## Resultados en la versión `4572999`

| Código | Orden | Tiempo A | Tiempo B | Resultado |
| --- | --- | ---: | ---: | --- |
| U01 | A → B | 2,37 s | 1,00 s | Ambos completos |
| U02 | B → A | 1,49 s | 1,55 s | Ambos completos |
| U03 | A → B | 5,43 s | 3,28 s | Ambos completos |

| Indicador | A | B |
| --- | ---: | ---: |
| Intentos completos / realizados | 3 / 3 | 3 / 3 |
| Promedio | 3,10 s | 1,94 s |
| Mediana | 2,37 s | 1,55 s |

El tiempo promedio observado con B fue 37,24 % menor que con A. El cálculo usa las sumas de los seis tiempos antes de redondear los promedios: `(9,29 − 5,83) / 9,29 × 100`.

**Selección.** El equipo eligió B, con relleno blanco sólido, por su menor promedio y mediana y por conservar la identidad visual. U01, U02 y U03 fueron más rápidos en su segundo intento con independencia de la variante. El aprendizaje puede explicar parte de la diferencia. El resultado describe estos seis intentos de identificación del botón y el alcance de una muestra de tres personas. En el resumen de A/B no constan dificultades, rutas alternativas, comentarios ni dispositivos por intento. La resolución de 1920 × 1080 consta en los registros de compra.

El sitio conserva el botón blanco habitual y las variantes experimentales. Las correcciones de la Etapa 9 se hicieron después de las sesiones.
