// Testes para el proyecto de Intervalos JavaScript

console.log('========================================');
console.log('    PRUEBAS DE REGISTRO DE INTERVALOS   ');
console.log('========================================\n');

// Importar las clases y funciones
// (En modo navegador, usaríamos fetch o import dinámico)
// Para pruebas, usaremos lógica simplificada

// Función de prueba básica
function crearIntervaloTest() {
  const lista = [
    { id: 1, inicio: '2026-04-09T21:22:22', final: null, delta: null }
  ];
  
  // Crear un nuevo intervalo
  lista.push({
    id: 'test001',
    inicio: new Date(),
    final: null,
    delta: null
  });
  
  console.log('✓ Intervalo creado:', lista[lista.length - 1]);
  return true;
}

function cerrarIntervaloTest() {
  console.log('\n--- Simulación de cierre de intervalo ---');
  console.log('Seleccionar intervalo: 1');
  
  const intervalo = lista[0];
  intervalo.final = new Date();
  intervalo.delta = Math.round(intervalo.final - intervalo.inicio);
  
  console.log('✓ Intervalo cerrado:', intervalo.id);
  console.log('✓ Duración:', intervalo.delta, 'segundos');
  return true;
}

function guardarDatos(intervalos) {
  console.log('\n--- Guardando datos... ---');
  console.log(JSON.stringify(intervalos, null, 2));
  return true;
}

function mostrarMenu() {
  console.log('\n========================================');
  console.log('       REGISTRO DE INTERVALOS          ');
  console.log('========================================');
  console.log('\nMenú:');
  console.log('  I - Iniciar un intervalo');
  console.log('  F - Finalizar un intervalo');
  console.log('  X - Cerrar el programa');
  console.log('---------------------------\n');
  
  return 'I'; // Simulación de usuario seleccionando I
}

// Ejecutar pruebas
function ejecutarPruebas() {
  console.log('Ejecutando pruebas...\n');
  
  // Test 1: Crear intervalo
  console.log('🔹 Test 1: Creación de intervalo');
  crearIntervaloTest();
  console.log('');
  
  // Test 2: Cerrar intervalo
  console.log('🔹 Test 2: Cierre de intervalo');
  cerrarIntervaloTest();
  console.log('');
  
  // Test 3: Guardar datos
  console.log('🔹 Test 3: Guardar datos');
  guardarDatos([]);
  console.log('');
  
  console.log('========================================');
  console.log('    PRUEBAS FINALIZADAS               ');
  console.log('========================================');
}

// Ejecutar
ejecutarPruebas();
