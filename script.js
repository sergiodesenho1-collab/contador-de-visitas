let visitas = localStorage.getItem("visitas");

if (visitas === null) {
  localStorage.setItem("visitas", 1);

  document.getElementById("mensagem").innerHTML = "Muito bem-vindo!";
} else {
  visitas = Number(visitas) + 1;

  localStorage.setItem("visitas", visitas);

  document.getElementById("mensagem").innerHTML =
    "Que bom que você voltou! Esta é sua visita de número " + visitas + ".";
}

function resetarVisitas() {
  localStorage.removeItem("visitas");
  document.getElementById("mensagem").innerHTML = "Bem-vindo novamente!";
}
