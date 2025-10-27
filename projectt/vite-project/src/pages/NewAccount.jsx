import axios from "axios";
import { useState } from "react";
import "./NewAccount.css";

const NewAccount = () => {

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    accountType: "Saving",
    initialDeposit: "",
  });

const [isUpdateMode, setIsUpdateMode] = useState(false);


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8082/api/accounts", formData);
      alert("Account created successfully!");
      console.log(res.data);
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        address: "",
        accountType: "Saving",
        initialDeposit: "",
      })
    }
    catch (err) {
      console.error(err);
      alert("Error creating account!");
    }
  };
   //  Load account by ID
  const handleFetch = async () => {
    if (!formData.id) {
      alert("Please enter Account ID to fetch!");
      return;
    }
    try {
      const res = await axios.get(`http://localhost:8082/api/accounts/id/${formData.id}`);
      if (res.data) {
        setFormData(res.data);
        setIsUpdateMode(true);
        alert("Account data loaded successfully!");
      } else {
        alert("Account not found!");
      }
    } catch (err) {
      console.error(err);
      alert("Error fetching account!");
    }
  };

   //  Update existing account
  const handleUpdate = async () => {
    try {
      const res = await axios.put(`http://localhost:8082/api/accounts/${formData.id}`, formData);
      alert("✅ Account updated successfully!");
      console.log(res.data);
      resetForm();
      setIsUpdateMode(false);
    } catch (err) {
      console.error(err);
      alert("❌ Error updating account!");
    }
  };
 const resetForm = () => {
    setFormData({
      id: "",
      fullName: "",
      email: "",
      phone: "",
      address: "",
      accountType: "Saving",
      initialDeposit: "",
    });
  };

  return (
    <div className="new-account-container">
      <h2>{isUpdateMode ? "Update Account" : "Open New Account"}</h2>

{/* Fetch account by ID */}
      <div className="fetch-section">
        <input
          type="text"
          name="id"
          placeholder="Enter Account ID to fetch"
          value={formData.id}
          onChange={handleChange}
        />
        <button type="button" onClick={handleFetch}>Fetch</button>
      </div>

      <form className="new-account-form" onSubmit={handleSubmit}>
         <label>Full Name</label>
        <input
          type="text"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          required
        />
        <label>Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
         <label>Phone Number</label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          required
        />
        <label>Address</label>
        <textarea
          name="address"
          value={formData.address}
          onChange={handleChange}
          required
        ></textarea>

         <label>Account Type</label>
        <select
          name="accountType"
          value={formData.accountType}
          onChange={handleChange}
        >
          <option value="Saving">Saving</option>
          <option value="Current">Current</option>
          <option value="Fixed Deposit">Fixed Deposit</option>
        </select>

        <label>Initial Deposit (₹)</label>
        <input
          type="number"
          name="initialDeposit"
          value={formData.initialDeposit}
          onChange={handleChange}
          required
        />
 {isUpdateMode ? (
          <button type="button" onClick={handleUpdate} className="update-btn">
            Update Account
          </button>
        ) : (

        <button type="submit" className="create-btn">Create Account</button>
        )}
      </form>
    </div>
  );
};

export default NewAccount;