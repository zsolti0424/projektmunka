// Fülek váltása
document.querySelectorAll('.tab').forEach(tab => {
    tab.onclick = () => {
        document.querySelectorAll('.tab, .section').forEach(el => el.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById(tab.dataset.target).classList.add('active');
    };
});

// Számológép
let expr = '0';
const disp = document.getElementById('display');

function append(val) {
    expr = expr === '0' ? val : expr + val;
    disp.innerText = expr;
}
function clearCalc() { expr = '0'; disp.innerText = expr; }
function del() { expr = expr.length > 1 ? expr.slice(0, -1) : '0'; disp.innerText = expr; }
function calc() {
    try { expr = String(eval(expr)); disp.innerText = expr; } 
    catch { disp.innerText = 'Hiba'; expr = '0'; }
}

// Váltó
const units = {
    length: { m: 1, km: 1000, cm: 0.01 },
    weight: { kg: 1, g: 0.001, lb: 0.453592 }
};

function updateUnits() {
    const cat = document.getElementById('cat').value;
    const keys = Object.keys(units[cat]);
    const opts = keys.map(k => `<option value="${k}">${k}</option>`).join('');
    document.getElementById('u1').innerHTML = opts;
    document.getElementById('u2').innerHTML = opts;
    document.getElementById('u2').selectedIndex = 1;
    convert();
}

function convert() {
    const cat = document.getElementById('cat').value;
    const v = parseFloat(document.getElementById('v1').value) || 0;
    const u1 = document.getElementById('u1').value;
    const u2 = document.getElementById('u2').value;
    
    const base = v * units[cat][u1];
    document.getElementById('v2').value = (base / units[cat][u2]).toFixed(4);
}

updateUnits();