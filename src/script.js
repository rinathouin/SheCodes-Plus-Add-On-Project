function generatePoem(event) {
  event.preventDefault();

  new Typewriter("#poem", {
    strings: ["Flowers are pretty"],
    autoStart: true,
    delay: 110,
    cursor: "|",
  });
}
let poemFormElement = document.querySelector("#poem-generator-form");
poemFormElement.addEventListener("submit", generatePoem);
