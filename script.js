const API = "http://localhost:5000/api";

async function submitData(e, type) {
    e.preventDefault(); 
    
    const user = document.getElementById(type === 'login' ? 'l_user' : 's_user').value;
    const pass = document.getElementById(type === 'login' ? 'l_pass' : 's_pass').value;

    const params = new URLSearchParams();
    params.append('username', user);
    params.append('password', pass);

    try {
        const res = await fetch(`${API}/${type}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: params
        });

        const result = await res.text();

        if (res.ok) {
            if (type === 'login' && result === "LOGIN_SUCCESS") {
                window.location.href = "welcome.html";
            } else {
                alert(result);
                if (type === 'signup') window.location.href = "index.html";
            }
        } else {
            alert("Error: " + result);
        }
    } catch (err) {
        alert("Server not found. Check if Node.js is running.");
    }
}

const lForm = document.getElementById('loginForm');
if (lForm) lForm.onsubmit = (e) => submitData(e, 'login');

const sForm = document.getElementById('signupForm');
if (sForm) sForm.onsubmit = (e) => submitData(e, 'signup');