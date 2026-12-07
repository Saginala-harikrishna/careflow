let doctors = JSON.parse(localStorage.getItem("careflowDoctors")) || [];

const doctorForm = document.getElementById("doctorForm");
const doctorTableBody = document.getElementById("doctorTableBody");
const searchInput = document.getElementById("searchDoctor");
const specializationFilter = document.getElementById("filterSpecialization");

function saveDoctors() {
    localStorage.setItem("careflowDoctors", JSON.stringify(doctors));
}

function displayDoctors() {
    doctorTableBody.replaceChildren();

    const searchValue = searchInput.value.toLowerCase();
    const selectedSpecialization = specializationFilter.value;

    const filteredDoctors = doctors.filter(doctor => {
        const matchesSearch =
            doctor.name.toLowerCase().includes(searchValue) ||
            doctor.id.toLowerCase().includes(searchValue);

        const matchesSpecialization =
            selectedSpecialization === "" ||
            doctor.specialization === selectedSpecialization;

        return matchesSearch && matchesSpecialization;
    });

    filteredDoctors.forEach(doctor => {
        const row = document.createElement("tr");

        const values = [
            doctor.id,
            doctor.name,
            doctor.specialization,
            doctor.qualification,
            `${doctor.experience} years`,
            doctor.phone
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
            deleteDoctor(doctor.id);
        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        doctorTableBody.appendChild(row);
    });
}

function registerDoctor(event) {
    event.preventDefault();

    const doctor = {
        id: "DOC" + Date.now(),
        name: document.getElementById("doctorName").value.trim(),
        specialization: document.getElementById("specialization").value,
        qualification: document.getElementById("qualification").value,
        experience: Number(document.getElementById("experience").value),
        phone: document.getElementById("phone").value.trim(),
        email: document.getElementById("email").value.trim()
    };

    doctors.push(doctor);

    saveDoctors();
    displayDoctors();

    doctorForm.reset();

    alert("Doctor registered successfully!");
}

function deleteDoctor(id) {
    const confirmed = confirm("Are you sure you want to delete this doctor?");

    if (!confirmed) return;

    doctors = doctors.filter(doctor => doctor.id !== id);

    saveDoctors();
    displayDoctors();
}

doctorForm.addEventListener("submit", registerDoctor);
searchInput.addEventListener("input", displayDoctors);
specializationFilter.addEventListener("change", displayDoctors);

displayDoctors();