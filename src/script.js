function displayPoem(response) {
  new Typewriter("#poem", {
    strings: response.data.answer,
    autoStart: true,
    delay: 50,
    cursor: "",
  });
}

function generatePoem(event) {
  event.preventDefault();

  let userInputElement = document.querySelector("#user-input");
  let apiKey = "f18o339a0b4b86f5a773b5031a4d08t4";
  let prompt = `Generate a poem about ${userInputElement.value} in the style of the Holy Bible.`;
  let context =
    "You are a Christian poet who loves to write about the english standard version of the Holy Bible. Your mission is to write a 5 sentence poem using the user input. The poem should be written in the style of the Holy Bible and should be uplifting and inspiring.";
  let apiUrl = `https://api.shecodes.io/ai/v1/generate?prompt=${prompt}&context=${context}&key=${apiKey}`;

  axios.get(apiUrl).then(displayPoem);
}
let poemFormElement = document.querySelector("#poem-generator-form");
poemFormElement.addEventListener("submit", generatePoem);
