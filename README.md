# Dino Evolution AI

Este proyecto es una simulación de aprendizaje automático (Machine Learning) donde una población de dinosaurios aprende a jugar el clásico juego de Dino utilizando Redes Neuronales y Algoritmos Genéticos.

## 🚀 Logros del Proyecto

- **Aprendizaje Autónomo**: Los dinosaurios no tienen reglas programadas sobre cuándo saltar; aprenden por sí mismos mediante ensayo y error.
- **Visualización en Tiempo Real**: Un panel lateral muestra las neuronas y conexiones del "cerebro" del mejor individuo, permitiendo ver qué está procesando en cada momento.
- **Optimización de Velocidad**: El motor permite acelerar la simulación hasta **100x**, permitiendo observar décadas de evolución en pocos minutos.
- **Persistencia de Datos**: Sistema de guardado y carga para no perder el progreso de los mejores ejemplares.
- **Estética Moderna**: Interfaz estilo Neon/Cyberpunk con efectos de cristalamiento.

## 🛠️ Cómo Descargarlo y Aplicarlo

### Requisitos previos
- Tener instalado **Node.js** (versión 16 o superior).

### Pasos
1.  **Descargar**: Descarga este repositorio en tu ordenador.
2.  **Instalar dependencias**: Abre una terminal en la carpeta del proyecto y ejecuta:
    ```bash
    npm install
    ```
3.  **Ejecutar**: Inicia el servidor de desarrollo con el comando:
    ```bash
    npm run dev
    ```
4.  **Acceder**: Abre tu navegador en la dirección que aparezca en la terminal (normalmente `http://localhost:5173`).

---

## 🧠 ¿Qué son estos conceptos?

### Red Neuronal (Neural Network)
Es un modelo matemático inspirado en el cerebro humano. En este proyecto, la red recibe **entradas** (como la distancia al obstáculo y la velocidad) y las procesa a través de capas de "neuronas" para producir una **salida** (saltar, agacharse o quedarse quieto). Los "pesos" de estas conexiones determinan la personalidad y estrategia de cada Dino.

### Algoritmo Genético (Genetic Algorithm)
Es un método de búsqueda inspirado en la teoría de la evolución de Darwin. Funciona así:
1.  **Evaluación**: Se mide qué tan lejos llegó cada dino (su "fitness").
2.  **Selección**: Los mejores dinos tienen más probabilidades de reproducirse.
3.  **Mutación**: Los hijos de los campeones reciben pequeños cambios aleatorios en su cerebro para intentar mejorar la estrategia anterior.

### ¿Para qué sirve?
Este tipo de sistemas son la base de la IA moderna. Se utilizan para:
- Optimizar rutas logísticas.
- Entrenar robots para caminar o manipular objetos.
- Crear comportamientos complejos en videojuegos.
- Resolver problemas de ingeniería donde no existe una fórmula matemática directa.

---
*Desarrollado por CesarFawcett*
