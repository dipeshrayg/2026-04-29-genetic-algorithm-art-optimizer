// Import necessary modules
import { initializePopulation, evaluateFitness, performCrossover, applyMutation, evolvePopulation } from './engine.js';
import { createSlider, createButton, updateUI, onFitnessCriteriaChange } from './ui.js';

document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

// Global variables
let population = [];
let isRunning = true;
let mutationRate = 0.5;
let fitnessFunction = 'color';
let canvasContext;
let animationFrameId;

function initializeApp() {
    const canvas = document.getElementById('art-canvas');
    canvasContext = canvas.getContext('2d');

    // Resize canvas to fit its container
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Handle reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
        cancelAnimationFrame(animationFrameId);
        isRunning = false;
    }

    // Ensure canvas is cleared on initialization
    canvasContext.clearRect(0, 0, canvas.width, canvas.height);

    // Initialize genetic algorithm
    population = initializePopulation(50, canvas.width, canvas.height);

    // Render the initial population
    renderPopulation(population);

    // Set up UI interactions
    setupUIControls();

    // Start the evolutionary process
    startEvolution();
}

function setupUIControls() {
    const mutationRateSlider = document.getElementById('mutation-rate');
    const mutationRateValue = document.getElementById('mutation-rate-value');

    mutationRateSlider.addEventListener('input', (event) => {
        mutationRate = event.target.value / 100;
        mutationRateValue.textContent = `${event.target.value}%`;
    });

    const fitnessSelect = document.getElementById('fitness-function');
    fitnessSelect.addEventListener('change', (event) => {
        fitnessFunction = event.target.value;
        handleUserInput();
    });

    const pauseResumeButton = document.getElementById('pause-resume');
    pauseResumeButton.addEventListener('click', () => {
        if (isRunning) {
            isRunning = false;
            cancelAnimationFrame(animationFrameId);
        } else {
            isRunning = true;
            startEvolution();
        }
        pauseResumeButton.textContent = isRunning ? 'Pause' : 'Resume';
    });

    const restartButton = document.getElementById('restart');
    restartButton.addEventListener('click', () => {
        cancelAnimationFrame(animationFrameId);
        population = initializePopulation(50, canvas.width, canvas.height);
        isRunning = true;
        pauseResumeButton.textContent = 'Pause';
        renderPopulation(population);
        startEvolution();
    });

    const saveButton = document.getElementById('save');
    saveButton.addEventListener('click', () => {
        saveCurrentCanvas();
    });
}

function startEvolution() {
    if (!isRunning) return;

    population = evolvePopulation(population, mutationRate, fitnessFunction, canvasContext.canvas.width, canvasContext.canvas.height);

    renderPopulation(population);

    animationFrameId = requestAnimationFrame(startEvolution);
}

function handleUserInput() {
    // Re-evaluate the population based on new fitness function
    population = evaluateFitness(population, fitnessFunction);
    renderPopulation(population);
}

function renderPopulation(pop) {
    // Ensure canvas has correct dimensions
    if (!canvasContext.canvas.width || !canvasContext.canvas.height) {
        resizeCanvas();
    }

    // Clear the canvas
    canvasContext.clearRect(0, 0, canvasContext.canvas.width, canvasContext.canvas.height);

    // Render each individual in the population
    pop.forEach(individual => {
        canvasContext.beginPath();
        canvasContext.fillStyle = individual.color;
        canvasContext.fillRect(individual.x, individual.y, individual.width, individual.height);
        canvasContext.closePath();
    });
}

function resizeCanvas() {
    const canvas = document.getElementById('art-canvas');
    const canvasWrapper = document.getElementById('canvas-wrapper');

    canvas.width = canvasWrapper.clientWidth;
    canvas.height = canvasWrapper.clientHeight; // Ensure it matches the CSS

    // Re-render population after resizing
    renderPopulation(population);
}

function saveCurrentCanvas() {
    const canvas = document.getElementById('art-canvas');
    const dataURL = canvas.toDataURL('image/png');

    const link = document.createElement('a');
    link.download = 'art-design.png';
    link.href = dataURL;
    link.click();
}