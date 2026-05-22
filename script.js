const introScreen = document.getElementById("introScreen");
const loaderScreen = document.getElementById("loaderScreen");
const messageScreen = document.getElementById("messageScreen");
const memoryScreen = document.getElementById("memoryScreen");

const openBtn = document.getElementById("openBtn");
const messageBox = document.getElementById("messageBox");
const memoryBtn = document.getElementById("memoryBtn");

/* Intro */

setTimeout(() => {

  introScreen.classList.add("hidden");

  loaderScreen.classList.remove("hidden");

}, 2500);

/* Loader */

setTimeout(() => {

  loaderScreen.classList.add("hidden");

  messageScreen.classList.remove("hidden");

}, 5500);

/* Envelope */

openBtn.addEventListener("click", () => {

  openBtn.classList.add("open");

  setTimeout(() => {

    document
      .querySelector(".envelopeContainer")
      .style.display = "none";

    messageBox.classList.remove("hidden");

  }, 1200);

});

/* Open Memories */

memoryBtn.addEventListener("click", () => {

  messageScreen.classList.add("hidden");

  memoryScreen.classList.remove("hidden");

  /* Ending */

  setTimeout(() => {

    document.body.innerHTML = `

    <div style="
      width:100%;
      height:100vh;
      background:black;
      display:flex;
      flex-direction:column;
      justify-content:center;
      align-items:center;
    ">

      <h1 style="
        color:#ffd700;
        font-size:60px;
        text-shadow:0 0 30px gold;
        animation:pulse 2s infinite alternate;
      ">
        Made With Love 💛
      </h1>

      <p style="
        margin-top:20px;
        color:white;
        font-size:24px;
        letter-spacing:4px;
      ">
        Just For You ✨
      </p>
      <button onclick="closesite()" style="
         
        margin-top:40px;
        padding:15px 40px;
        font-size:20px;
        color:black;
        background:gold;
        border:none;
        border-radius:50px;
        cursor:pointer;
        box-shadow:0 0 20px gold;">Exit 💛</button>
    </div>

    `;

  }, 6000);

});

/* Slider */

const images = document.querySelectorAll(".memoryImg");

const next = document.querySelector(".next");
const prev = document.querySelector(".prev");

let current = 0;

function showImage(index){

  images.forEach(img => {
    img.classList.remove("active");
  });

  images[index].classList.add("active");

}

next.addEventListener("click", () => {

  current++;

  if(current >= images.length){
    current = 0;
  }

  showImage(current);

});

prev.addEventListener("click", () => {

  current--;

  if(current < 0){
    current = images.length - 1;
  }

  showImage(current);

});

/* Auto Slide */

setInterval(() => {

  current++;

  if(current >= images.length){
    current = 0;
  }

  showImage(current);

}, 3000);
function closesite(){
  document.body.innerHTML = `

  <div style="
    width:100%;
    height:100vh;
    background:black;">

  </div>
  `;
}
