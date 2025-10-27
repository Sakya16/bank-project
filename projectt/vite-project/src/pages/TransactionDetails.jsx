import axios from "axios";
import { useState } from "react";
import "./TransactionDetails.css";

const TransactionDetails = () => {

  const [input, setInput] = useState("");
  const [accounts, setAccounts] = useState([]);

  // GET all accounts
  const fetchAll = async () => {
    const res = await axios.get("http://localhost:8082/api/accounts");
    setAccounts(res.data);
  };

   // Search by ID
  const searchById = async () => {
    const res = await axios.get(`http://localhost:8082/api/accounts/id/${input}`);
    setAccounts([res.data]);
  };

   // Search by Email
  const searchByEmail = async () => {
    const res = await axios.get(`http://localhost:8082/api/accounts/email/${input}`);
    setAccounts(res.data);
  };

  // Search by Name
  const searchByName = async () => {
    const res = await axios.get(`http://localhost:8082/api/accounts/name/${input}`);
    setAccounts(res.data);
  };

   // DELETE account
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this account?")) return;

    try {
      await axios.delete(`http://localhost:8082/api/accounts/${id}`);
      alert("Account deleted successfully!");

      // Refresh table
      fetchAll();
    } catch (err) {
      alert("Error deleting account!");
    }
  };


  return (
    <div className="transaction-container">

      <h2>Account Search & Transaction</h2>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter ID / Email / Name"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

         <button onClick={searchById}>Search by ID</button>
        <button onClick={searchByEmail}>Search by Email</button>
        <button onClick={searchByName}>Search by Name</button>
        <button onClick={fetchAll}>All Accounts</button>
      </div>

      <table border="1" className="account-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Full Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Type</th>
            <th>Balance (₹)</th>
          </tr>
        </thead>
        <tbody>
          {accounts.map((acc) => (
            <tr key={acc.id}>
              <td>{acc.id}</td>
              <td>{acc.fullName}</td>
              <td>{acc.email}</td>
              <td>{acc.phone}</td>
              <td>{acc.accountType}</td>
              <td>{acc.initialDeposit}</td>
             <td>
                {/*  Delete button */}
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(acc.id)}>
                    
                  Delete

                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
       
    </div>
  );
};

export default TransactionDetails;