let total = Number(localStorage.getItem("contadorAvaliacoes")) || 0;
total++;
localStorage.setItem("contadorAvaliacoes", total);

document.querySelector("#contador").textContent = total;
document.querySelector("#rotulo").textContent = total === 1 ? "avaliação" : "avaliações";
screen