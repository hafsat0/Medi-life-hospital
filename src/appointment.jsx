
import { useState } from "react";
import { useLocation } from "react-router-dom";
import doctorsData from "./doctors.json";

function createAppointmentId() {
    return Date.now();
}

function BookAppointment() {

    const location = useLocation();

    const [selectedDoctorId, setSelectedDoctorId] = useState(
        location.state?.doctor?.id || ""
    );

    const [patientName, setPatientName] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [appointmentDate, setAppointmentDate] = useState("");
    const [appointmentTime, setAppointmentTime] = useState("");

    const selectedDoctor = doctorsData.find(
        (doctor) => doctor.id === Number(selectedDoctorId)
    );

    const today = new Date();

    const minimumDate = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!selectedDoctor) {
            alert("Please select a doctor.");
            return;
        }

        const selectedDay = new Date(
            appointmentDate + "T00:00:00"
        ).toLocaleDateString("en-US", { weekday: "short" });

        if (!selectedDoctor["available days"].includes(selectedDay)) {
            alert(
                "This doctor is not available on " +
                selectedDay +
                ". Please choose one of the available days."
            );
            return;
        }

        if (appointmentTime < "08:00" || appointmentTime > "18:00") {
            alert("Please select a time between 8:00 AM and 6:00 PM.");
            return;
        }

        // Allow appointments on the hour only
        if (appointmentTime.split(":")[1] !== "00") {
            alert(
                "Please select appointments on the hour only (e.g. 10:00 AM, 11:00 AM)."
            );
            return;
        }

        const existingAppointments = JSON.parse(
            localStorage.getItem("appointments") || "[]"
        );

        // Convert the new appointment time into minutes
        const newTimeInMinutes =
            Number(appointmentTime.split(":")[0]) * 60 +
            Number(appointmentTime.split(":")[1]);

        // Check for an existing appointment with the same doctor
        // on the same date within 60 minutes
        const hasTimeConflict = existingAppointments.some(
            (appointment) => {

                if (
                    appointment.doctor !== selectedDoctor.name ||
                    appointment.appointmentDate !== appointmentDate
                ) {
                    return false;
                }

                const [hours, minutes] =
                    appointment.appointmentTime.split(":");

                const existingTimeInMinutes =
                    Number(hours) * 60 + Number(minutes);

                const timeDifference = Math.abs(
                    newTimeInMinutes - existingTimeInMinutes
                );

                return timeDifference < 60;
            }
        );

        if (hasTimeConflict) {
            alert(
                "Sorry, this doctor already has an appointment at this time. Please choose another hour."
            );
            return;
        }

        // Create a new appointment
        const newAppointment = {
            id: createAppointmentId(),
            doctor: selectedDoctor.name,
            patientName,
            phoneNumber,
            appointmentDate,
            appointmentTime
        };

        existingAppointments.push(newAppointment);

        // Save appointments to LocalStorage
        localStorage.setItem(
            "appointments",
            JSON.stringify(existingAppointments)
        );

        alert("Appointment booked successfully!");

        // Clear the form
        setPatientName("");
        setPhoneNumber("");
        setAppointmentDate("");
        setAppointmentTime("");
    };

    return (
        <div className="min-h-screen bg-gray-50 px-4 py-10">

            <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
                BOOK AN APPOINTMENT
            </h1>

            <form
                className="bg-white shadow-lg rounded-xl p-6 max-w-lg w-full mx-auto"
                onSubmit={handleSubmit}
            >

                <label className="block font-medium mb-2 text-gray-700">
                    Select a Doctor
                </label>

                <select
                    value={selectedDoctorId}
                    onChange={(e) => setSelectedDoctorId(e.target.value)}
                    required
                    className="w-full border border-gray-300 rounded-lg p-3 mb-4"
                >
                    <option value="">Select a doctor</option>

                    {doctorsData.map((doctor) => (
                        <option key={doctor.id} value={doctor.id}>
                            {doctor.name}
                        </option>
                    ))}
                </select>

                {selectedDoctor && (
                    <div className="bg-blue-50 p-4 rounded-lg mb-4">

                        <h2 className="font-bold text-blue-900 mb-2">
                            {selectedDoctor.name}
                        </h2>

                        <p className="text-gray-700 mb-2">
                            Specialty: {selectedDoctor.speciality}
                        </p>

                        <p className="text-gray-700 mb-2">
                            Available Days: {selectedDoctor["available days"].join(", ")}
                        </p>

                        <p className="text-gray-700">
                            Available Time: 8:00 AM - 6:00 PM
                        </p>

                    </div>
                )}

                <label className="block font-medium mb-2 text-gray-700">
                    Patient's Name
                </label>

                <input
                    type="text"
                    placeholder="Enter patient's name"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    required
                    className="w-full border border-gray-300 rounded-lg p-3 mb-4"
                />

                <label className="block font-medium mb-2 text-gray-700">
                    Patient's Phone Number
                </label>

                <input
                    type="tel"
                    placeholder="Enter phone number"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    required
                    className="w-full border border-gray-300 rounded-lg p-3 mb-4"
                />

                <label className="block font-medium mb-2 text-gray-700">
                    Appointment Date
                </label>

                <input
                    type="date"
                    min={minimumDate}
                    value={appointmentDate}
                    onChange={(e) => setAppointmentDate(e.target.value)}
                    required
                    className="w-full border border-gray-300 rounded-lg p-3 mb-4"
                />

                <label className="block font-medium mb-2 text-gray-700">
                    Appointment Time (8 AM - 6 PM)
                </label>

                <input
                    type="time"
                    min="08:00"
                    max="18:00"
                    step="3600"
                    value={appointmentTime}
                    onChange={(e) => setAppointmentTime(e.target.value)}
                    required
                    className="w-full border border-gray-300 rounded-lg p-3 mb-4"
                />

                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 font-semibold"
                >
                    Confirm Appointment
                </button>

            </form>
        </div>
    );
}

export default BookAppointment;

