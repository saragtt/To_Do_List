const taskContainer = document.querySelector(".task-list");

const message = document.querySelector(".message");

const tasks = [
  {
    userId: 1,
    id: 1,
    title: "Grocery",
    completed: false,
  },
  {
    userId: 1,
    id: 2,
    title: "Study JavaScript",
    completed: false,
  },
  {
    userId: 1,
    id: 3,
    title: "Laundry",
    completed: false,
  },
  {
    userId: 1,
    id: 4,
    title: "Walk the Dog",
    completed: false,
  },
];

for (let i = 0; i < tasks.length; i++) {
  const task = document.createElement("div");

  task.classList.add("task");

  task.innerHTML = `
  <input type="checkbox"
  ${tasks[i].completed ? "checked" : ""}>

  <span class="
  ${tasks[i].completed ? "done" : ""}
  ">

  ${tasks[i].title}

  </span>
  `;

  const checkbox = task.querySelector("input");

  const text = task.querySelector("span");

  checkbox.addEventListener("change", () => {
    text.classList.toggle("done");

    const allCheckboxes = document.querySelectorAll('input[type="checkbox"]');

    let completed = true;

    for (let i = 0; i < allCheckboxes.length; i++) {
      if (!allCheckboxes[i].checked) {
        completed = false;
      }
    }

    if (completed) {
      message.textContent = "🎉 All tasks completed!";
    } else {
      message.textContent = "";
    }
  });

  taskContainer.append(task);
}
