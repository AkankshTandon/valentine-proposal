const yes = document.getElementById("yes");
const no = document.getElementById("no");

yes.onclick = () => {
  document.querySelector(".card").innerHTML =
    "<h1>Yaaay!! 💖🥰</h1><p>You made my day ❤️</p>";
};

no.onmouseenter = () => {
  no.style.transform =
    `translate(${Math.random()*200-100}px, ${Math.random()*200-100}px)`;
};