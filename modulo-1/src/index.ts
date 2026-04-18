import { calcularMedia, calcularMediana, filtrarAtipicos } from './math-utils.js';

// Tipos primitivos explícitos
let identificador: string = "USR-492";
let iteraciones: number = 10;
let procesoActivo: boolean = true;

// Inferencia de tipo — TypeScript deduce que es number
let timestamp = new Date().getTime();

// Arrays tipados
let metricas: number[] = [12.4, 8.9, 15.0, 42.1, 9.3, 11.2];
let logs: Array<string> = ["INFO: Inicio", "ERROR: Timeout"];

// Tupla — longitud y tipos fijos
let coordenadaEspacial: [number, number, number] = [40.4168, -3.7038, 600];

// as const — objeto inmutable profundo
const permisosInmutables = { admin: true, nivel: 1 } as const;

console.log("=== DATOS ===");
console.log("Identificador:", identificador);
console.log("Iteraciones:", iteraciones);
console.log("Proceso activo:", procesoActivo);
console.log("Timestamp:", timestamp);
console.log("Coordenada espacial:", coordenadaEspacial);
console.log("Permisos inmutables:", permisosInmutables);

console.log("\n=== ESTADÍSTICAS ===");

// Array con datos
const media = calcularMedia(metricas);
const mediana = calcularMediana(metricas);
const sinAtipicos = filtrarAtipicos(metricas, 10);

if (media !== null) {
    console.log("Media:", media.toFixed(2));
} else {
    console.log("Media: array vacío");
}

if (mediana !== null) {
    console.log("Mediana:", mediana.toFixed(2));
} else {
    console.log("Mediana: array vacío");
}

console.log("Sin atípicos (límite 10):", sinAtipicos);

// Caso límite — array vacío
const mediaVacia = calcularMedia([]);
const medianaVacia = calcularMediana([]);
console.log("\n=== CASO LÍMITE (array vacío) ===");
console.log("Media array vacío:", mediaVacia);
console.log("Mediana array vacío:", medianaVacia);

// unknown vs any — unknown obliga a verificar el tipo antes de operar
let valorDesconocido: unknown = "texto de prueba";
if (typeof valorDesconocido === "string") {
    console.log("\nUnknown verificado:", valorDesconocido.toUpperCase());
}