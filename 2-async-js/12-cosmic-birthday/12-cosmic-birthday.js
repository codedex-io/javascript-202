// Cosmic Birthday 🎊
// Codédex

// Declare `apodContainer` globally for both versions of the solution
const apodContainer = document.getElementById("apod-container"); 

/* 
function fetchAPOD(date) {
  const url = `https://science.nasa.gov/wp-json/wp/v2/apod-basic/${date}`;
  
  fetch(url)
    .then((response) => response.json())
    .then((data) => {
      apodContainer.innerHTML = `
        <img id="apod-image" src="${data.hdurl}" alt="${data.title}" width="600">
        <div id="apod-info">
          <h2 id="apod-title">${data.title}</h2>
          <p>${data.explanation}</p>
        </div>
      `;
    })
    .catch((error) => {
      apodContainer.innerHTML = "An error occurred while fetching the APOD data.";
      console.error("Error fetching APOD:", error);
    });
}
*/

// Alternative solution with async/await:
const fetchAPOD = async (date) => {

  const url = `https://science.nasa.gov/wp-json/wp/v2/apod-basic/${date}`;
  const response = await fetch(url);
  
  if (!response.ok) {
    apodContainer.innerHTML = "An error occurred while fetching the APOD data.";
    throw new Error("An error occurred while fetching the APOD data.");
  }
  
  const data = await response.json();
  apodContainer.innerHTML = `
    <img id="apod-image" src="${data.hdurl}" alt="${data.title}" width="600">
    <div id="apod-info">
      <h2 id="apod-title">${data.title}</h2>
      <p>${data.explanation}</p>
    </div>
  `;
};

document
  .getElementById("fetchBtn")
  .addEventListener("click", function () {
    const birthday = document.getElementById("birthday").value;
    const errorMessage = document.getElementById("error-message");

    const minDate = new Date("1995-06-16");

    if (new Date(birthday) < minDate) {
      errorMessage.textContent =
        "Invalid entry: Please enter a date on or after June 16, 1995.";
      apodContainer.innerHTML = "";
    } else {
      errorMessage.textContent = "";
      // NASA's API needs the date as YYMMDD, so 2014-11-06 becomes 141106
      fetchAPOD(birthday.split("-").join("").slice(2));
    }
  });
