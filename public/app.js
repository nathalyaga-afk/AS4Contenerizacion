const URL_LIST = "https://liststudents-5ga6z6i4nq-uc.a.run.app";
const URL_BY_ID = "https://getstudentbyid-5ga6z6i4nq-uc.a.run.app";
const URL_BY_CODE = "https://getstudentbycode-5ga6z6i4nq-uc.a.run.app";

function renderCards(data) {
  const cards = document.getElementById("cards");
  cards.innerHTML = "";

  const items = Array.isArray(data) ? data : [data];

  items.forEach(item => {
    cards.innerHTML += `
      <div class="card">
        <h3>${item["Name"] ?? "Sin nombre"}</h3>
        <p><strong>ID principal:</strong> ${item["Student ID"] ?? ""}</p>
        <p><strong>ID documento:</strong> ${item.id ?? ""}</p>
        <p><strong>Edad:</strong> ${item["Age"] ?? ""}</p>
        <p><strong>GPA:</strong> ${item["GPA"] ?? ""}</p>
        <p><strong>Major:</strong> ${item["Major"] ?? ""}</p>
        <p><strong>Dominio:</strong> ${item["Interested Domain"] ?? ""}</p>
      </div>
    `;
  });
}

function renderTable(data) {
  const tbody = document.querySelector("#tabla tbody");
  tbody.innerHTML = "";

  const items = Array.isArray(data) ? data : [data];

  items.forEach(item => {
    tbody.innerHTML += `
      <tr>
        <td>${item["Student ID"] ?? ""}</td>
        <td>${item.id ?? ""}</td>
        <td>${item["Name"] ?? ""}</td>
        <td>${item["Gender"] ?? ""}</td>
        <td>${item["Age"] ?? ""}</td>
        <td>${item["GPA"] ?? ""}</td>
        <td>${item["Major"] ?? ""}</td>
        <td>${item["Interested Domain"] ?? ""}</td>
      </tr>
    `;
  });
}

function renderChart(data) {
  const canvas = document.getElementById("chart");
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const items = Array.isArray(data) ? data.slice(0, 10) : [data];
  const barWidth = 50;
  const gap = 20;
  const maxHeight = 200;

  items.forEach((item, index) => {
    const gpa = Number(item["GPA"] || 0);
    const barHeight = (gpa / 4.0) * maxHeight;

    const x = 40 + index * (barWidth + gap);
    const y = 250 - barHeight;

    ctx.fillStyle = "#2563eb";
    ctx.fillRect(x, y, barWidth, barHeight);

    ctx.fillStyle = "#111827";
    ctx.fillText(item["Student ID"] ?? "", x + 8, 270);
    ctx.fillText(gpa.toFixed(1), x + 10, y - 5);
  });
}

async function listarStudents() {
  try {
    const response = await fetch(`${URL_LIST}?limit=20`);
    const data = await response.json();

    if (!response.ok) throw new Error(data.error || "Error al listar");

    renderCards(data);
    renderTable(data);
    renderChart(data);
  } catch (error) {
    alert(error.message);
  }
}

async function buscarPorId() {
  try {
    const studentId = document.getElementById("studentIdInput").value.trim();
    const response = await fetch(`${URL_BY_ID}?studentId=${encodeURIComponent(studentId)}`);
    const data = await response.json();

    if (!response.ok) throw new Error(data.error || "Error en búsqueda por ID");

    renderCards(data);
    renderTable(data);
    renderChart(data);
  } catch (error) {
    alert(error.message);
  }
}

async function buscarPorCodigo() {
  try {
    const codigo = document.getElementById("codigoInput").value.trim();
    const response = await fetch(`${URL_BY_CODE}?codigo=${encodeURIComponent(codigo)}`);
    const data = await response.json();

    if (!response.ok) throw new Error(data.error || "Error en búsqueda por código");

    renderCards(data);
    renderTable(data);
    renderChart(data);
  } catch (error) {
    alert(error.message);
  }
}