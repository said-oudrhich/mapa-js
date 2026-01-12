/*
Alumno: Said Oudrhich
Práctica: Mapa interactivo con Leaflet, localStorage y Canvas
*/

// Inicializar mapa
const map = L.map('map').setView([40.4168, -3.7038], 6); // Lat/Lng Madrid

// Capa de mapa
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap'
}).addTo(map);

// Referencias a inputs
const latInput = document.getElementById('lat');
const lngInput = document.getElementById('lng');

// Recuperar ubicaciones desde localStorage
let ubicaciones = JSON.parse(localStorage.getItem('ubicaciones')) || [];

// Dibujar marcadores existentes
ubicaciones.forEach(pos => {
    L.marker([pos.lat, pos.lng]).addTo(map);
});

// Actualizar coordenadas al mover el mouse
map.on('mousemove', e => {
    latInput.value = e.latlng.lat.toFixed(5);
    lngInput.value = e.latlng.lng.toFixed(5);
});

// Guardar ubicación al hacer clic
map.on('click', e => {
    const nuevaPos = { lat: e.latlng.lat, lng: e.latlng.lng };
    ubicaciones.push(nuevaPos);

    // Guardar en localStorage
    localStorage.setItem('ubicaciones', JSON.stringify(ubicaciones));

    // Añadir marcador al mapa
    L.marker([nuevaPos.lat, nuevaPos.lng]).addTo(map);

    // Actualizar gráfico en canvas
    dibujarCanvas();
});

// Dibujar gráfico con Canvas
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

function dibujarCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Ejes
    ctx.beginPath();
    ctx.moveTo(30, 10);
    ctx.lineTo(30, 190);
    ctx.lineTo(390, 190);
    ctx.stroke();

    // Dibujar puntos de ubicaciones
    ubicaciones.forEach((pos, index) => {
        // Normalizar lat/lng para el canvas
        const x = 30 + (pos.lng + 180) * (360 / canvas.width); // simple aproximación
        const y = 190 - (pos.lat + 90) * (180 / canvas.height);
        
        ctx.fillStyle = 'red';
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, 2 * Math.PI);
        ctx.fill();

        ctx.fillStyle = 'black';
        ctx.fillText(index + 1, x + 6, y - 6);
    });
}

// Dibujar inicialmente si hay ubicaciones
if (ubicaciones.length > 0) dibujarCanvas();
