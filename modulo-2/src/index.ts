import { 
    Estudiante, 
    Asignatura, 
    EstadoMatricula,
    generarReporte,
    procesarEntrada,
    NivelAcceso,
    RespuestaAPI
} from './domain/types/index.js';
import { obtenerRecurso } from './services/api-client.js';

// ===== INSTANCIAS DE DOMINIO =====
const estudiante: Estudiante = {
    id: "EST-001",
    nombre: "Ana García",
    email: "ana.garcia@universidad.es",
    fechaNacimiento: new Date("2000-03-15")
};

const asignatura: Asignatura = {
    id: "ASG-001",
    nombre: "Programación",
    creditos: 9,
    profesor: "Dra. Sánchez"
};

console.log("=== DOMINIO ===");
console.log("Estudiante:", estudiante);
console.log("Asignatura:", asignatura);

// ===== UNIÓN DISCRIMINADA =====
const matriculaActiva: EstadoMatricula = {
    tipo: "ACTIVA",
    asignaturas: [asignatura]
};

const matriculaSuspendida: EstadoMatricula = {
    tipo: "SUSPENDIDA",
    motivo: "Impago de matrícula"
};

const matriculaFinalizada: EstadoMatricula = {
    tipo: "FINALIZADA",
    notaMedia: 8.5
};

console.log("\n=== REPORTES ===");
console.log(generarReporte(matriculaActiva));
console.log(generarReporte(matriculaSuspendida));
console.log(generarReporte(matriculaFinalizada));

// ===== UNIÓN DE TIPOS =====
console.log("\n=== UNIÓN DE TIPOS ===");
console.log(procesarEntrada("  hola mundo  "));
console.log(procesarEntrada(4));

// ===== ENUM =====
console.log("\n=== ENUM ===");
console.log("Nivel de acceso:", NivelAcceso.Administrador);

// ===== TIPOS DE UTILIDAD =====
console.log("\n=== TIPOS DE UTILIDAD ===");

type DatosActualizacionEstudiante = Partial<Omit<Estudiante, "id">>;
const actualizacion: DatosActualizacionEstudiante = { nombre: "Ana García López" };
console.log("Partial + Omit:", actualizacion);

const estudianteInmutable: Readonly<Estudiante> = estudiante;
console.log("Readonly:", estudianteInmutable);

type MapaEstudiantes = Record<string, Estudiante>;
const mapa: MapaEstudiantes = { "EST-001": estudiante };
console.log("Record:", mapa);

// ===== SERVICIO GENÉRICO =====
console.log("\n=== SERVICIO GENÉRICO ===");

async function main() {
    const resEstudiantes = await obtenerRecurso<Estudiante[]>("/estudiantes");
    console.log("Estudiantes:", resEstudiantes);

    const resAsignaturas = await obtenerRecurso<Asignatura[]>("/asignaturas");
    console.log("Asignaturas:", resAsignaturas);
}

main();