# Currículum interactivo — Demo

[Probar el formulario](https://sosacarballo.github.io/) · [Ver el CV de ejemplo](https://sosacarballo.github.io/curriculum.html)

Proyecto integrador de desarrollo frontend. El objetivo fue practicar la validación de formularios y la presentación de información en secciones desplegables.

**José Martínez es un personaje ficticio.** Los datos de contacto y la experiencia laboral del ejemplo no corresponden al autor del proyecto.

## Cómo probarlo

1. Dejá un campo vacío o escribí un correo sin arroba y presioná **Ver CV**. El navegador debe señalar el campo que requiere corrección.
2. Completá los campos con datos ficticios, por ejemplo, Ana, Pérez, Empresa Demo y `ana@example.com`. Al presionar **Ver CV**, se abre el currículum sin incluir esos datos en la URL.
3. Abrí y cerrá las cuatro secciones con el mouse o mediante Tab y Enter. Usá **Volver al inicio** para regresar al formulario.

## Implementación

- **HTML** define los campos obligatorios, valida el formato del correo y estructura el CV.
- **CSS** adapta la distribución a distintos anchos de pantalla.
- **JavaScript** gestiona la navegación y actualiza el estado de los botones desplegables para lectores de pantalla.

El sitio es estático y se publica en GitHub Pages. El formulario es una demostración de interfaz. No envía ni almacena los datos ingresados y el CV se puede consultar directamente.
