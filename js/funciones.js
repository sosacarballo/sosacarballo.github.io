// Sin JavaScript, el formulario también funciona porque los campos no tienen name.
const formulario = document.getElementById('myForm');
if (formulario) {
    formulario.addEventListener('submit', (evento) => {
        evento.preventDefault();
        window.location.assign(formulario.action);
    });
}

for (const boton of document.querySelectorAll('button[aria-controls]')) {
    const lista = document.getElementById(boton.getAttribute('aria-controls'));
    function mostrar(visible) {
        lista.hidden = !visible;
        boton.setAttribute('aria-expanded', String(visible));
    }
    mostrar(lista.id === 'idLista4');
    boton.addEventListener('click', () => mostrar(lista.hidden));
}
