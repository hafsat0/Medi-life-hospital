import doctorsData from "./doctors.json";
import DoctorCard from "./components/DoctorCard";
import {link} from "react-router-dom";

function Doctors() {
    return (
        <section className="px-10 py-10">
            <h1 className="text-3xl font-bold text-blue-900 mb-8">Our Doctors</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {doctorsData.map((doctor) => (
                    <DoctorCard key={doctor.id} doctor={doctor} />
                ))}
                
            </div>

             <div className="mt-8">
                <Link
                    to="/book-appointment"
                    className="inline-block bg-blue-700 text-white px-5 py-3 rounded-lg hover:bg-blue-800 font-semibold"
                >
                    Book Appointment
                </Link>
             </div>
        </section>
    );
}

export default Doctors;
