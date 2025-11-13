import logo from './logo.svg';
import './App.css';
import LoginPage from './loginpage';
import MainPage from './MainPage';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import BrowseCourses from './browsercourses';
import TeacherSection from './teachersection';
import ViewProfile from './viewprofile';

function App() {
  return (
  <div>
    {/* <LoginPage/>
    <MainPage/> */}
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<LoginPage/>}/>
      <Route path='/mainpage'element={<MainPage/>}/>
      <Route path='/courses' element={<BrowseCourses/>}/>
      <Route path='/teacherprofile' element={<ViewProfile/>}/>
    </Routes>
    </BrowserRouter>
  </div>
  );
}

export default App;
