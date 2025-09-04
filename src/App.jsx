import { 
  Route, 
  createBrowserRouter, 
  createRoutesFromElements, 
  RouterProvider} from 'react-router-dom'
import Navbar from "./components/Navbar";
import Hero from "./components/Hero"
import Homecards from './components/Homecards';
import JobListings from "./components/JobListings";
import ViewAllJobs from "./components/ViewAllJobs";


const router = createBrowserRouter(
  createRoutesFromElements(<Route  element={<h1>Hello world</h1>} />));

const App = () => {
  return (<RouterProvider router={router}/>)

};

export default App;