import { Route, Routes } from "react-router-dom"
import HomePage from "./pages/HomePage"
import CollectionPage from "./pages/CollectionPage"
import { ToastContainer } from 'react-toastify';
import Navbar from "./components/Navbar";
const App = () => {
  return (
    <div className='w-full bg-gray-950 text-white min-h-screen' >
      <Navbar/>
      <Routes>
        <Route path="/" element={<HomePage/>} />
        <Route path="/collection" element={<CollectionPage/>} />
      </Routes>
      
      <ToastContainer/>
    </div>
  )
}

export default App