function addTask() {
  let title = document.getElementById("title").value;
  let desc = document.getElementById("desc").value;
  let status = document.getElementById("status").value;
  let error = document.getElementById("error");

  if (title === "" || desc === "") {
    error.innerText = "Please fill all fields!";
    return;
  }

  error.innerText = "";

  let taskList = document.getElementById("taskList");

  let li = document.createElement("li");
  li.innerHTML = title +
  ' <button onclick="deleteTask(this)">Delete</button>';
  taskList.appendChild(li);

  // Clear input
  document.getElementById("title").value = "";
  document.getElementById("desc").value = "";
}

function deleteTask(btn) {
  btn.parentElement.remove();
}