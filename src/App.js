import './App.css';
import Side from './Side';
import { createBrowserRouter,RouterProvider } from 'react-router-dom';
import Team from './Team';
import About from './About';
import Car from './Car';
import Car2 from './Car2';
import Car3 from './Car3';
const a =createBrowserRouter([
  {
    path:"/",
    element:<Side/>    
  },
  {
    path:"/about",
    element:<About/>    
  },
  {
    path:"/team",
    element:<Team/>    
  },
  {
    path:"/car",
    element:<Car/>  
  },
  {
    path:"/car2",
    element:<Car2/>  
  },
  {
    path:"/car3",
    element:<Car3/>  
  },
])

function App() {
  return (
    <div className="App">
      <RouterProvider router={a}/>
    </div>
  );
}

export default App;
