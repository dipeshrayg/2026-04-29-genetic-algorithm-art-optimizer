export function createSlider(id, min, max, step, value, labelText) {
    const container = document.createElement('div');
    container.classList.add('control-group');

    const label = document.createElement('label');
    label.setAttribute('for', id);
    label.textContent = labelText;
    container.appendChild(label);

    const slider = document.createElement('input');
    slider.type = 'range';
    slider.id = id;
    slider.min = min;
    slider.max = max;
    slider.step = step;
    slider.value = value;
    container.appendChild(slider);

    const valueDisplay = document.createElement('span');
    valueDisplay.id = `${id}-value`;
    valueDisplay.textContent = `${value}%`;
    container.appendChild(valueDisplay);

    slider.addEventListener('input', () => {
        valueDisplay.textContent = `${slider.value}%`;
    });

    return container;
}

export function createButton(id, text, onClick) {
    const button = document.createElement('button');
    button.id = id;
    button.textContent = text;
    button.addEventListener('click', onClick);
    return button;
}

export function updateUI(mutationRate) {
    const mutationRateDisplay = document.getElementById('mutation-rate-value');
    if (mutationRateDisplay) {
        mutationRateDisplay.textContent = `${Math.round(mutationRate * 100)}%`;
    }
}

export function onFitnessCriteriaChange(callback) {
    const fitnessSelect = document.getElementById('fitness-function');
    if (fitnessSelect) {
        fitnessSelect.addEventListener('change', (event) => {
            callback(event.target.value);
        });
    }
}