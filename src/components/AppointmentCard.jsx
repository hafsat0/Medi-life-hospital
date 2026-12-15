function AppointmentCard({appointment,onCancel}) {
    return (
        <div 
            key={appointment.id}
            className="bg-white shadow-xl rounded-xl p-6 mb-5">
            <h2 className="text-xl font-bold mb-3">
                {appointment.doctor}
            </h2>
    
            <p>patient:{appointment.patientName}</p>
            <p>phone:{appointment.phoneNumber}</p>
            <p>Date:{appointment.appointmentDate}</p>
            <p>Time:{appointment.appointmentTime}</p>
            <button onClick={() =>
                onCancel(appointment.id)} 
                className="bg-red-600 text-white px-4 py-2 rounded-lg mt-4 hover:bg-red-700"
                >
                    cancel Appointment
            </button>
        </div>
    )
}

export default AppointmentCard;





