# Registro de Intervalos (JavaScript)

Sistema de gestión de intervalos de tiempo, similar al proyecto Python original.

## 📋 Descripción

Este proyecto permite crear, gestionar y registrar intervalos de tiempo, similar al sistema Python de `IntervaloDeTiempo`. Perfecto para:

- 📊 Control de horas de estudio
- ⏱️ Gestión de descansos
- 🎓 Control de sesiones de trabajo

## 🎯 Funcionalidades

### Crear Intervalos
- Asignar ID personalizado
- Establecer fecha de inicio
- Opcionalmente definir fecha final

### Finalizar Intervalos
- Calcular duración real
- Guardar fecha de finalización

### Gestión de Datos
- Persistencia en JSON
- Listado de intervalos existentes

## 📁 Estructura del Proyecto

```
Registro_de_intervalos-js/
├── package.json          # Definición del proyecto
├── README.md             # Documentación
├── app/
│   └── setIntervalo.js    # Código principal del programa
└── test.js                # Pruebas de ejemplo
```

## 🛠️ Instalación

```bash
# Inicializar proyecto
npm init -y

# Instalar dependencias (si se necesitan)
npm install
```

## ▶️ Ejecución

```bash
# Iniciar el programa
npm start
```

## 📝 Características del Código

### Clase IntervaloDeTiempo

| Método | Descripción |
|--------|-------------|
| `crearIntervalo(id, inicio, final, delta)` | Crea un nuevo intervalo |
| `cerrarIntervalo()` | Finaliza un intervalo y calcula duración |
| `toDict()` | Convierte intervalo a objeto JSON |
| `formatFecha(strFecha)` | Formatea fecha para visualización |
| `cargarDatos()` | Carga datos desde archivo JSON |

### Funciones Principales

- **`main()`** - Control de flujo del programa
- **`crearIntervalo()`** - Crea intervalos con ID personalizado
- **`cerrarIntervalo()`** - Finaliza intervalo y calcula delta
- **`guardarLista()`** - Persistencia en JSON

## 📊 Comparación con Proyecto Python

| Python | JavaScript |
|--------|------------|
| `IntervaloDeTiempo` | `IntervaloDeTiempo` |
| `IntervaloDeTiempo.intervalos` | `listaIntervalos` |
| `IntervaloDeTiempo.intervalos` | `listaIntervalos` |
| `IntervaloDeTiempo.intervalos.append()` | `listaIntervalos.push()` |
| `json.dump()` | `JSON.stringify()` |

## 💡 Notas Importantes

1. El programa es **interactivo** mediante `prompt()`
2. Usa **Date** nativo de JavaScript para fechas
3. Los datos se guardan en **Lista_Intervalos.json**
4. El sistema funciona en **Node.js**

## 📖 Documentación

El código incluye comentarios detallados. Referencia a la documentación del proyecto Python para más detalles.
