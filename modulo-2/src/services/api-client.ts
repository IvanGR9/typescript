import { RespuestaAPI, Estudiante, Asignatura } from '../domain/types/index.js';

const baseDeDatos: Record<string, unknown> = {
    "/estudiantes": [
        {
            id: "EST-001",
            nombre: "Ana García",
            email: "ana.garcia@universidad.es",
            fechaNacimiento: new Date("2000-03-15")
        },
        {
            id: "EST-002",
            nombre: "Carlos López",
            email: "carlos.lopez@universidad.es",
            fechaNacimiento: new Date("1999-07-22")
        }
    ] as Estudiante[],
    "/asignaturas": [
        {
            id: "ASG-001",
            nombre: "Matemáticas",
            creditos: 6,
            profesor: "Dr. Martínez"
        },
        {
            id: "ASG-002",
            nombre: "Programación",
            creditos: 9,
            profesor: "Dra. Sánchez"
        }
    ] as Asignatura[]
};

export function obtenerRecurso<T>(endpoint: string): Promise<RespuestaAPI<T>> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const datos = baseDeDatos[endpoint];
            if (datos !== undefined) {
                resolve({
                    codigoEstado: 200,
                    exito: true,
                    datos: datos as T
                });
            } else {
                reject({
                    codigoEstado: 404,
                    exito: false,
                    datos: null as T,
                    errores: [`Endpoint ${endpoint} no encontrado`]
                });
            }
        }, 500);
    });
}