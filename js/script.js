/* Bai tap 1 */
if (document.getElementById("slider")) {
  const slides = document.querySelector(".slides");
  const images = document.querySelectorAll(".slides img");
  const next = document.querySelector(".next");
  const prev = document.querySelector(".prev");

  let index = 1;
  let isTransitioning = false;

  const firstClone = images[0].cloneNode(true);
  const lastClone = images[images.length - 1].cloneNode(true);

  slides.appendChild(firstClone);
  slides.insertBefore(lastClone, images[0]);

  const allSlides = document.querySelectorAll(".slides img");
  const total = allSlides.length;

  slides.style.transform = `translateX(-100%)`;

  function moveSlide() {
    if (isTransitioning) return;
    isTransitioning = true;

    slides.style.transition = "transform 0.6s ease";
    slides.style.transform = `translateX(-${index * 100}%)`;
  }

  next.onclick = () => {
    index++;
    moveSlide();
  };

  prev.onclick = () => {
    index--;
    moveSlide();
  };

  slides.addEventListener("transitionend", () => {
    slides.style.transition = "none";

    if (index === total - 1) {
      index = 1;
      slides.style.transform = `translateX(-100%)`;
    }

    if (index === 0) {
      index = total - 2;
      slides.style.transform = `translateX(-${index * 100}%)`;
    }

    isTransitioning = false;
  });
}

/* Bai tap 2 */
if (document.getElementById("todo-app")) {
  const input = document.getElementById("todoInput");
  const addBtn = document.getElementById("addBtn");
  const todoList = document.getElementById("todoList");

  let todos = JSON.parse(localStorage.getItem("todos")) || [];

  renderTodos();

  addBtn.onclick = () => {
    const text = input.value.trim();
    if (text === "") return;

    todos.push(text);
    saveAndRender();
    input.value = "";
  };

  function renderTodos() {
    todoList.innerHTML = "";

    todos.forEach((todo, index) => {
      const li = document.createElement("li");
      li.className = "todo-item";

      li.innerHTML = `
      <span>${todo}</span>
      <div>
        <button onclick="editTodo(${index})">Sửa</button>
        <button onclick="deleteTodo(${index})">Xóa</button>
      </div>
    `;

      todoList.appendChild(li);
    });
  }

  function deleteTodo(index) {
    todos.splice(index, 1);
    saveAndRender();
  }

  function editTodo(index) {
    const newTodo = prompt("Sửa công việc:", todos[index]);
    if (newTodo !== null && newTodo.trim() !== "") {
      todos[index] = newTodo.trim();
      saveAndRender();
    }
  }
  function saveAndRender() {
    localStorage.setItem("todos", JSON.stringify(todos));
    renderTodos();
  }
}

/* Bai Tap 3 */
let secretNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

const input = document.getElementById("guessInput");
const button = document.getElementById("guessBtn");
const restartBtn = document.getElementById("restartBtn");
const message = document.getElementById("message");
const attemptsEl = document.getElementById("attempts");
const fireworks = document.querySelector(".fireworks");

// đoán số
button.onclick = handleGuess;

// chơi lại
restartBtn.onclick = restartGame;

function handleGuess() {
  const guess = Number(input.value);

  if (!guess || guess < 1 || guess > 100) {
    message.textContent = "⚠️ Nhập số từ 1 đến 100!";
    return;
  }

  attempts++;
  attemptsEl.textContent = attempts;

  if (guess > secretNumber) {
    message.textContent = "⬇️ Quá cao!";
  } else if (guess < secretNumber) {
    message.textContent = "⬆️ Quá thấp!";
  } else {
    message.textContent = `🎉 Chính xác! Bạn đoán đúng sau ${attempts} lần`;
    showFireworks();
    input.disabled = true;
    button.disabled = true;
    restartBtn.classList.remove("hidden");
  }

  input.value = "";
}

function showFireworks() {
  fireworks.classList.remove("hidden");
}

function restartGame() {
  secretNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;

  attemptsEl.textContent = "0";
  message.textContent = "";
  input.value = "";

  input.disabled = false;
  button.disabled = false;

  restartBtn.classList.add("hidden");
  fireworks.classList.add("hidden");
}
