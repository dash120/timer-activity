let timers = [];

function addTimer() {
    const secInput = document.getElementById('seconds-input');
    const descInput = document.getElementById('desc-input');
    
    if (!secInput.value) return;

    const newTimer = {
        id: Date.now(),
        initial: parseInt(secInput.value),
        remaining: parseInt(secInput.value),
        description: descInput.value || "Timer",
        status: 'Paused',
        interval: null
    };

    timers.push(newTimer);
    clearForm();
    render();
}

function clearForm() {
    document.getElementById('seconds-input').value = '';
    document.getElementById('desc-input').value = '';
}

function toggleTimer(id) {
    const t = timers.find(timer => timer.id === id);
    if (t.status === 'Playing') {
        clearInterval(t.interval);
        t.status = 'Paused';
    } else {
        if (t.remaining <= 0) return;
        t.status = 'Playing';
        t.interval = setInterval(() => {
            t.remaining--;
            if (t.remaining <= 0) {
                clearInterval(t.interval);
                t.status = 'Finished';
            }
            render();
        }, 1000);
    }
    render();
}

function stopReset(id) {
    const t = timers.find(timer => timer.id === id);
    clearInterval(t.interval);
    t.remaining = t.initial;
    t.status = 'Paused';
    render();
}

function deleteTimer(id) {
    timers = timers.filter(t => t.id !== id);
    render();
}

function format(s) {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function render() {
    const grid = document.getElementById('timer-grid');
    grid.innerHTML = '';

    timers.forEach(t => {
        grid.innerHTML += `
            <div class="timer-tile">
                <div class="display-time">${format(t.remaining)}</div>
                <div class="tile-controls">
                    <button class="icon-btn" onclick="toggleTimer(${t.id})">
                        ${t.status === 'Playing' ? '⏸' : '▶'}
                    </button>
                    <button class="icon-btn" onclick="stopReset(${t.id})">⏹</button>
                    <button class="icon-btn" onclick="deleteTimer(${t.id})">🗑</button>
                </div>
                <div class="tile-desc">${t.description}</div>
                <div class="status-label">Status: ${t.status}</div>
            </div>
        `;
    });
}