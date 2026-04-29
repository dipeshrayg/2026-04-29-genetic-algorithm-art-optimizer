# Genetic Algorithm Art Optimizer

## Overview
The Genetic Algorithm Art Optimizer is an interactive web-based application that uses genetic algorithms to evolve abstract art. Users can set criteria for fitness evaluation, tweak mutation rates, and interact with the evolutionary process in real-time. It is a blend of computational creativity and visual aesthetics, offering an engaging way to explore how algorithms can create unpredictable and unique designs.

## How It Works
The application is built around a genetic algorithm that evolves a population of abstract designs. These designs are represented as individuals with attributes like position, size, and color. Here's how the algorithm works:

1. **Initialization**: A population of random designs is generated.
2. **Fitness Evaluation**: Each individual is evaluated based on user-defined criteria, such as color balance, shape complexity, or symmetry.
3. **Selection**: Individuals with higher fitness scores are selected for reproduction.
4. **Crossover**: Features from parent designs are combined to create offspring.
5. **Mutation**: Random modifications (like position, size, or color changes) are introduced to maintain diversity.
6. **Evolution**: The process is repeated for successive generations, allowing the population to evolve and improve over time.

The evolving designs are visualized in real-time on an HTML Canvas, providing users with instant feedback.

## Controls
The application includes the following user interface components:

- **Mutation Rate Slider**: Adjust the frequency of mutations in the genetic algorithm. Higher rates result in more variability in the population.
- **Fitness Function Dropdown**: Select the criteria for fitness evaluation. Options include:
  - *Color Balance*: Favor individuals with harmonious color schemes.
  - *Shape Complexity*: Favor larger, more complex shapes.
  - *Symmetry*: Favor individuals with more symmetrical dimensions.
- **Pause/Resume Button**: Temporarily stop or resume the evolutionary process.
- **Restart Button**: Clear the current population and start the algorithm from scratch.
- **Save Button**: Download the current canvas as an image file.

## Technical Details
### Tech Stack
The project is built using:
- **HTML** for the structure and layout.
- **CSS** for styling and responsive design.
- **JavaScript** for implementing the genetic algorithm and handling user interactions.
- **Canvas API** for rendering visual designs.
- **Chroma.js** for advanced color manipulation.

### Key Features
1. **Real-Time Rendering**: The evolving designs are displayed on an HTML Canvas, allowing users to see the genetic algorithm in action.
2. **Dynamic Fitness Criteria**: Users can interactively change the fitness function, influencing the direction of evolution.
3. **Population Diversity**: Random mutations ensure that the population maintains a healthy level of diversity.
4. **Customizable Mutation Rates**: Users can control the mutation rate to experiment with algorithm dynamics.

## Safety Notes
This application is purely client-side and does not make any network requests or store user data. There are no security-sensitive operations or risks involved.

## How to Run
1. Clone the repository to your local machine.
2. Open the `index.html` file in any modern web browser.
3. Use the provided controls to interact with the application and experiment with the genetic algorithm.

## Credits
- **Chroma.js**: Used for advanced color manipulation.

## License
This project is open-source and licensed under the MIT license.
