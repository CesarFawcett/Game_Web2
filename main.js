import { Game } from './src/game.js';
import { GeneticAlgorithm } from './src/genetic.js';
import { Visualizer } from './src/visualizer.js';
import { NeuralNetwork } from './src/nn.js';

const canvas = document.getElementById('gameCanvas');
const brainCanvas = document.getElementById('brainCanvas');
const genCountEl = document.getElementById('generationCount');
const aliveCountEl = document.getElementById('aliveCount');
const bestFitnessEl = document.getElementById('bestFitness');
const restartBtn = document.getElementById('restartBtn');
const saveBtn = document.getElementById('saveBtn');
const loadBtn = document.getElementById('loadBtn');
const speedSlider = document.getElementById('speedSlider');
const speedValEl = document.getElementById('speedVal');

canvas.width = 800;
canvas.height = 400;
brainCanvas.width = 400;
brainCanvas.height = 350;

const populationSize = 100;
const inputNodes = 5;
const hiddenNodes = 8;
const outputNodes = 3;

let simulationSpeed = 1;

const ga = new GeneticAlgorithm(populationSize, inputNodes, hiddenNodes, outputNodes);
const game = new Game(canvas, populationSize, () => {
    const nextGenerationBrains = ga.evolve(game.dinos);
    game.reset();
    game.dinos.forEach((dino, i) => {
        dino.alive = true;
        dino.fitness = 0;
        dino.brain = nextGenerationBrains[i];
    });
    
    genCountEl.textContent = ga.generation;
    bestFitnessEl.textContent = Math.floor(ga.bestFitness);
});

const initialBrains = ga.createInitialPopulation();
game.dinos.forEach((dino, i) => {
    dino.brain = initialBrains[i];
});

const visualizer = new Visualizer(brainCanvas);

restartBtn.addEventListener('click', () => {
    game.onGenerationEnd();
});

saveBtn.addEventListener('click', () => {
    if (ga.bestBrain) {
        const data = {
            generation: ga.generation,
            bestFitness: ga.bestFitness,
            brain: ga.bestBrain.serialize()
        };
        localStorage.setItem('dino_ai_save', JSON.stringify(data));
        alert('Progreso guardado: El mejor Dino ha sido almacenado.');
    } else {
        alert('Aún no hay un mejor Dino para guardar.');
    }
});

loadBtn.addEventListener('click', () => {
    const rawData = localStorage.getItem('dino_ai_save');
    if (rawData) {
        const data = JSON.parse(rawData);
        const savedBrain = NeuralNetwork.deserialize(data.brain);
        
        ga.generation = data.generation;
        ga.bestFitness = data.bestFitness;
        ga.bestBrain = savedBrain;

        game.reset();
        game.dinos.forEach(dino => {
            dino.alive = true;
            dino.fitness = 0;
            dino.brain = savedBrain.clone();
            dino.brain.mutate(0.1);
        });

        genCountEl.textContent = ga.generation;
        bestFitnessEl.textContent = Math.floor(ga.bestFitness);
        alert(`¡Cargado con éxito! Generación ${ga.generation}.`);
    } else {
        alert('No se encontró ninguna partida guardada.');
    }
});

speedSlider.addEventListener('input', (e) => {
    simulationSpeed = parseInt(e.target.value);
    speedValEl.textContent = `${simulationSpeed}x`;
});

function loop() {
    for (let i = 0; i < simulationSpeed; i++) {
        game.update();
    }
    
    game.draw();
    
    const livingDinos = game.dinos.filter(d => d.alive);
    aliveCountEl.textContent = livingDinos.length;
    
    if (livingDinos.length > 0) {
        const bestLiving = livingDinos.reduce((best, curr) => curr.fitness > best.fitness ? curr : best);
        visualizer.draw(bestLiving.brain);
    } else if (ga.bestBrain) {
        visualizer.draw(ga.bestBrain);
    }

    requestAnimationFrame(loop);
}

loop();
