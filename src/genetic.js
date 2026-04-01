import { NeuralNetwork } from './nn.js';

export class GeneticAlgorithm {
    constructor(populationSize, inputNodes, hiddenNodes, outputNodes) {
        this.populationSize = populationSize;
        this.inputNodes = inputNodes;
        this.hiddenNodes = hiddenNodes;
        this.outputNodes = outputNodes;
        this.generation = 1;
        this.bestFitness = 0;
        this.bestBrain = null;
    }

    createInitialPopulation() {
        return Array.from({ length: this.populationSize }, () => 
            new NeuralNetwork(this.inputNodes, this.hiddenNodes, this.outputNodes)
        );
    }

    evolve(dinos) {
        this.generation++;

        // 1. Calculate relative fitness
        const totalFitness = dinos.reduce((sum, d) => sum + d.fitness, 0);
        dinos.forEach(d => {
            d.normalizedFitness = d.fitness / totalFitness;
        });

        // 2. Find best
        const currentBest = dinos.reduce((best, curr) => curr.fitness > best.fitness ? curr : best);
        if (currentBest.fitness > this.bestFitness) {
            this.bestFitness = currentBest.fitness;
            this.bestBrain = currentBest.brain.clone();
        }

        // 3. Selection (Elitism and Roulette Wheel)
        const newPopulation = [];

        // Elitism: Keep the best 2 (Elite)
        const sortedDinos = [...dinos].sort((a, b) => b.fitness - a.fitness);
        newPopulation.push(sortedDinos[0].brain.clone());
        newPopulation.push(sortedDinos[1].brain.clone());

        // Fill rest with mutated versions of the elite or random selections
        while (newPopulation.length < this.populationSize) {
            const parent = this.pickOne(dinos);
            const child = parent.brain.clone();
            child.mutate(0.1); // 10% mutation rate
            newPopulation.push(child);
        }

        return newPopulation;
    }

    pickOne(dinos) {
        let index = 0;
        let r = Math.random();
        while (r > 0) {
            r -= dinos[index].normalizedFitness;
            index++;
        }
        index--;
        return dinos[index];
    }
}
