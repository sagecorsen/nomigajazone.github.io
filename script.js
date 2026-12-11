function reset() {
    x = 0;
    document.getElementById("count").innerHTML = x;
}

function add() {
    x += 1;
    document.getElementById("count").innerHTML = x;
}

function change() {
    const quotes = [
        'y bueno, nada va a evitar que migajee, pero al menos sirve llevar el conteo, no?',
        'si d amor m muero d amor revivo pinche bola d tibios',
        'YOULL NEVER GET AWAY FROM THE SOUND OF A WOMAN THAT LOVES YOUUUU :(',
        'aburrida pero al menos mi animo no depende de si me responde o no (ahora depende de qué hacer para que me vuelva a hablar',
        'ya ningún kbron t marca pedo a las 3am diciendo k t extraña, ya puro contacto cero y esas mmdas',
        'lo siento amigos, la mera punta del tren ya no aguanta el contacto 0 con ese hombre',
        'si van a misa pidan x mi pa k se m kite lo estupida',
        'Y SI ACLARA TU MENTEEEEE TE QUIERO TANTO K PODRIA SER PACIENTEEEEEE Y SI DECIDES VOLVERRRR, aqui estaré :(',
        'y como último acto de amor voy a mandar a que te roben la moto',
        'ora batallas d farmear aura, cuando hagan una d kn se arrastra para rogar más, m echan un fonazo'
    ];
    const newQuote = quotes[Math.floor(Math.random() * 10)];
    document.getElementById("write").innerHTML = newQuote;
}