/* =========================
   FILE: script.js
========================= */

const text =
"AI Engineer | Web Developer | ML Learner";

let index = 0;

function type(){

  document.querySelector(".typing-text")
  .innerHTML = text.slice(0,index);

  index++;

  if(index <= text.length){

    setTimeout(type,100);

  }

}

type();