function initializePopulation(size, canvasWidth, canvasHeight) {
    const population = [];
    for (let i = 0; i < size; i++) {
        population.push(generateRandomIndividual(canvasWidth, canvasHeight));
    }
    return population;
}

function generateRandomIndividual(canvasWidth, canvasHeight) {
    return {
        x: Math.random() * canvasWidth,
        y: Math.random() * canvasHeight,
        width: Math.random() * 50 + 10, // Random size between 10 and 60
        height: Math.random() * 50 + 10,
        color: chroma.random().hex()
    };
}

function evaluateFitness(population, fitnessFunction) {
    return population.map(individual => {
        individual.fitness = computeFitness(individual, fitnessFunction);
        return individual;
    });
}

function computeFitness(individual, fitnessFunction) {
    switch (fitnessFunction) {
        case 'color':
            const colorBrightness = chroma(individual.color).get('hsl.l');
            return colorBrightness;
        case 'shape':
            return individual.width * individual.height;
        case 'symmetry':
            const aspectRatio = Math.min(individual.width, individual.height) / Math.max(individual.width, individual.height);
            return aspectRatio;
        default:
            return 0; // Fallback for unrecognized fitness function
    }
}

function performCrossover(parentA, parentB) {
    const child = {
        x: (parentA.x + parentB.x) / 2,
        y: (parentA.y + parentB.y) / 2,
        width: Math.random() < 0.5 ? parentA.width : parentB.width,
        height: Math.random() < 0.5 ? parentA.height : parentB.height,
        color: chroma.mix(parentA.color, parentB.color, Math.random()).hex()
    };

    return child;
}

function applyMutation(individual, mutationRate, canvasWidth, canvasHeight) {
    if (Math.random() < mutationRate) {
        const mutationType = Math.floor(Math.random() * 4);

        switch (mutationType) {
            case 0: // Mutate position
                individual.x = Math.random() * canvasWidth;
                individual.y = Math.random() * canvasHeight;
                break;
            case 1: // Mutate size
                individual.width = Math.random() * 50 + 10;
                individual.height = Math.random() * 50 + 10;
                break;
            case 2: // Mutate color
                individual.color = chroma.random().hex();
                break;
            case 3: // Randomly adjust an attribute
                individual.x += (Math.random() - 0.5) * 20;
                individual.y += (Math.random() - 0.5) * 20;
                individual.width += (Math.random() - 0.5) * 10;
                individual.height += (Math.random() - 0.5) * 10;

                // Ensure values are within valid bounds
                individual.x = Math.max(0, Math.min(canvasWidth, individual.x));
                individual.y = Math.max(0, Math.min(canvasHeight, individual.y));
                individual.width = Math.max(10, Math.min(60, individual.width));
                individual.height = Math.max(10, Math.min(60, individual.height));
                break;
        }
    }

    return individual;
}

function evolvePopulation(population, mutationRate, fitnessFunction, canvasWidth, canvasHeight) {
    population = evaluateFitness(population, fitnessFunction);
    population.sort((a, b) => b.fitness - a.fitness);
    const topHalf = population.slice(0, Math.floor(population.length / 2));
    const nextGeneration = [];

    while (nextGeneration.length < population.length) {
        const parentA = topHalf[Math.floor(Math.random() * topHalf.length)];
        const parentB = topHalf[Math.floor(Math.random() * topHalf.length)];

        let child = performCrossover(parentA, parentB);
        child = applyMutation(child, mutationRate, canvasWidth, canvasHeight);

        nextGeneration.push(child);
    }

    return nextGeneration;
}

export { 
    initializePopulation, 
    evaluateFitness, 
    performCrossover, 
    applyMutation, 
    evolvePopulation 
};