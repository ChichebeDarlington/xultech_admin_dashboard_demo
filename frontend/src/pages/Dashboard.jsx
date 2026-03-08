import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const Dashboard = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState(false);
  const [items, setItems] = useState([
    { id: 1, name: "Product A", price: 1200 },
    { id: 2, name: "Product B", price: 2500 },
  ]);
  const [form, setForm] = useState({ id: null, name: "", price: "" });

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.id) {
      setItems(items.map((item) => (item.id === form.id ? form : item)));
    } else {
      setItems([...items, { ...form, id: Date.now() }]);
    }

    setForm({ id: null, name: "", price: "" });
  };

  const handleEdit = (item) => {
    setForm(item);
  };

  const handleDelete = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  if (!isLoggedIn) {
    return (
      <div className="container vh-100 d-flex justify-content-center align-items-center">
        <div className="card shadow p-4" style={{ width: "400px" }}>
          <h3 className="text-center mb-3">Business Login</h3>
          <form onSubmit={handleLogin}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-control mb-3"
              placeholder="Email"
              required
            />
            <input
              type="password"
              className="form-control mb-3"
              placeholder="Password"
              required
            />
            <button className="btn btn-primary w-100">Login</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid">
      {/* Navbar */}
      <nav className="navbar navbar-dark bg-dark px-4">
        <span className="navbar-brand">Business Dashboard</span>
        <button
          className="btn btn-outline-light btn-sm"
          onClick={() => setIsLoggedIn(false)}
        >
          Logout
        </button>
      </nav>

      <div className="row">
        {/* Sidebar */}
        <div className="col-md-2 bg-light vh-100 p-3 border-end">
          <ul className="nav flex-column">
            <li className="nav-item mb-2">
              <a href="#" className="nav-link active">
                Dashboard
              </a>
            </li>
            <li className="nav-item mb-2">
              <a href="#" className="nav-link">
                Products
              </a>
            </li>
            <li className="nav-item">
              <a href="#" className="nav-link">
                Settings
              </a>
            </li>
          </ul>
        </div>

        {/* Main Content */}
        <div className="col-md-10 p-4">
          <div>
            Welcome! <span className="text-success">{email}</span>
          </div>
          <h4 className="mb-4">Product Management</h4>
          {/* Create / Edit Form */}
          <div className="card shadow-sm mb-4">
            <div className="card-body">
              <form onSubmit={handleSubmit} className="row g-3">
                <div className="col-md-5">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Product Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </div>
                <div className="col-md-5">
                  <input
                    type="number"
                    className="form-control"
                    placeholder="Price"
                    value={form.price}
                    onChange={(e) =>
                      setForm({ ...form, price: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="col-md-2 d-grid">
                  <button className="btn btn-success">
                    {form.id ? "Update" : "Add"}
                  </button>
                </div>
              </form>
            </div>
          </div>
          {/* Data Table */}
          <div className="card shadow-sm">
            <div className="card-body">
              <table className="table table-striped">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Price</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item.id}>
                      <td>{item.name}</td>
                      <td>₦{item.price}</td>
                      <td className="text-end">
                        <button
                          className="btn btn-sm btn-warning me-2"
                          onClick={() => handleEdit(item)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDelete(item.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Dashboard;
