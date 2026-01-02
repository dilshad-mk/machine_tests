let activitiesArray = [];

document.getElementById("Add_activity").addEventListener("click", function () {
  let activities_name = document.getElementById("name").value;
  let time = document.getElementById("time").value;

  if (activities_name === "" || time === "") {
    alert("Please fill all fields");
    return;
  }

  // store activity
  activitiesArray.push({
    name: activities_name,
    minutes: Number(time)
  });

  // UI
  let li = document.createElement("li");
  li.innerText = `${activities_name} - ${time} min`;

  li.addEventListener("click", function () {
    li.classList.toggle("active");
  });

  let ul = document.getElementById("activities");
  ul.appendChild(li);

  document.getElementById("Activity_count").innerText =
    `Total Activities: ${ul.children.length}`;

  // 🔹 Task 8: FILTER (>25 minutes)
  let longActivities = activitiesArray.filter(
    activity => activity.minutes > 25
  );
  console.log("Activities > 25 min:", longActivities);

  // 🔹 Task 9: REDUCE (total time)
  let totalTime = activitiesArray.reduce(
    (sum, activity) => sum + activity.minutes,
    0
  );
  console.log("Total Time Spent:", totalTime, "minutes");

  document.getElementById("name").value = "";
  document.getElementById("time").value = "";
});


// 🔹 Task 10: Show Long Activities button
document.getElementById("showLong").addEventListener("click", function () {
  let longActivities = activitiesArray.filter(
    activity => activity.minutes > 25
  );

  console.log("📌 Long Activities:");
  longActivities.forEach(a => {
    console.log(`${a.name} - ${a.minutes} min`);
  });
});
