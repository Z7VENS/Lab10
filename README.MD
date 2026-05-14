# Laboratorio 10: Implementación de Web Components Avanzados
**Estudiante:** Steven Rodríguez C36675  
**Profesor:** Don Iván

Estimado don Iván, para este laboratorio realicé la refactorización de los componentes de señalización de la UCR que trabajamos anteriormente. El objetivo principal fue desacoplar la lógica del componente de los datos, aplicando las mejores prácticas de encapsulamiento y extensibilidad.



### 1. Encapsulamiento con Shadow DOM y Slots
Utilicé **Shadow DOM** en modo `open` para asegurar que los estilos institucionales del componente no se vean afectados por el CSS externo de la página. Para que el componente sea dinámico, reemplacé el array de objetos en JavaScript por **Slots**. 

Ahora, los ítems (como las aulas y laboratorios) se inyectan directamente desde el HTML. Esto permite que el componente sea mucho más flexible y fácil de mantener, ya que el contenido no está "hardcodeado" en la lógica del componente.

### 2. Estilización flexible (Variables CSS y CSS Parts)
Para que el componente sea personalizable sin romper el encapsulamiento, implementé dos mecanismos:

* **Variables CSS:** Definí una serie de *Custom Properties* que permiten alterar el esquema de colores (fondo, texto y acento) de manera sencilla desde el archivo de estilos global.
* **CSS Parts:** Expuse las piezas clave del componente (el contenedor principal y el arco del logo) mediante el atributo `part`. Esto permite que, si en un futuro se requiere un cambio estructural más profundo, se pueda realizar mediante el selector `::part()` sin comprometer el Shadow DOM.

---

## Guía de personalización para el usuario

Si desea ajustar la estética de los componentes, puede hacerlo de la siguiente manera:

### Uso de Variables
Puede sobrescribir los valores por defecto declarando las siguientes variables en su CSS global:
* `--ucr-bg`: Color del cuerpo principal (Azul).
* `--ucr-text`: Color de la tipografía.
* `--ucr-accent`: Color de énfasis para el estado `:hover`.
* `--ucr-footer`: Color de la base del logo.

### Uso de Partes
Para cambios más específicos (bordes, sombras o espaciados), puede acceder a los selectores de parte:
* `ucr-signage::part(main-container)`
* `ucr-signage::part(footer-arc)`

