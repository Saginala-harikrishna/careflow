
let patients = JSON.parse(localStorage.getItem("patients")) || [];

const patientForm = document.getElementById("patientForm");
const patientTableBody = document.getElementById("patientTableBody");
const searchPatient = document.getElementById("searchPatient");

function savePatients() {
    localStorage.setItem("patients", JSON.stringify(patients));
}

function displayPatients(data = patients) {
    patientTableBody.innerHTML = "";

    data.forEach(patient => {
        const row = document.createElement("tr");

        const values = [
            patient.id,
            patient.name,
            patient.age,
            patient.gender,
            patient.phone,
            patient.email
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.addEventListener("click", () => {
            deletePatient(patient.id);
        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        patientTableBody.appendChild(row);
    });
}

function registerPatient(event) {
    event.preventDefault();

    const patient = {
        id: "P" + Date.now(),
        name: document.getElementById("patientName").value.trim(),
        age: document.getElementById("patientAge").value,
        gender: document.getElementById("patientGender").value,
        phone: document.getElementById("patientPhone").value,
        email: document.getElementById("patientEmail").value.trim()
    };

    patients.push(patient);

    savePatients();
    displayPatients();

    patientForm.reset();

    alert("Patient registered successfully!");
}

function deletePatient(id) {
    patients = patients.filter(patient => patient.id !== id);

    savePatients();
    displayPatients();
}

function searchPatients() {
    const query = searchPatient.value.toLowerCase();

    const filteredPatients = patients.filter(patient =>
        patient.name.toLowerCase().includes(query) ||
        patient.id.toLowerCase().includes(query)
    );

    displayPatients(filteredPatients);
}

patientForm.addEventListener("submit", registerPatient);
searchPatient.addEventListener("input", searchPatients);

displayPatients();
