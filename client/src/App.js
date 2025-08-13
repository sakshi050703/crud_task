import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import Navbar from './components/Navbar/Navbar';
//import Show from './components/Pages/Show';
import Register from './components/Pages/Register';
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Show from './components/Pages/Show';
import Update from './components/Pages/Update';
import Delete from './components/Pages/Delete';

function App() {
  return (
    <div>
      <Navbar />
      <BrowserRouter>
        <Routes>
          <Route path='/register' element={<Register />} />
          <Route path='/show' element={<Show />} />
          <Route path='/update/:studentID' element={<Update />} />
          <Route path='/delete/:studentID' element={<Delete />} />

        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
