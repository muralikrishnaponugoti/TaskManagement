import './App.css';
import { createBrowserRouter,RouterProvider} from 'react-router-dom';
import { useTaskContext } from './Context/taskContext';
import NavBar from './Components/navBar.js';
import LoginUser from './pages/loginPage.js';
import HomePage from './pages/homePage.js';
import SignUp from './pages/signUpPage.js';
import CreateTask from './pages/creationPage.js';
import Modify from './pages/modifyPage.js';
import ProtectedRout from './protectedRoute.js';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  const {isUserLogedIn}=useTaskContext();
  const router=createBrowserRouter([
    {path:'/',element:<NavBar/>,
      children:[
        {path:'login',element:<LoginUser/>},
        {path:'signUp',element:<SignUp/>},
        {path:'home',element:<ProtectedRout><HomePage/></ProtectedRout>},
        {path:'modify/:taskId',element:<ProtectedRout><Modify/></ProtectedRout>},
        {path:'createTask',element:<ProtectedRout><CreateTask/></ProtectedRout>}
      ]
    }
  ])
  return (
    <>
      <RouterProvider router={router}/>
    </>
  );
}

export default App;
