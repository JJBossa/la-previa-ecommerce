# Arquitectura de La Previa

## Componentes operativos

```mermaid
flowchart LR
    Catalog["Catálogo JSON"] --> React["Interfaz React y navegación"]
    Catalog --> Train["Python y scikit-learn · K-Means"]
    Dataset["Preferencias sintéticas CSV"] --> Forest["Python y scikit-learn · Random Forest"]
    Train --> Results["Recomendaciones JSON"]
    Forest --> Results
    Results --> React
    React --> Checkout["Carrito en memoria y checkout simulado"]
    Delivery["Modalidades y plazos ficticios"] --> Checkout
    Delivery --> Information["Entrega y postventa"]
    React --> Information
    React --> Content["Campañas y condiciones"]
    Content --> Catalog
    Checkout --> Orders["Adaptador local de pedidos"]
    React --> Support["Ayuda y formulario"]
    Support --> Inquiries["Adaptador local de consultas"]
    Orders --> Storage["localStorage del navegador"]
    Inquiries --> Storage
    Vite["Vite · ejecución y compilación local"] --> React
```

React lee el catálogo y la exportación de recomendaciones incluida en la compilación de Vite. Python entrena los modelos fuera del sitio y puede regenerar la exportación. La vista de entrega, el carrito y el checkout leen una sola configuración para retiro y despacho. Al confirmar, el pedido conserva una copia de los costos y plazos elegidos.

| Datos | Ubicación y ciclo de vida |
| --- | --- |
| Productos, disponibilidad inicial y modalidad | `src/data/products.json` y `src/data/demoDelivery.ts` en el proyecto. |
| Dataset, entrenamiento, métricas y recomendaciones | `ml/` contiene datos sintéticos y scripts. React consume `src/data/recommendations.json`. |
| Carrito y datos introducidos en el checkout | Memoria de la aplicación. El resumen confirmado omite nombre, correo y dirección. |
| Pedido | `localStorage`, clave `la-previa:pedido:v1:<id>`. Se puede recuperar por número en el mismo origen y navegador. |
| Consulta ficticia | `localStorage`, clave `la-previa:consulta:v1:<id>`. Se conserva el tema, texto, fecha e identificador. La tienda informa el registro local y no envía el contenido. |
| Datos del negocio | [Configuración comercial](../src/data/business.ts) con los datos confirmados por el propietario. WhatsApp y correo enlazan hacia aplicaciones externas, separados del registro de consultas ficticias. |

El proyecto ejecuta el sitio con Vite en local. GitHub aloja el código y los Pull Requests. La configuración de GitHub Actions y el fallo de arranque registrado se describen en la [matriz de trazabilidad](trazabilidad.md#diagnóstico-de-github-actions).

## Riesgos y evolución comercial

| Riesgo | Medida aplicada al prototipo | Medida previa a una operación real |
| --- | --- | --- |
| El navegador controla precio, stock y totales y un usuario puede alterar su copia. | El carrito limita cantidades, el checkout recalcula importes y el lector verifica la coherencia del resumen. Los montos se identifican como simulados. | La API debe validar precio e inventario y calcular el total en servidor. La creación del pedido debe ser transaccional, con protección contra duplicados y una auditoría consultable. |
| Perder o exponer registros locales en un equipo compartido. | Se solicitan ejemplos ficticios, se omiten datos del comprador en el pedido y se informa el alcance del almacenamiento. Se advierte que la consulta de texto libre no debe contener información personal real. | Reemplazar los adaptadores por API y base de datos con autenticación, autorización, gestión de plazos de retención y respaldo. Definir acceso a pedidos y canal de consultas atendido. |
| Suplantar la mayoría de edad con una casilla. | El aviso de edad y la declaración explican el límite de la simulación. | Definir un procedimiento efectivo y documentado de verificación de edad e identidad compatible con la modalidad, la normativa y la patente correspondiente. |

Como propuesta, el frontend podría conservar sus contratos de datos y consultar una API por HTTPS para inventario, pedidos y consultas. La base de datos, la atención, el pago y la validación de identidad corresponden a esa arquitectura futura. La [documentación de operación](operacion-comercial.md) identifica las decisiones y antecedentes todavía pendientes.
