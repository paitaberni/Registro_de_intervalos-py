// Prompt nativo para uso en navegadores
// Simula la funcionalidad de input()

// Función para simular input
function prompt(text) {
  let valor = '';
  console.log(text);
  while (true) {
    let response = promptUser();
    
    // Convertir a string para compatibilidad
    valor = String(response);
    if (valor.trim() === '') {
      console.log('Valor vacío');
      return null;
    }
    
    return valor;
  }
}

// Function para simular input del usuario
function promptUser() {
  let response = '';
  // Simulación con readline
  // En un entorno real, usaría readline.readLine
  return readline.readLine();
}

// Función para crear un intervalo
function crearIntervalo() {
  let id = prompt('Pon un ID (o presiona Enter para usar uno generico): ');
  
  let inicio = prompt('Pon la fecha de inicio (formato YYYY-MM-DD HH:MM:SS): ');
  let final = prompt('Pon la fecha final (opcional, deja en blanco): ');
  let delta = null;
  
  // Lógica para crear el intervalo
  console.log('\n--- Creación de intervalo ---');
  console.log('ID:', id || setIntervalo.id);
  console.log('Inicio:', inicio);
  console.log('Final:', final);
  console.log('Duración:', delta);
  
  // Guardar en memoria
  listaIntervalos.push({
    id: id || setIntervalo.id,
    inicio: inicio,
    final: final,
    delta: delta
  });
  
  console.log('\n✓ Intervalo creado exitosamente!\n');
}

// Función para cerrar un intervalo
function cerrarIntervalo() {
  console.log('\nElige un intervalo para cerrar:');
  console.log('---');
  
  listaIntervalos.forEach((intervalo, i) => {
    if (intervalo.final) {
      console.log(`${i + 1}. ${intervalo.id}`);
      console.log(`Inició: ${intervalo.inicio}`);
      console.log(`Final: ${intervalo.final || 'No definido'}\n`);
    }
  });
  
  let indice = 0;
  while (indice >= listaIntervalos.length || indice < 0) {
    let respuesta = prompt('Ingrese el número del intervalo: ');
    if (respuesta < 0 || respuesta >= listaIntervalos.length) {
      console.log('Número inválido, intenta de nuevo.\n');
    } else {
      indice = parseInt(respuesta);
    }
  }
  
  let intervaloSeleccionado = listaIntervalos[indice];
  
  intervaloSeleccionado.final = new Date();
  intervaloSeleccionado.delta = Math.round(
    (intervaloSeleccionado.final - intervaloSeleccionado.inicio) / 1000
  );
  
  console.log('\n✓ Se ha modificado un intervalo');
  console.log('Intervalo ID:', intervaloSeleccionado.id);
  console.log('Duración:', intervaloSeleccionado.delta, 'segundos');
}

// Función para guardar datos
function guardarLista(intervalos) {
  try {
    let fs = require('fs');
    let jsonData = JSON.stringify(intervalos, null, 2);
    fs.writeFileSync('Lista_Intervalos.json', jsonData);
    console.log('✓ Datos guardados en Lista_Intervalos.json');
  } catch (e) {
    console.error('Error al guardar: ' + e.message);
  }
}

// Función para cerrar el programa
function cerrar() {
  let jsonData = listaIntervalos.map(intervalo => ({
    id: intervalo.id,
    inicio: new Date(intervalo.inicio).toISOString(),
    final: new Date(intervalo.final).toISOString(),
    delta: intervalo.delta
  }));
  
  console.log('\n========================================');
  console.log('   Resumen de Intervalos                 ');
  console.log('========================================');
  console.log(JSON.stringify(jsonData, null, 2));
  
  guardarLista(jsonData);
}

// Función principal
function main() {
  console.log('\n========================================');
  console.log('       REGISTRO DE INTERVALOS           ');
  console.log('========================================');
  
  while (true) {
    console.log('\nMenú:');
    console.log('  I - Iniciar un intervalo');
    console.log('  F - Finalizar un intervalo');
    console.log('  X - Cerrar el programa');
    console.log('---------------------------');
    
    let opcion = prompt('Qué quieres hacer? (I/F/X): ');
    
    if (opcion === 'i' || opcion === 'I') {
      crearIntervalo();
    } else if (opcion === 'f' || opcion === 'F') {
      cerrarIntervalo();
    } else if (opcion === 'x' || opcion === 'X') {
      cerrar();
      break;
    } else {
      console.log('\nEscriba para elegir una opción.\n');
    }
  }
}

// Ejecutar
main();
