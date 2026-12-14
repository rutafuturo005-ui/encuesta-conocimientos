# Encuesta de conocimientos

Encuesta: https://karimchaves.github.io/encuesta-conocimientos/

**Hasta completar estos pasos, "Enviar" muestra un error y solo sirve "Copiar mi selección".**

## Pasos pendientes

1. Crea una Google Sheet nueva y vacía en https://sheets.new
2. En la Sheet: **Extensiones > Apps Script**.
3. Borra lo que aparezca, pega todo el contenido de [`Code.gs`](Code.gs) y guarda.
4. **Implementar > Nueva implementación**, engranaje > **Aplicación web**.
5. Ejecutar como: **Yo**. Quién tiene acceso: **Cualquier persona**. Pulsa **Implementar**.
6. Autoriza con tu cuenta. Si Google avisa que no verificó la app: **Configuración avanzada > Ir a (nombre del proyecto)**.
7. Copia la URL de la aplicación web (termina en `/exec`). Ábrela en una ventana de incógnito: debe responder `"ok":true`.
8. Abre [`index.html` para editar](https://github.com/karimchaves/encuesta-conocimientos/edit/main/index.html), pega la URL entre las comillas de `const ENDPOINT_URL = "";` y pulsa **Commit changes**.
9. Espera un par de minutos, responde la encuesta desde tu celular y confirma que aparece la fila en la Sheet. Luego borra esa fila y comparte el link.

## Ten en cuenta

- La página no puede leer la respuesta de Google (`no-cors`): "Gracias" significa que el envío salió sin fallo de red, no que la fila se guardó. Por eso importa la prueba del paso 9.
- Deja la pestaña de respuestas como la primera de la Sheet.
- Si cambias `Code.gs`, publica la versión nueva en **Implementar > Gestionar implementaciones > Editar > Nueva versión**. Así la URL no cambia.
- Este repositorio es público, pero las respuestas no pasan por él: van directo a la Sheet.
