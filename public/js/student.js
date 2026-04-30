const currentUser = getUser();

if (currentUser.role !== "student") {
  location.href = "/pages/admin.html";
}

qs("studentName").textContent = currentUser.fullName || currentUser.name || "Student";

let studentCourses = [];

async function loadCourses() {
  try {
    const params = new URLSearchParams();

    if (qs("search").value) params.append("search", qs("search").value);
    if (qs("year").value) params.append("year", qs("year").value);
    if (qs("semester").value) params.append("semester", qs("semester").value);

    const data = await api("/courses?" + params.toString());

    studentCourses = data.courses || data || [];

    qs("courseCards").innerHTML = studentCourses.length
      ? studentCourses.map(c => `
        <label class="card cursor-pointer hover:ring-2 hover:ring-sky-500 block">
          <input type="checkbox" value="${c._id}" class="mr-2 selectedCourse">
          <span class="text-emerald-300 font-bold">${c.code}</span>
          <h4 class="text-lg font-black mt-2">${c.title}</h4>
          <p class="text-slate-400 text-sm mt-1">Year ${c.year} • Semester ${c.semester}</p>
          <p class="text-slate-300 text-sm mt-3">${c.description || "No description uploaded."}</p>
        </label>
      `).join("")
      : `<p class="text-slate-400">No units found.</p>`;

  } catch (err) {
    console.error(err);
    qs("courseCards").innerHTML = `<p class="text-red-400">${err.message}</p>`;
  }
}

async function registerSelected() {
  try {
    const selected = [...document.querySelectorAll(".selectedCourse:checked")]
      .map(x => x.value);

    if (!selected.length) {
      alert("Select at least one unit");
      return;
    }

    const sem = qs("semester").value || prompt("Enter semester number: 1 or 2", "1");

    await api("/registrations", {
      method: "POST",
      body: JSON.stringify({
        courses: selected,
        semester: Number(sem),
        academicYear: "2026/2027"
      })
    });

    alert("Courses registered successfully");
    loadRegistrations();

  } catch (err) {
    alert(err.message);
  }
}

async function loadRegistrations() {
  try {
    const regs = await api("/registrations/mine");

    qs("registeredList").innerHTML = regs.length
      ? regs.map(r => `
        <div class="mb-6">
          <h4 class="font-bold text-emerald-300">
            Academic Year ${r.academicYear} • Semester ${r.semester}
          </h4>
          <table class="table mt-3">
            <thead>
              <tr>
                <th>Code</th>
                <th>Title</th>
                <th>Year</th>
                <th>Semester</th>
              </tr>
            </thead>
            <tbody>
              ${r.courses.map(c => `
                <tr>
                  <td>${c.code}</td>
                  <td>${c.title}</td>
                  <td>${c.year}</td>
                  <td>${c.semester}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `).join("")
      : `<p class="text-slate-400">No registrations yet.</p>`;

  } catch (err) {
    console.error(err);
    qs("registeredList").innerHTML = `<p class="text-red-400">${err.message}</p>`;
  }
}

qs("search").addEventListener("input", loadCourses);
qs("year").addEventListener("change", loadCourses);
qs("semester").addEventListener("change", loadCourses);

loadCourses();
loadRegistrations();