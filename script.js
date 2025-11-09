// Create the overlay element
const overlay = document.createElement('div');
overlay.className = 'transition-overlay';
document.body.appendChild(overlay);

document.querySelector('form').addEventListener('submit', e => {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username === 'admin' && password === '123') {
        // Activate the transition
        overlay.classList.add('active');
        
       
        setTimeout(() => {
            window.location.href = 'homepage.html';
        }, 1000); 
    } else {
        alert('Wrong username or password!');
    }
});
