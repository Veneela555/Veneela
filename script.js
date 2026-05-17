function setLang(lang){

  const telugu = document.querySelectorAll('[data-lang="te"]');
  const english = document.querySelectorAll('[data-lang="en"]');

  if(lang === "te"){

    telugu.forEach(el => {

      // headings & paragraphs should be block
      if(
        el.tagName === "H1" ||
        el.tagName === "H2" ||
        el.tagName === "H3" ||
        el.tagName === "P" ||
        el.tagName === "DIV"
      ){
        el.style.display = "block";
      } else {
        el.style.display = "inline";
      }

    });

    english.forEach(el => {
      el.style.display = "none";
    });

  } else {

    english.forEach(el => {

      if(
        el.tagName === "H1" ||
        el.tagName === "H2" ||
        el.tagName === "H3" ||
        el.tagName === "P" ||
        el.tagName === "DIV"
      ){
        el.style.display = "block";
      } else {
        el.style.display = "inline";
      }

    });

    telugu.forEach(el => {
      el.style.display = "none";
    });

  }

  // Active button
  document.querySelectorAll(".lang-btn").forEach(btn=>{
    btn.classList.remove("active");
  });

  document
    .querySelector(`[data-lang-btn="${lang}"]`)
    .classList.add("active");
}

// Tutorial button
document.addEventListener("DOMContentLoaded", ()=>{

  const tutorialBtn = document.querySelector(".tutorial-action");

  if(tutorialBtn){
    tutorialBtn.addEventListener("click", ()=>{
      setLang("te");
    });
  }

});