import { Link } from "react-router-dom";

function DoctorCard({doctor}) {
    return(
        <div className="bg-white p-6 rounded-xl shadow-xl">

            <h2 className="text-xl font-bold text-blue-900 mb-3">
                {doctor.name}
            </h2>

            <p className="text-blue-700 font-semibold mb-3">
                {doctor.speciality}
            </p>

            <p className="text-gray-600">
                Available Days: {doctor["available days"].join(", ")}
            </p>

        </div>
        
    );
}

export default DoctorCard;