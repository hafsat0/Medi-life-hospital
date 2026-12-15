import { useState } from "react";
import AppointmentCard from "./components/AppointmentCard";
function MyAppointments() {
    const [appointments, setAppointments] = useState(() =>
        JSON.parse(localStorage.getItem("appointments") || "[]")
    );
    const handleCancel = (id) =>{
        const updatedAppointments = appointments.filter((appointment) => appointment.id !== id)
        setAppointments(updatedAppointments);

        localStorage.setItem(
            "appointments",
            JSON.stringify(updatedAppointments)
        );
    };
    
    return(
        <div className="min-h-screen bg-gray-50 px-4 py-10 ">
            <h1 className="text-3xl font-bold text-center mb-8">
                My Appointment
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {appointments.length === 0 ?(<p className="text-center text-gray-500">
                    No Appointments booked yet</p>
                    ):(
                        appointments.map((appointment) => (
                            <AppointmentCard key={appointment.id} appointment={appointment} onCancel={handleCancel} />
                        ))
                    )}
            </div>
        </div>
    );
}

export default MyAppointments;