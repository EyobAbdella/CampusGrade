const form = document.querySelector("#grade-form");
const result = document.querySelector("#result");
const courseList = document.querySelector("#course-list");

function getGrade(score) {
  if (score >= 97) return "A+";
  if (score >= 93) return "A";
  if (score >= 90) return "A-";
  if (score >= 87) return "B+";
  if (score >= 83) return "B";
  if (score >= 80) return "B-";
  if (score >= 77) return "C+";
  if (score >= 73) return "C";
  if (score >= 70) return "C-";
  if (score >= 67) return "D+";
  if (score >= 63) return "D";
  if (score >= 60) return "D-";
  return "F";
}

function addCourseRow() {
  const row = document.createElement("div");
  row.className = "course-row";

  const nameLabel = document.createElement("label");
  nameLabel.append("Course name");
  const nameInput = document.createElement("input");
  nameInput.name = "courseName";
  nameInput.placeholder = "e.g. Web Design";
  nameInput.required = true;
  nameLabel.append(nameInput);

  const scoreLabel = document.createElement("label");
  scoreLabel.append("Score (%)");
  const scoreInput = document.createElement("input");
  scoreInput.name = "score";
  scoreInput.type = "number";
  scoreInput.min = "0";
  scoreInput.max = "100";
  scoreInput.step = "0.01";
  scoreInput.placeholder = "0";
  scoreInput.required = true;
  scoreLabel.append(scoreInput);

  const removeButton = document.createElement("button");
  removeButton.className = "remove-course";
  removeButton.type = "button";
  removeButton.textContent = "Remove";
  removeButton.setAttribute("aria-label", "Remove course");

  row.append(nameLabel, scoreLabel, removeButton);
  courseList.append(row);
  updateRemoveButtons();
}

function updateRemoveButtons() {
  const rows = courseList.querySelectorAll(".course-row");
  rows.forEach((row) => {
    row.querySelector(".remove-course").disabled = rows.length === 1;
  });
}

for (let index = 0; index < 3; index += 1) {
  addCourseRow();
}

document.querySelector("#add-course").addEventListener("click", addCourseRow);

courseList.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  if (!event.target.closest(".remove-course")) return;

  event.target.closest(".course-row").remove();
  updateRemoveButtons();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const courses = Array.from(courseList.querySelectorAll(".course-row"), (row) => ({
    name: row.querySelector('[name="courseName"]').value.trim(),
    score: Number(row.querySelector('[name="score"]').value),
  }));
  const average =
    courses.reduce((total, course) => total + course.score, 0) / courses.length;
  const grade = getGrade(average);

  document.querySelector("#result-name").textContent = data.get("studentName");
  document.querySelector("#result-id").textContent = `ID: ${data.get("studentId")}`;
  document.querySelector("#grade").textContent = grade;
  document.querySelector("#average").textContent = `${average.toFixed(2)}%`;

  const courseResults = document.querySelector("#course-results");
  courseResults.replaceChildren();
  courses.forEach((course) => {
    const item = document.createElement("li");
    const name = document.createElement("span");
    const score = document.createElement("strong");
    name.textContent = course.name;
    score.textContent = `${course.score.toFixed(2)}% · ${getGrade(course.score)}`;
    item.append(name, score);
    courseResults.append(item);
  });

  const status = document.querySelector("#status");
  const passed = average >= 60;
  status.textContent = passed ? "PASS" : "FAIL";
  status.classList.toggle("fail", !passed);
  result.hidden = false;
});

form.addEventListener("reset", () => {
  result.hidden = true;
  setTimeout(() => {
    courseList.replaceChildren();
    for (let index = 0; index < 3; index += 1) {
      addCourseRow();
    }
  }, 0);
});
