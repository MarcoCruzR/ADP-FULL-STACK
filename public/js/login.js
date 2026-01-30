const loginForm = document.getElementById('loginForm');
const mensaje = document.getElementById('mensaje');

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    try {
        const response = await fetch('http://localhost:3000/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            localStorage.setItem('token', data.token);
            localStorage.setItem('nombre', data.nombre);
            localStorage.setItem('rol', data.rol);
            mensaje.style.color = '#00ff41';
            mensaje.textContent = 'Login exitoso. Redirigiendo...';
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);
        } else {
            mensaje.style.color = '#ff0000';
            mensaje.textContent = data.mensaje || 'Error al iniciar sesión';
        }
    } catch (error) {
        mensaje.style.color = '#ff0000';
        mensaje.textContent = 'Error de conexión';
    }
});