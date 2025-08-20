let ratedValue;
const container = document.querySelector(".main-container");
const submit = document.querySelector("button");

const allRates = document.querySelectorAll(".rate");

allRates.forEach((element, index) => {
  element.addEventListener("click", (event) => {
    ratedValue = index + 1;
    allRates.forEach((box) => {
      box.classList.remove("rate-active");
    });
    element.classList.add("rate-active");
  });
});

submit.addEventListener("click", (event) => {
  if (ratedValue == undefined) {
    alert("First rate and then submit!!...");
  } else {
    container.style.alignItems = "center";
    container.style.textAlign = "center";
    container.style.justifyContent = "space-around";
    container.style.gap = "0px";
    container.innerHTML = `
  <div>
        <img src="./images/illustration-thank-you.svg" alt="thank-you" />
      </div>
      <p class="rate-declaration">
        You selected ${ratedValue} out of 5
      </p>
      <h2>Thank you!</h2>
      <p class="thank-you-statement">
        We appreciate you taking the time to give a rating. If you ever need
        more support, don’t hesitate to get in touch!
      </p>
  `;
  }
});
