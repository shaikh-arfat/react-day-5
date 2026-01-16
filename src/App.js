import './App.css';
import {BrowserRouter,Routes,Route} from "react-router-dom";
import About from './Pages/About';
import Blogs from './Pages/Blogs';
import Contact from './Pages/Contact';
import Home from './Pages/Home';
import Login from './Pages/Login';
import NotFound from './Pages/NotFound';
import StudentDelete from './Pages/StudentDelete';
import StudentDetails from './Pages/StudentDetails';
import StudentRegister from './Pages/StudentRegister';
import StudentUpdate from './Pages/StudentUpdate';
import StudentView from './Pages/StudentView';
import Navbar from './Components/Navbar';
// import Footer from './Components/Footer';
import LocationDisplay from './Components/Component';
import Studentview2 from './Pages/Studentview2';
import StudentDetails2 from './Pages/StudentDetails2';






function App() {
  return (
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/About' element={<About/>}/>
      <Route path='/Blogs' element={<Blogs/>}/>
      <Route path='/Contact' element={<Contact/>}/>
      <Route path='/Login' element={<Login/>}/>
      <Route path='/student/register' element={<StudentRegister/>}/>
      <Route path='/student/Delete' element={<StudentDelete/>}/>
      <Route path='/student/Update' element={<StudentUpdate/>}/>
      <Route path='/student/view' element={<StudentView/>}/>
      <Route path='/student/view/:id' element={<StudentDetails/>}/>
      {/* <Route path='/student/view' element={<Studentview2/>}/>
      <Route path='/student/view/:id' element={<studentDetails2/>}/> */}
      <Route path='*' element={<NotFound/>}/>
    </Routes>
    <br/>
    <br/>
    <br/>
    <br/>
    <br/>
    <br/>
    <br/>
    <br/>
     {/* <LocationDisplay/> */}
    {/* <Footer/> */}
    </BrowserRouter>
  );
}

export default App;
