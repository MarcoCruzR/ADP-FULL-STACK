const API_URL = 'http://localhost:3000/api/cascos';
const token = localStorage.getItem('token');
const nombre = localStorage.getItem('nombre');
const rol = localStorage.getItem('rol');

const userName = document.getElementById('userName');
const logoutBtn = document.getElementById('logoutBtn');
const addCascoBtn = document.getElementById('addCascoBtn');
const modal = document.getElementById('modalAgregar');
const closeModal = document.querySelector('.close');
const formAgregar = document.getElementById('formAgregar');

if (nombre) {
    userName.textContent = `Bienvenido, ${nombre}`;
}

if (rol !== 'admin') {
    addCascoBtn.style.display = 'none';
}

logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('token');
    localStorage.removeItem('nombre');
    localStorage.removeItem('rol');
    window.location.href = 'login.html';
});

addCascoBtn.addEventListener('click', () => {
    modal.style.display = 'block';
});

closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

formAgregar.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const nuevoCasco = {
        nombre: document.getElementById('nombre').value,
        precio: Number(document.getElementById('precio').value),
        descripcion: document.getElementById('descripcion').value,
        imagen: document.getElementById('imagen').value,
        stock: Number(document.getElementById('stock').value)
    };
    
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(nuevoCasco)
        });
        
        if (response.ok) {
            modal.style.display = 'none';
            formAgregar.reset();
            cargarCascos();
        }
    } catch (error) {
        console.error('Error al agregar casco:', error);
    }
});

async function eliminarCasco(id) {
    if (!confirm('¿Estás seguro de eliminar este casco?')) return;
    
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        if (response.ok) {
            cargarCascos();
        }
    } catch (error) {
        console.error('Error al eliminar casco:', error);
    }
}

async function cargarCascos() {
    try {
        const response = await fetch(API_URL);
        const cascos = await response.json();
        
        const container = document.getElementById('cascos-container');
        container.innerHTML = '';
        
        cascos.forEach(casco => {
            const card = document.createElement('div');
            card.className = 'casco-card';
            
            card.innerHTML = `
                <img src="${casco.imagen}" alt="${casco.nombre}">
                <h3>${casco.nombre}</h3>
                <p>${casco.descripcion}</p>
                <p class="precio">$${casco.precio.toLocaleString()}</p>
                <p class="stock">Stock disponible: ${casco.stock}</p>
                ${(token && rol === 'admin') ? `<button onclick="eliminarCasco('${casco._id}')">ELIMINAR</button>` : ''}
            `;
            
            container.appendChild(card);
        });
    } catch (error) {
        console.error('Error al cargar cascos:', error);
    }
}

cargarCascos();