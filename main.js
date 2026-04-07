// --- App Tab Switching ---
const tabBtns = document.querySelectorAll('.tab-btn');
const appContainers = document.querySelectorAll('.app-container');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active from all
        tabBtns.forEach(b => b.classList.remove('active'));
        appContainers.forEach(c => c.classList.remove('active'));

        // Add to clicked
        btn.classList.add('active');
        const targetId = btn.getAttribute('data-target');
        document.getElementById(targetId).classList.add('active');
    });
});

// --- Task App Logic ---
const taskInput = document.getElementById('task-input');
const addTaskBtn = document.getElementById('add-task');
const taskList = document.getElementById('task-list');

function addTask() {
    const text = taskInput.value.trim();
    if (text === '') return;

    const li = document.createElement('li');
    li.className = 'task-item';
    li.innerHTML = `
        <span>${text}</span>
        <button class="delete-task"><i class="fas fa-trash"></i></button>
    `;

    li.querySelector('.delete-task').addEventListener('click', () => li.remove());
    taskList.appendChild(li);
    taskInput.value = '';
}

addTaskBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});

// --- Calculator Logic ---
const calcScreen = document.getElementById('calc-screen');
const keys = document.querySelectorAll('.key');
let currentInput = '0';
let prevInput = '';
let operator = null;

keys.forEach(key => {
    key.addEventListener('click', () => {
        const val = key.getAttribute('data-val');

        if (val === 'C') {
            currentInput = '0';
            prevInput = '';
            operator = null;
        } else if (val === '=') {
            if (operator && prevInput) {
                currentInput = calculate(prevInput, currentInput, operator);
                operator = null;
                prevInput = '';
            }
        } else if (['+', '-', '*', '/'].includes(val)) {
            operator = val;
            prevInput = currentInput;
            currentInput = '0';
        } else {
            if (currentInput === '0') currentInput = val;
            else currentInput += val;
        }

        calcScreen.innerText = currentInput;
    });
});

function calculate(n1, n2, op) {
    const a = parseFloat(n1);
    const b = parseFloat(n2);
    if (op === '+') return (a + b).toString();
    if (op === '-') return (a - b).toString();
    if (op === '*') return (a * b).toString();
    if (op === '/') return b !== 0 ? (a / b).toString() : 'Error';
    return n2;
}

// --- Code Runner Simulation ---
const runBtn = document.querySelector('.run-btn');
const consoleOutput = document.querySelector('.console-output');

runBtn.addEventListener('click', () => {
    consoleOutput.innerText = '> جاري تشغيل الكود...';
    
    setTimeout(() => {
        consoleOutput.innerText = '> مرحباً أيها الزائر! أنا علي ميثم \n> الكود يعمل بنجاح على سيرفراتنا!';
    }, 1000);
});

// --- WhatsApp Contact ---
// Logic handled by <a> tag with wa.me link

// --- Scroll Animations ---
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    sections.forEach(sec => {
        const top = window.scrollY;
        const offset = sec.offsetTop - 150;
        const height = sec.offsetHeight;

        if (top >= offset && top < offset + height) {
            sec.classList.add('show-animate');
        }
    });
});

console.log('موقع علي ميثم جاهز للعمل!');
