// Jokebook 🃏
// Codédex

const jokeContainer = document.getElementById("jokeContainer");
const getJokeBtn = document.getElementById("getJokeBtn");

function fetchJoke() {
  fetch("https://v2.jokeapi.dev/joke/Programming,Pun?safe-mode&blacklistFlags=nsfw,religious,political,racist,sexist,explicit&type=twopart")
    .then((response) => {
      return response.json();
    })
    .then((data) => {
      const joke = `<p>${data.setup}</p><p>${data.delivery}</p>`;
      jokeContainer.innerHTML = joke;
    })
    .catch((error) => {
      console.error("Error fetching joke:", error.message);
      jokeContainer.innerHTML =
        "<p>Failed to fetch joke. Please try again later.</p>";
    });
}

getJokeBtn.addEventListener("click", fetchJoke);
