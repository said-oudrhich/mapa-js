/*
Said Oudrhich
Mapa con Leaflet + localStorage + Canvas
*/

var map = L.map('map').setView([40.4168, -3.7038], 6);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap'
}).addTo(map);

var latInput = document.getElementById('lat');
var lngInput = document.getElementById('lng');
var canvas = document.getElementById('canvas');
var ctx = canvas.getContext('2d');

// cargo las ubicaciones guardadas o empiezo con array vacio
var ubicaciones = JSON.parse(localStorage.getItem('ubicaciones')) || [];

// pongo los marcadores que ya habia
for (var i = 0; i < ubicaciones.length; i++) {
    L.marker([ubicaciones[i].lat, ubicaciones[i].lng]).addTo(map);
}

// muestro lat/lng cuando muevo el raton
map.on('mousemove', function(e) {
    latInput.value = e.latlng.lat.toFixed(5);
    lngInput.value = e.latlng.lng.toFixed(5);
});

// al hacer click guardo la posicion
map.on('click', function(e) {
    var pos = {
        lat: e.latlng.lat,
        lng: e.latlng.lng
    };
    ubicaciones.push(pos);
    localStorage.setItem('ubicaciones', JSON.stringify(ubicaciones));
    
    L.marker([pos.lat, pos.lng]).addTo(map);
    dibujarGrafico();
});

function dibujarGrafico() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // dibujo los ejes
    ctx.strokeStyle = '#333';
    ctx.beginPath();
    ctx.moveTo(30, 10);
    ctx.lineTo(30, 180);
    ctx.lineTo(380, 180);
    ctx.stroke();
    
    ctx.fillStyle = '#555';
    ctx.font = '10px Arial';
    ctx.fillText('Lat', 12, 20);
    ctx.fillText('Lng', 365, 175);
    
    // dibujo cada punto
    for (var i = 0; i < ubicaciones.length; i++) {
        var u = ubicaciones[i];
        
        // paso las coordenadas al tamaño del canvas
        var x = 40 + ((u.lng + 180) / 360) * 320;
        var y = 170 - ((u.lat + 90) / 180) * 150;
        
        ctx.fillStyle = 'red';
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();
        
        // numero al lado del punto
        ctx.fillStyle = '#000';
        ctx.fillText((i + 1), x + 7, y - 5);
    }
}

// si ya hay ubicaciones las dibujo
if (ubicaciones.length > 0) {
    dibujarGrafico();
}

// boton para limpiar todo
document.getElementById('btnLimpiar').onclick = function() {
    localStorage.removeItem('ubicaciones');
    location.reload();
};
