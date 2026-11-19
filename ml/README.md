# Recomendaciones reproducibles de La Previa

Ejecuta desde la raíz con Python 3.13. En PowerShell:

```powershell
python -m venv ml/.venv
& ml/.venv/Scripts/python.exe -m pip install -r ml/requirements.txt
& ml/.venv/Scripts/python.exe ml/generate_data.py
& ml/.venv/Scripts/python.exe ml/train.py
& ml/.venv/Scripts/python.exe -m unittest discover -s ml -v
```

En Linux o macOS, sustituye el ejecutable por `ml/.venv/bin/python`. Se fijan las versiones de las dependencias y la semilla **42**. Las pruebas vuelven a generar el CSV, entrenan ambos modelos y comparan las salidas con los archivos versionados. Regenera los resultados al modificar perfiles, variables o catálogo. React usa la exportación y puede funcionar sin Python instalado.

## Modelo supervisado

[generate_data.py](generate_data.py) crea 1.800 observaciones sin nombres, identificadores personales, edades ni transacciones reales. Simula preferencias ficticias de adultos con un presupuesto entero entre $1.500 y $16.000 CLP, cuatro valoraciones de 1 a 5 (perfil frutal, tostado, frescura y preparación de mezclas) y presentación (lata, botella o indiferente). Para cada observación calcula una utilidad distinta por categoría con combinaciones de esas preferencias y añade ruido Gumbel independiente antes de elegir la categoría de mayor utilidad. La categoría elegida es la etiqueta `chosenCategory`. El [CSV](data/preferences.csv) conserva los datos generados.

El modelo usa exclusivamente las seis variables de entrada, sin etiqueta, puntuaciones de utilidad ni identificadores de productos. Se divide el conjunto de forma estratificada en 1.350 observaciones de entrenamiento y 450 de prueba. El pipeline ajusta `DictVectorizer` sobre entrenamiento, mantiene las variables numéricas, codifica la presentación y entrena un **Random Forest** de 120 árboles con profundidad máxima 8. El bosque permite aprender interacciones no lineales entre presupuesto y preferencias. Se evalúa en el conjunto de prueba separado contra un clasificador que elige la clase más frecuente.

| Métrica de prueba | Resultado |
| --- | ---: |
| Exactitud | 70,00 % |
| F1 macro | 0,674521 |
| Exactitud del clasificador mayoritario | 32,89 % |

La [evaluación](artifacts/evaluation.json) contiene soporte por clase y matriz de confusión. Las cifras describen la capacidad de recuperar el patrón del generador sintético y no estiman el comportamiento de personas ni el desempeño comercial.

El resultado por perfil es una distribución de puntuaciones de categoría. Para mostrar productos, se conserva solo el catálogo dentro del presupuesto y se ordena por puntuación descendente de categoría, precio ascendente e identificador para desempatar. La pantalla filtra disponibilidad y stock del catálogo cargado antes de mostrar hasta tres sugerencias. La probabilidad es de la categoría, no de la compra de un producto específico.

| Perfil definido en [profiles.json](data/profiles.json) | Predicción | Ejemplo de productos visibles |
| --- | --- | --- |
| Malta tostada, $4.000, lata | Cervezas (84,36 %) | Brava Lager, Brava Ámbar, Brava IPA |
| Frutal en botella, $8.500 | Vinos (83,74 %) | Quebrada Rosado, Quebrada Sauvignon Blanc, Quebrada Carménère |

## Modelo no supervisado

**K-Means** agrupa los 14 ítems del catálogo por precio en CLP, volumen extraído de la presentación en mL y categoría. Se estandarizan precio y volumen con `StandardScaler` y se aplica one-hot a la categoría con peso 0,7 para mantener una contribución moderada y evitar el orden artificial de una codificación entera. Se comparan valores de k entre 2 y 5, con 30 inicializaciones por valor. Se elige la mayor silueta entre particiones con al menos dos ítems por grupo para poder mostrar alternativas.

| k | Silueta | Tamaños |
| --- | ---: | --- |
| 2 | 0,679063 | 6, 8 |
| 3 | 0,712589 | 3, 3, 8 |
| 4 | 0,865129 | 3, 3, 4, 4 |
| 5 | 0,796809 | 1, 2, 3, 4, 4 |

Los cuatro grupos resultantes coinciden con las categorías del catálogo actual. La categoría es una característica y los precios y volúmenes también están separados en esta muestra pequeña. Los vecinos de cada ficha se ordenan por distancia euclidiana dentro de su grupo, excluyendo el producto abierto. Por ejemplo, para Brava Lager se muestran Brava Ámbar y Brava IPA, mientras que Brava Stout sigue agrupado pero queda oculto por falta de stock. La silueta mide separación en estas características y no demuestra preferencias reales ni estabilidad con catálogos más grandes.

## Archivos y uso en la tienda

- [train.py](train.py) contiene el entrenamiento y genera [evaluation.json](artifacts/evaluation.json) y [recommendations.json](../src/data/recommendations.json). La exportación tiene resultados de perfiles, membresía y vecinos por identificador y se entrega junto con el código que permite regenerarla.
- En el catálogo, **Ver recomendaciones por perfil** abre `/#recomendaciones`. Cada ficha muestra **Productos relacionados** mediante el agrupamiento. Las sugerencias enlazan a fichas existentes y nunca usan los precios de la exportación para mostrar precios en la tienda.
- [test_models.py](test_models.py) verifica la reproducción, los perfiles y la integridad de grupos. [Las pruebas de Chrome](../tests/recommendations.spec.ts) verifican navegación, stock y presentación a 390 y 1366 px.
