document.addEventListener('DOMContentLoaded', () => {
    // Autocompleta credenciales
    document.getElementById('username').value = 'admin';
    document.getElementById('password').value = 'admin123';


    document.getElementById('loginForm').addEventListener('submit', async (e) => {
        e.preventDefault();

        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const errorElement = document.getElementById('error-message');

        errorElement.textContent = '';

        try {
            const response = await fetch('http://localhost:3000/usuarios/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    nombre: username,
                    password: password
                })
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Error en el login');
            }

            const data = await response.json();
            window.location.href = 'http://localhost:3000/admin/dashboard';

        } catch (error) {
            console.error('Error:', error);
            errorElement.textContent = error.message;
        }
    });
});