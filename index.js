let inp = document.getElementById("search");
let sendbtn = document.getElementById("btn");
let con = document.querySelector(".innerCon");

function clickHandler() {
  let msg = inp.value;

  let taskDiv = document.createElement("div");

  let para = document.createElement("span");
  para.innerText = msg;

  // EDIT INPUT (hidden initially)
  let editInput = document.createElement("input");
  editInput.style.display = "none";

  // SAVE BUTTON (hidden initially)
  let saveBtn = document.createElement("button");
  saveBtn.innerText = "Save";
  saveBtn.style.display = "none";

  // DELETE BUTTON
  let delBtn = document.createElement("button");
  delBtn.innerText = "Delete";

  delBtn.addEventListener("click", function () {
    taskDiv.remove();
  });

  // EDIT BUTTON
  let editBtn = document.createElement("button");
  editBtn.innerText = "Edit";

  editBtn.addEventListener("click", function () {
    editInput.value = para.innerText;
    para.style.display = "none";
    editInput.style.display = "inline";
    saveBtn.style.display = "inline";
  });

  // SAVE BUTTON FUNCTION
  saveBtn.addEventListener("click", function () {
    para.innerText = editInput.value;

    para.style.display = "inline";
    editInput.style.display = "none";
    saveBtn.style.display = "none";
  });

  // append elements
  taskDiv.appendChild(para);
  taskDiv.appendChild(editInput);
  taskDiv.appendChild(saveBtn);
  taskDiv.appendChild(editBtn);
  taskDiv.appendChild(delBtn);

  con.appendChild(taskDiv);

  inp.value = "";
}

sendbtn.addEventListener("click", clickHandler);

inp.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    clickHandler();
  }
});