# Arquitectura del Módulo 2 — Modelado de datos con TypeScript

## 1. Interface vs Type alias

Se usaron **interfaces** para las entidades de dominio (`Estudiante`, `Asignatura`, `UsuarioSistema`) porque representan contratos estructurales de objetos. Las interfaces permiten declaration merging y son más expresivas para modelar entidades orientadas a objetos.

Se usaron **type aliases** para `UUID`, `EstadoTransaccion` y `EstadoMatricula` porque representan uniones de tipos literales, algo que las interfaces no pueden expresar.

## 2. Unión Discriminada

`EstadoMatricula` usa una unión discriminada con la propiedad `tipo` como discriminante. Esto es superior a propiedades opcionales porque:

- TypeScript estrecha el tipo automáticamente dentro de cada rama del switch
- Es imposible crear un estado inválido (por ejemplo, tener `motivo` en una matrícula activa)
- El compilador obliga a manejar todos los casos

## 3. Genéricos

`RespuestaAPI<T>` abstrae la lógica de respuestas de red. En lugar de crear una interfaz por cada tipo de respuesta (`RespuestaEstudiante`, `RespuestaAsignatura`...), un único genérico tipado cubre todos los casos manteniendo la seguridad de tipos.

## 4. Tipos de utilidad

- `Partial<T>` permite actualizar entidades sin necesitar todos sus campos
- `Readonly<T>` previene mutaciones accidentales
- `Omit<T, K>` excluye campos sensibles o innecesarios
- `Record<K, T>` construye diccionarios tipados