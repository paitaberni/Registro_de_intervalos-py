import datetime from 'datetime'; // Importar biblioteca de fecha (usaremos Date nativo en ES6)
import json from 'json'; // Usaremos JSON nativo

// Lista de intervalos en memoria
let listaIntervalos = [];

class IntervaloDeTiempo {
  // Propiedades del intervalo
  constructor(id, inicio, final, delta) {
    this.id = id;
    this.inicio = inicio;
    this.final = final;
    this.delta = delta;
  }

  // Crear un nuevo intervalo
  static crearIntervalo(id, inicio, final, delta) {
    // Si no se proporciona id, usar uno generico
    if (!id) {
      id = setIntervalo.id;
    }
    // Si no se proporcionan final y delta, dejar como null
    if (final === null && delta === null) {
      final = null;
      delta = null;
    }

    const nuevo = new IntervaloDeTiempo(id, inicio, final, delta);
    listaIntervalos.push(nuevo);
    console.log('Se ha creado un intervalo:', {
      id: nuevo.id,
      inicio: nuevo.inicio,
      final: final || 'Por definir'
    });
    return nuevo;
  }

  // Cerrar un intervalo
  static cerrarIntervalo() {
    // Mostrar lista de intervalos
    console.log('Elige un intervalo para cerrar:');
    console.log('---');
    listaIntervalos.forEach((intervalo, i) => {
      if (intervalo.final) {
        console.log(`${i + 1}. ${intervalo.id}`);
        console.log(`Inició: ${intervalo.inicio}`);
        console.log(`Final: ${intervalo.final || 'No definido'}\n`);
      }
    });

    // Leer índice del usuario
    let indice = 0;
    while (indice >= listaIntervalos.length || indice < 0) {
      indice = parseInt(prompt('Ingrese el número del intervalo: '));
      if (indice < 0 || indice >= listaIntervalos.length) {
        console.log('Número inválido, intenta de nuevo.\n');
      }
    }

    // Obtener el intervalo seleccionado
    const intervaloSeleccionado = listaIntervalos[indice];
    
    // Actualizar con la fecha actual
    intervaloSeleccionado.final = new Date();
    intervaloSeleccionado.delta = intervaloSeleccionado.final - intervaloSeleccionado.inicio;
    intervaloSeleccionado.delta = Math.round(intervaloSeleccionado.delta.getTime() / 1000);

    console.log('\nSe ha modificado un intervalo:', intervaloSeleccionado.id);
    console.log('Duración: ' + intervaloSeleccionado.delta + ' segundos');
    
    return intervaloSeleccionado;
  }

  // Convertir a objeto JSON
  toDict() {
    return {
      id: this.id,
      inicio: this.inicio,
      final: this.final || null,
      delta: this.delta,
    };
  }

  // Formatear fecha para visualización
  formatFecha(strFecha) {
    if (strFecha) {
      return new Date(strFecha).toLocaleString();
    }
    return 'No definido';
  }

  // Método static para cargar datos
  static cargarDatos() {
    try {
      const fs = require('fs');
      const data = fs.readFileSync('Lista_Intervalos.json', 'utf8');
      listaIntervalos = JSON.parse(data);
      console.log('Datos cargados exitosamente');
    } catch (e) {
      console.log('Nota: No existe Lista_Intervalos.json, los datos se guardarán en memoria.');
    }
  }
}

// Función para guardar intervalos en archivo JSON
function guardarLista(intervalos) {
  try {
    const fs = require('fs');
    const jsonData = JSON.stringify(intervalos, null, 2);
    fs.writeFileSync('Lista_Intervalos.json', jsonData);
    console.log('Datos guardados en Lista_Intervalos.json');
  } catch (e) {
    console.error('Error al guardar: ' + e.message);
  }
}

// Función principal para cerrar el programa
function cerrar() {
  const jsonData = listaIntervalos.map(intervalo => {
    return {
      id: intervalo.id,
      inicio: new Date(intervalo.inicio).toISOString(),
      final: new Date(intervalo.final).toISOString(),
      delta: intervalo.delta
    };
  });

  console.log('\nResumen de intervalos:');
  console.log(JSON.stringify(jsonData, null, 2));
  
  guardarLista(jsonData);
}

// Ejecutar en modo interactivo
function main() {
  console.log('=== REGISTRO DE INTERVALOS ===\n');
  
  // Menú principal
  while (true) {
    console.log('Menú:');
    console.log('  I - Iniciar un intervalo');
    console.log('  F - Finalizar un intervalo');
    console.log('  X - Cerrar el programa');
    console.log('---------------------------');
    
    const opcion = prompt('Qué quieres hacer? (I/F/X): ');
    
    if (opcion === 'i' || opcion === 'I') {
      const id = prompt('Pon un ID (o presiona Enter para usar uno generico): ');
      const inicio = prompt('Pon la fecha de inicio (formato YYYY-MM-DD HH:MM:SS, o deja en blanco para actual): ' || new Date().toISOString());
      let final = prompt('Pon la fecha final (opcional): ' || '');
      let delta = null;
      
      const resultado = IntervaloDeTiempo.crearIntervalo(id, inicio, final ? final : null, delta);
      console.log('\n---\n');
    } 
    else if (opcion === 'f' || opcion === 'F') {
      const resultado = IntervaloDeTiempo.cerrarIntervalo();
    } 
    else if (opcion === 'x' || opcion === 'X') {
      cerrar();
      break;
    } 
    else {
      console.log('\nEscriba para elegir una opción.\n');
    }
  }
}

// Ejecutar el programa
main();
