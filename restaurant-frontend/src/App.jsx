import { useEffect, useState } from "react";
import "./index.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [restaurants, setRestaurants] = useState([]);
  const [menus, setMenus] = useState([]);

  useEffect(() => {
    if (isLoggedIn) {
      fetch("http://127.0.0.1:8000/api/restaurants/")
        .then(res => res.json())
        .then(data => setRestaurants(data));

      fetch("http://127.0.0.1:8000/api/menu/")
        .then(res => res.json())
        .then(data => setMenus(data));
    }
  }, [isLoggedIn]);

  const handleLogin = () => {
    fetch("http://127.0.0.1:8000/api/login/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) setIsLoggedIn(true);
        else alert("Invalid login");
      });
  };

  // 🔐 LOGIN PAGE
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-400 to-red-500 px-4">
        
        <div className="w-full max-w-sm bg-white/20 backdrop-blur-lg p-6 sm:p-8 rounded-2xl shadow-xl border border-white/30">
          
          <h2 className="text-2xl font-bold text-white text-center mb-6">
            🍽️ Food Login
          </h2>

          <input
            type="text"
            placeholder="Username"
            className="w-full mb-3 p-3 rounded bg-white/80 focus:outline-none"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full mb-4 p-3 rounded bg-white/80 focus:outline-none"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            onClick={handleLogin}
            className="w-full bg-white text-red-500 font-semibold p-3 rounded hover:bg-gray-100 transition cursor-pointer"
          >
            Login
          </button>

        </div>
      </div>
    );
  }

  // 🍔 MAIN UI
  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <div className="bg-white shadow-md px-4 sm:px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl sm:text-2xl font-bold text-orange-500">
          🍴 Food Explorer
        </h1>

        <button
          onClick={() => setIsLoggedIn(false)}
          className="bg-red-500 text-white px-3 py-1.5 rounded-lg text-sm sm:text-base hover:bg-red-600 cursor-pointer "
        >
          Logout
        </button>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-6">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {restaurants.map((restaurant) => (
            <div
              key={restaurant.id}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl hover:scale-[1.02] transition duration-300"
            >

              {/* Image */}
              <div className="relative">
               <img
                 src={restaurant.image || "https://via.placeholder.com/300"}
                 alt={restaurant.name}
                 className="h-36 sm:h-40 w-full object-cover"
               />

                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <h2 className="text-white text-lg sm:text-xl font-bold text-center px-2">
                    {restaurant.name}
                  </h2>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 sm:p-5">
                <p className="text-gray-500 text-sm mb-3">
                  📍 {restaurant.location}
                </p>

                <h3 className="font-semibold mb-2 text-gray-700">
                  Menu
                </h3>

                <ul className="space-y-2 max-h-40 overflow-y-auto pr-1 scrollbar-hide">
                  {menus
                    .filter(m => m.restaurant === restaurant.id)
                    .map(m => (
                      <li
                        key={m.id}
                        className="flex justify-between bg-gray-50 px-3 py-2 rounded-lg text-sm"
                      >
                        <span>{m.item_name}</span>
                        <span className="text-green-600 font-medium">
                          ₹{m.price}
                        </span>
                      </li>
                    ))}
                </ul>
              </div>

            </div>
          ))}

        </div>
      </div>
    </div>
  );
}

export default App;