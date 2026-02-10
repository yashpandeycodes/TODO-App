import Heading from "./components/Heading";
import Filler from "./components/Filler";
import Todo1 from "./components/Todo1";
import "./App.css";
import { useState } from "react";
function App(){
  let [task,settask]=useState([]);
 const handleclick=(val1,val2)=>{
     settask([...task,{date:val2,todo:val1}]);
  }
  const handledelete=(indexx)=>{
    let arr=task.filter((_,index)=>(index)!=(indexx));
    settask(arr);
  }
  
return( 
  <center>
    <Heading></Heading>
    <div className="container text-center">
 <Filler handleclick={handleclick}></Filler>
 {task.length===0 && <h3>No TODO Updated yet</h3>}
  {task.length!=0 && task.map((item,index)=><Todo1 Tasks={item.todo} Dates={item.date} index={index} handledelete={handledelete}></Todo1> )}
</div>
  </center>
);
}
export default App;