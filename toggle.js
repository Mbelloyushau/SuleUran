
            const toggle = document.querySelector('.menu-toggle');
            const navLinks = document.querySelector('nav ul');
            const links = document.querySelectorAll('nav ul li a');

        toggle.addEventListener('click', () => {
            navLinks.classList.toggle('show');
            toggle.textContent = navLinks.classList.contains('show') ? '✖' : '☰';
        });                                         

        links.forEach(link => {
            link.addEventListener('click', () => {
            navLinks.classList.remove('show');
            toggle.textContent = '☰';
        });
        });
  
    