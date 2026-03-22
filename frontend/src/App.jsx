import HomePage from './pages/homePage';
import CreatePage from './pages/createpage';
import NoteDetailPage from './pages/notedetailpage';
import { Routes, Route } from "react-router-dom";
// import toast from 'react-hot-toast';

const App = () => {
  return (
    <div data-theme="forest">
      
        <Routes>    
            <Route path="/" element={<HomePage />} />
                       
                        <Route path="/create" element={<CreatePage />} />
            
            <Route path="/note/:id" element={<NoteDetailPage />} />

          
        </Routes>
    </div>
  )
}

export default App