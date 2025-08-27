

import './App.css'
import Header from './components/Header';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import History from './pages/History';
import PageNotFound from './pages/PageNotFound';
import UserForm from './pages/UserForm';
import ResumeGenerator from './pages/ResumeGenerator';
import { Route,Routes } from 'react-router-dom';

function App() {
  

  return (
    <>
      <Header/>
      <Routes>
        <Route path = '/' element= {<LandingPage/>} />
        <Route path = '/resume' element= {<ResumeGenerator/>} />
        <Route path = '/form' element= {<UserForm/>} />
        <Route path = '/history' element= {<History/>} />
        <Route path = '/*' element= {<PageNotFound/>} />
        
      </Routes>
      <Footer/>
      
    </>
  )
}

export default App
