import { useEffect, useRef, useState } from "react";

import "./HeaderBar.css";

import { useNavigate } from "react-router-dom";

const HeaderBar = () => {

 const [openMenu, setOpenMenu] = useState(null);
  const menuRef = useRef(null);

  const navigate = useNavigate();


//  Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

   // Toggle dropdown menu
  const toggleDropdown = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };
  
    return (
    <div className="header-container" ref={menuRef}>
      {/* Logo + Personal Business (outside color) */}
      <div className="top-row">
        <img src="../src/assets/bank_pic.png" alt="Logo" className="logo" />
       
          <nav className="top-links">
          {/* Personal dropdown */}
          <div
            className="dropdown-parent">
        <a
              href="#"
              className="dropdown-link"
              onClick={(e) => {
                e.preventDefault();
                toggleDropdown("personal");
              }}
            >
              Personal ▾
            </a>
            
       {openMenu === "personal" && (
              <div className="dropdown-menu">
                <a href="#"  onClick={(e) => {
                  e.preventDefault();
                  navigate("/login");
                  }}
                >
                Login
                </a>
                <a href="#"  onClick={(e) => {
                  e.preventDefault();
                  navigate("/account");
                  }}
                >
                New Account
                </a>
                <a href="#"  onClick={(e) => {
                  e.preventDefault();
                  navigate("/transact");
                  }}
                >
                Deposit/Withdraw 
                </a>
                <a href="#"  onClick={(e) => {
                  e.preventDefault();
                  navigate("/transaction");
                  }}
                >
                Transaction Details
                </a>
              </div>
            )}
          </div>
            {/* Business dropdown */}
          <div
            className="dropdown-parent">
           <a
              href="#"
              className="dropdown-link"
              onClick={(e) => {
                e.preventDefault();
                toggleDropdown("business");
              }}
            >
              Business ▾
            </a>
            
            {openMenu === "business" && (
              <div className="dropdown-menu">
                <a href="/corporate" onClick={() => handleAction("corporate-banking")}>Corporate Banking</a>
                <a href="/loan" onClick={() => handleAction("loans")}>Loans</a>
                <a href="/investment" onClick={() => handleAction("investments")}>Investments</a>
                <a href="/business" onClick={() => handleAction("business-support")}>Business Support</a>
              </div>
            )}
          </div>
      </nav>
      </div>
      

      {/* Orange Bar with Farmer/NRI/Millennium */}
      <div className="orange-bar">
        {/* Indian Flag */}
        <img src="../src/assets/flag_11416322.png" alt="Indian Flag" className="flag" />
        <nav className="menu">
          <a href="#">Generals</a>
          <a href="#">Millenials</a>
          <a href="#">NRI</a>
          <a href="#">Premium Banking</a>
          <a href="#">Professionals</a>
          <a href="#">Womens</a>
          <a href="#">Senior Citizens</a>
          <a href="#">Farmers</a>
        </nav>  
     </div>
 
    </div>
  );
};


export default HeaderBar;