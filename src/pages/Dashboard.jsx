import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

const Dashboard = () => {
  const [services, setServices] = useState([]);
  const [barbers, setBarbers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const servicesRes = await api.get("/services");
        setServices(servicesRes.data);
        const barbersRes = await api.get("/users/barbers");
        setBarbers(barbersRes.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </header>
      <div className="p-8">
        <h2 className="text-xl font-semibold mb-4">Available Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service) => (
            <div key={service.id} className="bg-white p-4 rounded shadow">
              <h3 className="font-bold">{service.name}</h3>
              <p>{service.description}</p>
              <p className="text-green-600">${service.price}</p>
            </div>
          ))}
        </div>
        <h2 className="text-xl font-semibold mt-8 mb-4">Our Barbers</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {barbers.map((barber) => (
            <div key={barber.id} className="bg-white p-4 rounded shadow">
              <h3 className="font-bold">{barber.name}</h3>
              <p>{barber.email}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
