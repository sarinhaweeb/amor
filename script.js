const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");

noBtn.addEventListener("touchstart", moveButton);
noBtn.addEventListener("mouseover", moveButton);

function moveButton(){

  const maxX = window.innerWidth - noBtn.offsetWidth;
  const maxY = window.innerHeight - noBtn.offsetHeight;

  const randomX = Math.floor(Math.random() * maxX);
  const randomY = Math.floor(Math.random() * maxY);

  noBtn.style.position = "fixed";
  noBtn.style.left = randomX + "px";
  noBtn.style.top = randomY + "px";
}

yesBtn.addEventListener("click", () => {

  Swal.fire({
    title: 'EU SABIAAAAA 😭💖',
    text: 'dps de quase 2 semanas, ja tava passando da hr de vc liberar ne amor',
    imageUrl:'https://media.tenor.com/22XL2itieIcAAAAm/happy-cat-chat-bubble.webp',
    imageWidth:250,
    confirmButtonColor:'#ff4d88',
    confirmButtonText:'Aaaaa 💖'
  })

})