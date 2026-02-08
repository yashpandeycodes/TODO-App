import Heading from "./components/Heading";
import Filler from "./components/Filler";
import Todo1 from "./components/Todo1";
import Todo2 from "./components/Todo2";
import "./App.css";
function App(){
  let task=["buy milk","go to college"];
  let date="8/2/26";
return( 
  <center>
    <Heading></Heading>
    <div className="container text-center">
 <Filler></Filler>
  <Todo1 Tasks={task[0]} Dates={date} ></Todo1> 
  <Todo2 Tasks={task[1]} Dates={date} ></Todo2>
</div>
  </center>
);
}
export default App;