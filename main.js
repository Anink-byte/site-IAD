let pontos = 0;
let tempo = 30; // segundos
let jogo = document.getElementById('jogo');
let pontosEl = document.getElementById('pontos');

function criarGrao() {
  let grao = document.createElement('div');
  grao.className = 'grao';
  grao.style.left = Math.random() * (jogo.clientWidth - 40) + 'px';
  grao.style.top = Math.random() * (jogo.clientHeight - 40) + 'px';

  grao.onclick = function () {
    pontos++;
    pontosEl.textContent = pontos;
    grao.remove();
  };

  jogo.appendChild(grao);

  setTimeout(() => {
    grao.remove();
  }, 2000);
}

function iniciarJogo() {
  let intervalo = setInterval(criarGrao, 800);
  let cronometro = setInterval(() => {
    tempo--;
    if (tempo <= 0) {
      clearInterval(intervalo);
      clearInterval(cronometro);
      alert("Tempo esgotado! Pontuação final: " + pontos);
      jogo.innerHTML = "";
      pontos = 0;
      pontosEl.textContent = pontos;
      tempo = 30;
      setTimeout(iniciarJogo, 1000);
    }
  }, 1000);
}

iniciarJogo();
