import SignUp from './Pages/SignUp'
import Login from './Pages/Login'
import Home from './Pages/Home'
import ForgotPassword from './Pages/ForgotPassword'
import Layout from './components/Layout'
import './App.css'
import "./index.css"
import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import Users from './Pages/Users'
// import SideBarRouter from './components/SideNavBar'


function App() {

  //   return (
  //     <BrowserRouter>
  //       <Routes>
  //         <Route path="/" element={<Home />} />
  //         <Route path="/signUp" element={<SignUp />} />
  //         <Route path="/login" element={<Login />} />
  //         {/* <Route path="/sideBar" element={<SideBarRouter />} /> */}
  //         <Route path="/forgotPassword" element={<ForgotPassword />} />
  //         <Route path="/users" element={<Users />} />

  //       </Routes>
  //     </BrowserRouter>
  //     // <h1 className='underline'>Hellow</h1>
  //   )
  // }

  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        { 
          path: 'Users',
          element: <Users />,
        },

      ],
    },
    {
      path: 'login',
      element: <Login />,
    },
    {
      path: 'signUp',
      element: <SignUp />,
    },

  ]);

  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <RouterProvider router={router} />
    </React.StrictMode>
  );
}
export default App
