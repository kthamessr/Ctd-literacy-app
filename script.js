const words = ["dog", "cat", "sun", "ball"];
let index = 0;

const stimulus = document.getElementById("stimulus");
const responseButton = document.getElementById("response-button");
const feedback = document.getElementById("feedback");

stimulus.addEventListener("click", () => {
  stimulus.textContent = words[index];
    feedback.textContent = "";
      responseButton.disabled = true;

        // 5-second constant delay
          setTimeout(() => {
              responseButton.disabled = false;
                }, 5000);
                });

                responseButton.addEventListener("click", () => {
                  feedback.textContent = "Nice job!";
                    index = (index + 1) % words.length;
                    });