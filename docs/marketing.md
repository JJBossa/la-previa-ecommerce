# Campañas de demostración de La Previa

Las dos piezas se pueden abrir en `/#campanas` y capturar por separado. La pieza A usa la fotografía de portada para presentar el surtido. La pieza B destaca la imagen de una tónica ficticia sin alcohol. Ambas usan el logotipo oficial, llevan la indicación de pieza académica y carecen de ofertas comerciales reales.

| Pieza | Público | Mensaje y acción | Destino | Justificación |
| --- | --- | --- | --- | --- |
| A · Atracción | Personas adultas que organizan una junta y quieren conocer el surtido. | Toda junta parte en La Previa. **Explorar el catálogo**. | `/#catalogo`, listado con buscador y filtros. | La marca y la variedad son visibles desde el primer contacto. La persona puede explorar categorías sin comprometer una compra. |
| B · Orientación | Personas adultas que buscan una opción sin alcohol y quieren revisar sus características. | ¿Buscas algo sin alcohol? **Ver ficha de Onda Tónica Original**. | `/#producto/onda-tonica`, ficha con formato, disponibilidad y condiciones. | Una recomendación concreta reduce pasos y remite a información verificable antes de decidir. |

## Negocio y comparación con el caso de clase

El equipo confirmó que en la Evaluación 2 trabajó con Librería Labraña para evaluar usabilidad y adopción tecnológica mediante TAM y UTAUT. La Evaluación 3 requería otro negocio y el equipo eligió La Previa, una botillería local. La decisión que se mantuvo fue la metodología de evaluación de adopción. Las afirmaciones y la experiencia de compra se adaptaron al nuevo contexto comercial.

La Previa ofrece una identidad visual propia, un catálogo de demostración acorde con su rubro, recomendaciones mediante aprendizaje automático, confirmación de mayoría de edad y un recorrido completo de compra simulada. La comparación se apoya en la continuidad metodológica. La revisión del PDF original documentó doce afirmaciones TAM/UTAUT. El equipo añadió ED1 y ED2 en la Evaluación 3 para cubrir expectativa de desempeño. [Cuestionario aplicado](validacion/cuestionario-tam-utaut.md) · [Fuentes](entrega/fuentes.md)

## Social commerce

Para una futura publicación, utilizar la pieza A para dirigir al catálogo y la pieza B para dirigir a la ficha. Mantener el llamado a la acción y el destino de cada pieza. El recorrido verificable es publicación ficticia, catálogo o ficha, carrito y checkout simulado. Si se llega al checkout, mostrar la modalidad y su costo antes de confirmar. La publicación en una red real queda fuera de la demostración.

## Social selling

Ejemplo de respuesta a «¿Cómo puedo probar el retiro de un pedido?»:

> Hola. En la demostración puedes elegir Retiro en tienda, con costo simulado de $0 y plazo ficticio de 30–60 minutos. Tras confirmar, guarda el número para consultar el resumen en este navegador. El ejercicio no prepara un retiro físico. Si quieres probar la postventa, puedes registrar un mensaje ficticio en Ayuda y contacto.

El ejemplo documenta cómo orientar al cliente. El formulario local no responde a consultas.

## Indicador propuesto

**Tasa de llegada de la pieza B** = sesiones únicas que llegan a la ficha de Onda Tónica desde la pieza B ÷ sesiones únicas que hacen clic en su CTA × 100. Si el denominador es cero, el resultado se registra como no calculable.

En un despliegue comercial, marcar el enlace con campaña `previa-orientacion` y pieza `b`. Medir el clic y la apertura de la ficha en la misma sesión y deduplicar por campaña y sesión, con el tratamiento de datos revisado para ese propósito. Se necesitan identificador de campaña, evento, destino y una clave de sesión con el alcance mínimo. El prototipo verifica el enlace con Playwright y no mide tráfico de una red social. No hay resultados de campañas reales.
