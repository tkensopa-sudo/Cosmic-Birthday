const apodContainer = document.getElementById("apod-container");

async function fetchAPOD(date) {
  try { //response อยู่นอก try จะไม่มีตัวรับ error ถ้าดึงข้อมูลไม่ได้จะหยุดทำงานทันที
    const response = await fetch(
      `https://api.nasa.gov/planetary/apod?date=${date}&api_key=DEMO_KEY`
      );
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error ${error}`);
    return null;
  }
}

document.getElementById("fetchBtn").addEventListener("click", async () => {
  const birthday = document.getElementById("birthday").value;
  const errorMessage = document.getElementById("error-message");
  const minDate = new Date("1995-06-16");
  const selectedDate = new Date(birthday);

  if (selectedDate < minDate) {
    errorMessage.textContent = "Invalid entry: Please enter a date on or after June 16, 1995.";
    apodContainer.innerHTML = "";
  } else {
    errorMessage.textContent = "";
    const data = await fetchAPOD(birthday);
    if (data && !data.error) {
      apodContainer.innerHTML = `
        <img id="apod-image" src="${data.url}" alt="${data.title}" width="600">
        <div id="apod-info">
          <h2 id="apod-title">${data.title}</h2>
          <p>${data.explanation}</p>
        </div>
     `;
   } else {
     apodContainer.innerHTML = `<p>Sorry, couldn't fetch data for that date.</p>`;
   } 
  } 
});