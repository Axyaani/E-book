import { useEffect, useState } from "react";
import axios from "axios";
import Header from "../Components/Header";
import Footer from "../Components/Footer";

export default function Home() {
  const [Data, setData] = useState([]);

  const handleData = () => {
    axios.get("http://localhost:3000/read/books").then((res) => {
      setData(res.data);
    });
  };

  useEffect(() => {
    handleData();
  }, []);

  return (
     <div>
         <Header/>
         <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-50 via-white to-purple-50 text-gray-800">
      {/* HERO */}
      <section className="max-w-7xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
        {/* Text */}
        <div>
          <span className="inline-block text-xs font-semibold tracking-wider uppercase bg-indigo-600 text-white px-3 py-1 rounded-full">
            <i className="fa-solid fa-book mr-1"></i> E-Books Library
          </span>
          <h1 className="mt-4 text-4xl md:text-5xl font-extrabold leading-tight text-gray-900">
            Read Smarter.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
              Anytime, Anywhere.
            </span>
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Hand-picked titles across programming, business, and creativity.
            Instant access on all your devices.
          </p>

          {/* Quick highlights */}
          <div className="mt-6 grid grid-cols-3 gap-3">
            <div className="rounded-2xl bg-white/80 backdrop-blur border p-4 text-center shadow-sm">
              <i className="fa-solid fa-book-open text-indigo-600 text-xl mb-1"></i>
              <div className="text-2xl font-extrabold text-indigo-700">12k+</div>
              <div className="text-xs text-gray-500">Titles</div>
            </div>
            <div className="rounded-2xl bg-white/80 backdrop-blur border p-4 text-center shadow-sm">
              <i className="fa-solid fa-star text-yellow-500 text-xl mb-1"></i>
              <div className="text-2xl font-extrabold text-indigo-700">4.8</div>
              <div className="text-xs text-gray-500">Avg Rating</div>
            </div>
            <div className="rounded-2xl bg-white/80 backdrop-blur border p-4 text-center shadow-sm">
              <i className="fa-solid fa-clock text-indigo-600 text-xl mb-1"></i>
              <div className="text-2xl font-extrabold text-indigo-700">24/7</div>
              <div className="text-xs text-gray-500">Access</div>
            </div>
          </div>
        </div>

        {/* Image */}
        <div className="relative">
          <img
            src="https://images.pexels.com/photos/46274/pexels-photo-46274.jpeg?auto=compress&cs=tinysrgb&w=1000"
            alt="Stack of books"
            className="w-full rounded-3xl shadow-2xl border border-white/60"
          />
          {/* floating info card */}
          <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-lg px-5 py-4 border w-[260px]">
            <div className="text-xs text-gray-500">Trending this week</div>
            <div className="font-semibold text-gray-900 truncate">
              “The Art of Coding”
            </div>
            <div className="text-xs text-gray-500">
              <i className="fa-solid fa-tag mr-1"></i> Programming
            </div>
          </div>
        </div>
      </section>

      {/* BOOK LIST */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        <h2 className="text-2xl font-bold text-center mb-8">
          <i className="fa-solid fa-fire-flame-curved mr-2 text-red-500"></i>
          Featured Books
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Data.map((item) => (
            <div
              key={item._id || item.id}
              className="rounded-2xl bg-white/90 backdrop-blur border p-5 shadow hover:shadow-xl transition"
            >
              <div>
                <p className="text-sm text-gray-500">
                  <i className="fa-solid fa-book mr-1 text-indigo-600"></i> Book Name
                </p>
                <h3 className="text-lg font-semibold">{item.name}</h3>
              </div>
              <div>
                <p className="text-sm text-gray-500">
                  <i className="fa-solid fa-user mr-1 text-indigo-600"></i> Author
                </p>
                <p className="font-medium">{item.author}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">
                  <i className="fa-solid fa-tag mr-1 text-indigo-600"></i> Category
                </p>
                <p className="font-medium">{item.category}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">
                  <i className="fa-solid fa-dollar-sign mr-1 text-indigo-600"></i> Price
                </p>
                <p className="font-bold text-gray-900">${item.price}</p>
              </div>
            </div>
          ))}


    </div>
      </section>
    </div>
    <Footer/>
     </div>
   
  );
}