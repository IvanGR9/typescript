// ===== TYPE ALIASES =====
export type UUID = string;
export type EstadoTransaccion = "PENDIENTE" | "PROCESANDO" | "COMPLETADA" | "RECHAZADA";

// ===== INTERFACES DE DOMINIO =====
export interface UsuarioSistema {
    readonly id: UUID;
    nombreCompleto: string;
    email: string;
    fechaUltimoAcceso?: Date;
}

export interface Estudiante {
    readonly id: UUID;
    nombre: string;
    email: string;
    fechaNacimiento: Date;
}

export interface Asignatura {
    readonly id: UUID;
    nombre: string;
    creditos: number;
    profesor: string;
}

// ===== UNIÓN DISCRIMINADA: EstadoMatricula =====
export interface MatriculaActiva {
    tipo: "ACTIVA";
    asignaturas: Asignatura[];
}

export interface MatriculaSuspendida {
    tipo: "SUSPENDIDA";
    motivo: string;
}

export interface MatriculaFinalizada {
    tipo: "FINALIZADA";
    notaMedia: number;
}

export type EstadoMatricula = MatriculaActiva | MatriculaSuspendida | MatriculaFinalizada;

// ===== FUNCIÓN REPORTE =====
export function generarReporte(estado: EstadoMatricula): string {
    switch (estado.tipo) {
        case "ACTIVA":
            return `Matrícula activa con ${estado.asignaturas.length} asignatura(s): ${estado.asignaturas.map(a => a.nombre).join(", ")}`;
        case "SUSPENDIDA":
            return `Matrícula suspendida. Motivo: ${estado.motivo}`;
        case "FINALIZADA":
            return `Matrícula finalizada con nota media: ${estado.notaMedia}`;
    }
}

// ===== UNIÓN E INTERSECCIÓN =====
export function procesarEntrada(input: string | number): string | number {
    if (typeof input === "string") {
        return input.trim().toUpperCase();
    } else {
        return Math.pow(input, 2);
    }
}

type EntidadAuditable = { creadoEn: Date; modificadoPor: string; };
type Documento = { titulo: string; contenido: string; };
export type DocumentoAuditable = Documento & EntidadAuditable;

// ===== EXCESS PROPERTY CHECKING =====
export interface PuntoGeografico { latitud: number; longitud: number; }

// ===== ENUM =====
export enum NivelAcceso {
    Invitado = "GUEST",
    Usuario = "USER",
    Administrador = "ADMIN"
}

// ===== GENÉRICO =====
export interface RespuestaAPI<T> {
    codigoEstado: number;
    exito: boolean;
    datos: T;
    errores?: string[];
}