// calculators.js

function setupRealtimeCalc(inputs, resultBoxId, calcFunction) {
    const resultBox = document.getElementById(resultBoxId);
    
    const calculate = () => {
        let hasError = false;
        let values = [];
        
        inputs.forEach(inputObj => {
            const el = document.getElementById(inputObj.id);
            const val = parseFloat(el.value);
            const errorMsg = el.nextElementSibling;
            
            // Basic validation
            if (el.value === '') {
                hasError = true;
                el.classList.remove('error');
                if(errorMsg && errorMsg.classList.contains('error-text')) errorMsg.textContent = '';
                return;
            }
            
            if (isNaN(val) || (inputObj.min !== undefined && val < inputObj.min)) {
                hasError = true;
                el.classList.add('error');
                if(errorMsg && errorMsg.classList.contains('error-text')) {
                    errorMsg.textContent = inputObj.errorText || 'Invalid input';
                }
            } else {
                el.classList.remove('error');
                if(errorMsg && errorMsg.classList.contains('error-text')) errorMsg.textContent = '';
                values.push(val);
            }
        });
        
        if (hasError || values.length !== inputs.length) {
            resultBox.innerHTML = `Result: --`;
            resultBox.classList.remove('success', 'error-box');
            return;
        }
        
        try {
            const resultHtml = calcFunction(...values);
            resultBox.innerHTML = resultHtml;
            resultBox.classList.add('success');
            resultBox.classList.remove('error-box');
        } catch (e) {
            resultBox.innerHTML = `Error: ${e.message}`;
            resultBox.classList.add('error-box');
            resultBox.classList.remove('success');
        }
    };
    
    inputs.forEach(inputObj => {
        const el = document.getElementById(inputObj.id);
        el.addEventListener('input', calculate);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    // Torque = Force * Distance
    setupRealtimeCalc(
        [
            {id: 'calc-force', min: 0, errorText: 'Force must be \u2265 0'},
            {id: 'calc-distance', min: 0.001, errorText: 'Distance must be > 0'}
        ],
        'res-torque',
        (force, distance) => `Result: <strong>${(force * distance).toFixed(2)}</strong> <span class="unit">Nm</span>`
    );

    // Gear Ratio = T2 / T1
    setupRealtimeCalc(
        [
            {id: 'calc-t1', min: 1, errorText: 'Teeth must be \u2265 1'},
            {id: 'calc-t2', min: 1, errorText: 'Teeth must be \u2265 1'}
        ],
        'res-gear',
        (t1, t2) => `Ratio: <strong>${(t2 / t1).toFixed(2)}</strong> : 1`
    );

    // RPM Calc: RPM = (V * 1000) / (PI * D)
    setupRealtimeCalc(
        [
            {id: 'calc-v', min: 0.1, errorText: 'Speed must be > 0'},
            {id: 'calc-d', min: 0.1, errorText: 'Diameter must be > 0'}
        ],
        'res-rpm',
        (v, d) => `Result: <strong>${Math.round((v * 1000) / (Math.PI * d))}</strong> <span class="unit">RPM</span>`
    );

    // Pressure = Force / Area
    setupRealtimeCalc(
        [
            {id: 'calc-p-force', min: 0, errorText: 'Force must be \u2265 0'},
            {id: 'calc-p-area', min: 0.0001, errorText: 'Area must be > 0'}
        ],
        'res-pressure',
        (force, area) => {
            const pascals = force / area;
            let displayVal = pascals;
            let unit = 'Pa';
            if (pascals > 1000000) {
                displayVal = pascals / 1000000;
                unit = 'MPa';
            } else if (pascals > 1000) {
                displayVal = pascals / 1000;
                unit = 'kPa';
            }
            return `Result: <strong>${displayVal.toFixed(2)}</strong> <span class="unit">${unit}</span>`;
        }
    );
});
