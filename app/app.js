const socket = io("http://localhost:8008");

const form = document.getElementById("form");
const input = document.getElementById("input");
const messages = document.getElementById("messages");
const sumButton = document.getElementById("sumButton");
const totalSumDisplay = document.getElementById("totalSum");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (input.value) {
    socket.emit("message", input.value);
    input.value = "";
  }
});

socket.on("message", (msg) => {
  const item = document.createElement("li");

  item.textContent = msg;
  messages.appendChild(item);

  window.scrollTo(0, document.body.scrollHeight);
});

sumButton.onclick = () => {
  const addValue = document.getElementById("sumInput").value;

  socket.emit("sum", parseInt(addValue));

  addValue = "";
};

socket.on("sum", (value) => {
  totalSumDisplay.innerHTML = value;
});
