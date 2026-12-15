import './App.css';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Doctors from './doctors';
import BookAppointment from './appointment';
import MyAppointments from './my appointments';
import hospitalLogo from './assets/hospital-logo.jpeg';
import hospitalImage from './assets/image.jpeg';
import Contact from './contact';

function Home() {
  return (
    <div className="flex gap-10 items-center justify-between px-10 py-10 rounded-3xl">
      <section className="w-1/2 space-y-6">
        <h2 className="text-5xl font-bold text-blue-900 mb-6">
          Welcome To MediLife Hospital
        </h2>

        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
          Your health is our priority, we provide quality healthcare services to everyone.
        </p>

        <Link
          to="/doctors"
          className="inline-block bg-blue-700 text-white px-5 py-3 rounded-lg hover:bg-blue-800 font-semibold"
        >
          See Doctors
        </Link>
      </section>
      <div>
        <img
          src={hospitalImage}
          alt="MediLife Hospital"
          className="w-full h-96 object-cover rounded-2xl shadow-xl"
        />
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white">
        <nav className="flex items-center justify-between bg-white shadow-md px-10 py-5 sticky top-0 z-50 ">
          <Link to="/">
            <img
              src={hospitalLogo}
              alt="Hospital logo"
              className="w-40 h-20 object-contain"
            />
          </Link>
          <div className="flex items-center gap-5 font-medium text-gray-600">
            <Link to="/" className="hover:text-gray-400">Home</Link>
            <Link to="/doctors" className="hover:text-gray-400">Doctors</Link>
            <Link to="/book-appointment" className="hover:text-gray-400">Book Appointment</Link>
            <Link to="/my-appointment" className="hover:text-gray-400">My Appointment</Link>            
            <Link to="/contact" className="hover:text-gray-400">contact us</Link>            

          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/book-appointment" element={<BookAppointment />} />
          <Route path="/my-appointment" element={<MyAppointments />} />
          <Route path="/contact" element={<Contact />} />
          
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;

