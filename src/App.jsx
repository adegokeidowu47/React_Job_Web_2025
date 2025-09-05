import { 
  Route, 
  createBrowserRouter, 
  createRoutesFromElements, 
  RouterProvider} from 'react-router-dom';
import Homepage from './pages/Homepage';
import MainLayout from './Layout/MainLayout';
import JobPage from './pages/JobPage';
import NotFoundPage from './pages/NotFoundPage';
import AddJob from './pages/AddJob';

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<MainLayout />}>
      <Route index element={<Homepage />} />
      <Route path='/jobs' element={<JobPage />} />
      <Route path='/*' element={<NotFoundPage/>} />
      <Route path='/addjobs' element={<AddJob />} />
    </Route>
));

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;