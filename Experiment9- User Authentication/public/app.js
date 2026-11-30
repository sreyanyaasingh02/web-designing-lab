
const API_URL = 'http://localhost:5001/api/auth';

// User Registration
document.getElementById('registerForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;

    const message = document.getElementById('registerMessage');

    try {
        const response = await fetch(`${API_URL}/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, email, password })
        });

        const data = await response.json();
        message.textContent = data.message;

        if (response.ok) {
            document.getElementById('registerForm').reset();
        }
    } catch (error) {
        message.textContent = 'Unable to connect to server.';
    }
});

// User Login
document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    const message = document.getElementById('loginMessage');

    try {
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (response.ok) {
            localStorage.setItem('token', data.token);

            message.textContent = data.message;
            document.getElementById('profileMessage').textContent =
                `You are logged in as ${email}`;

            document.getElementById('profileSection').hidden = false;
            document.getElementById('loginForm').reset();
        } else {
            message.textContent = data.message;
        }
    } catch (error) {
        message.textContent = 'Unable to connect to server.';
    }
});

// User Logout
document.getElementById('logoutButton').addEventListener('click', async () => {
    try {
        await fetch(`${API_URL}/logout`, {
            method: 'POST'
        });
    } catch (error) {
        console.log('Logout request failed.');
    }

    localStorage.removeItem('token');

    document.getElementById('profileSection').hidden = true;
    document.getElementById('loginMessage').textContent =
        'You have logged out successfully.';
});
