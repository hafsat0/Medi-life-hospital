
import { FaWhatsapp, FaInstagram, FaPhone } from "react-icons/fa";

function Contact() {
    return (
        <div className="min-h-screen bg-gray-50 px-6 py-12">

            <h1 className="text-3xl font-bold text-center text-blue-900 mb-4">
                Contact Us
            </h1>

            <p className="text-center text-gray-600 mb-10">
                Connect us through our social platforms.
            </p>

            <div className="max-w-lg mx-auto space-y-6">

                <a
                    href="https://wa.me/+2349135812145"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition"
                >
                    <FaWhatsapp className="text-green-500 text-4xl" />
                    <div>
                        <h2 className="text-xl font-bold text-green-600">
                            WhatsApp
                        </h2>
                        <p className="text-gray-600">
                            Chat with us on WhatsApp
                        </p>
                    </div>
                </a>

                <a
                    href="https://www.instagram.com/hafsatsani.hamza"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition"
                >
                    <FaInstagram className="text-pink-600 text-4xl" />
                    <div>
                        <h2 className="text-xl font-bold text-pink-600">
                            Instagram
                        </h2>
                        <p className="text-gray-600">
                            Follow us on Instagram
                        </p>
                    </div>
                </a>

                <a
                    href="tel:+2349135812145"
                    className="flex items-center gap-4 bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition"
                >
                    <FaPhone className="text-blue-600 text-4xl" />
                    <div>
                        <h2 className="text-xl font-bold text-blue-600">
                            Phone Number
                        </h2>
                        <p className="text-gray-600">
                            Call us directly
                        </p>
                    </div>
                </a>

            </div>
            <footer className=" text-black text-center py-4 mt-10">
                <p className="text-sm">
                    &copy; {new Date().getFullYear()} MediLife Hospital.
                    All Rights Reserved.
                </p>
            </footer>
        </div>
    );
}

export default Contact;
