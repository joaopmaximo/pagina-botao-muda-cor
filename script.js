const botaoMudarCor = document.getElementById('botaoMudarCor');
const corpoPagina = document.body;
let alt = true;
let cor = '#1b2b41';

botaoMudarCor.addEventListener('click', () => {
    alt = !alt;
    
    if (alt) {
        cor = '#1b2b41';
    } else {
        cor = '#18331b';
    }

    corpoPagina.style.backgroundColor = cor;
});