    const button = document.getElementById('toggle-dark-mode');
    const body = document.body;

    button.addEventListener('click', () => {
      body.classList.toggle('dark-mode');
    });
