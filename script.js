const yes = document.getElementById("yes");
const no = document.getElementById("no");

yes.onclick = () => {
  document.querySelector(".card").innerHTML = `
    <h1>Yaaay!! </h1>
    <img 
      src="https://giphy.com/gifs/smile-joy-happiness-JteRtJtdURQcnAxTEz"
      style="width: 220px; border-radius: 15px; margin-top: 15px;"
    >
    <p>You just made my day </p>
  `;
};

no.onmouseenter = () => {
  no.style.transform =
    \`translate(\${Math.random()*200-100}px, \${Math.random()*200-100}px)\`;
};