let state = {
  title: "Upgrade Stage 0 TODO",
  desc: "Make it more interactive and visually appealing by adding features like edit mode, priority indicators, and status updates.",
  priority: "High",
  status: "Pending",
  // ✅ UPDATED DATE
  due: new Date("2026-04-18T10:00:00"),
};

const el = (id) => document.getElementById(id);

function render() {
  el("title").textContent = state.title;
  el("desc").textContent = state.desc;
  el("status").textContent = state.status;

  el("statusControl").value = state.status;
  el("checkbox").checked = state.status === "Done";

  el("card").className = "priority-" + state.priority.toLowerCase();
  el("title").classList.toggle("completed", state.status === "Done");

  el("priorityIndicator").textContent = state.priority;

  const due = state.due;
  el("dueDate").textContent = `Due ${due.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  })}`;

  el("dueDate").setAttribute("datetime", due.toISOString());
}
function updateTime() {
  if (state.status === "Done") {
    el("timeRemaining").textContent = "Completed";
    el("overdue").classList.add("hidden");
    return;
  }

  const diff = state.due - new Date();

  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (diff < 0) {
    el("timeRemaining").textContent = `Overdue by ${Math.abs(hours)} hours`;
    el("overdue").classList.remove("hidden");
  } else {
    el("overdue").classList.add("hidden");

    if (minutes < 60) {
      el("timeRemaining").textContent = `Due in ${minutes} minutes`;
    } else if (hours < 24) {
      el("timeRemaining").textContent = `Due in ${hours} hours`;
    } else {
      el("timeRemaining").textContent = `Due in ${days} days`;
    }
  }
}

setInterval(updateTime, 60000);
updateTime();

/* Checkbox sync */
el("checkbox").onchange = () => {
  state.status = el("checkbox").checked ? "Done" : "Pending";
  render();
};

/* Edit mode */
el("editBtn").onclick = () => {
  el("viewMode").classList.add("hidden");
  el("editMode").classList.add("active");

  el("editTitle").value = state.title;
  el("editDesc").value = state.desc;
  el("editPriority").value = state.priority;
  el("statusControl").value = state.status;
  el("editDate").value = state.due.toISOString().slice(0, 16);
};

el("saveBtn").onclick = () => {
  state.title = el("editTitle").value;
  state.desc = el("editDesc").value;
  state.priority = el("editPriority").value;
  state.status = el("statusControl").value;
  state.due = new Date(el("editDate").value);

  el("editMode").classList.remove("active");
  el("viewMode").classList.remove("hidden");

  render();
};

el("cancelBtn").onclick = () => {
  el("editMode").classList.remove("active");
  el("viewMode").classList.remove("hidden");
};

let expanded = false;
el("expandBtn").onclick = () => {
  expanded = !expanded;
  el("descContainer").classList.toggle("collapsed", !expanded);
  el("expandBtn").setAttribute("aria-expanded", expanded);
  el("expandBtn").textContent = expanded ? "Collapse" : "Expand";
};

render();
