// converter.js

// Length
function convertLength(source) {
    const mmInput = document.getElementById('conv-mm');
    const inInput = document.getElementById('conv-in');

    if (source === 'mm') {
        const mm = parseFloat(mmInput.value);
        if (!isNaN(mm)) {
            inInput.value = (mm / 25.4).toFixed(4);
        } else {
            inInput.value = '';
        }
    } else if (source === 'in') {
        const inches = parseFloat(inInput.value);
        if (!isNaN(inches)) {
            mmInput.value = (inches * 25.4).toFixed(4);
        } else {
            mmInput.value = '';
        }
    }
}

// Mass
function convertMass(source) {
    const kgInput = document.getElementById('conv-kg');
    const lbsInput = document.getElementById('conv-lbs');

    if (source === 'kg') {
        const kg = parseFloat(kgInput.value);
        if (!isNaN(kg)) {
            lbsInput.value = (kg * 2.20462).toFixed(4);
        } else {
            lbsInput.value = '';
        }
    } else if (source === 'lbs') {
        const lbs = parseFloat(lbsInput.value);
        if (!isNaN(lbs)) {
            kgInput.value = (lbs / 2.20462).toFixed(4);
        } else {
            kgInput.value = '';
        }
    }
}

// Force
function convertForce(source) {
    const nInput = document.getElementById('conv-n');
    const kgfInput = document.getElementById('conv-kgf');

    // 1 kgf = 9.80665 N
    if (source === 'n') {
        const n = parseFloat(nInput.value);
        if (!isNaN(n)) {
            kgfInput.value = (n / 9.80665).toFixed(4);
        } else {
            kgfInput.value = '';
        }
    } else if (source === 'kgf') {
        const kgf = parseFloat(kgfInput.value);
        if (!isNaN(kgf)) {
            nInput.value = (kgf * 9.80665).toFixed(4);
        } else {
            nInput.value = '';
        }
    }
}
