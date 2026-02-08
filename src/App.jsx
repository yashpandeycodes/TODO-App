import Heading from "./components/Heading";
import Filler from "./components/Filler";
import Todo1 from "./components/Todo1";
import "./App.css";
function App(){
  let task=["buy milk","go to college"];
  let date=new Date();
  
return( 
  <center>
    <Heading></Heading>
    <div className="container text-center">
 <Filler></Filler>
 {task.length===0 && <h3>No TODO Updated yet</h3>}
  {task.map(item=><Todo1 Tasks={item} Dates={date.toLocaleDateString()} ></Todo1> )}
</div>
  </center>
);
}
export default App;