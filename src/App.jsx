import Navbar from "./layouts/Navbar";
import Home from "./pages/Home";
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom';
import AddUsers from "./users/AddUsers";
import ViewUser from "./users/ViewUser";
import UpdateUsers from "./users/UpdateUsers";

function App() {
 

  return (
    <div className="">
    <Router>
      <Navbar/>

      <Routes>
        <Route exact path="/" element={<Home/>}></Route>
        <Route exact path="/adduser" element={<AddUsers/>}></Route>
        <Route exact path="/viewuser/:id" element={<ViewUser/>}></Route>
        <Route exact path="/edituser/:id" element={<UpdateUsers/>}></Route>
      </Routes>

    </Router>
    
   </div>
  )
}

export default App
