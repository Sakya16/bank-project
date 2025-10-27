import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import DepositWithdraw from "./pages/DepositWithdraw";
import HeaderBar from "./pages/HeaderBar";
import Login from './pages/Login';
import NewAccount from "./pages/NewAccount";
import TransactionDetails from "./pages/TransactionDetails";

const App = () => {

  return (
<>
<Router>

<Routes>
  <Route path="/login" element={<Login />}></Route>
  <Route path="/" element={<HeaderBar />}></Route>
  <Route path="/account" element={<NewAccount />}></Route>
  <Route path="/transact" element={<DepositWithdraw />}></Route>
  <Route path="/transaction" element={<TransactionDetails />}></Route>
</Routes>

</Router>


</>
    
    
  );
}

export default App;