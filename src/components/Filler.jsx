import { useState } from "react";

function Filler({handleclick}){
let [val1,setval1]=useState("");
let [val2,setval2]=useState("");
return( <div className="row">
    <div className="col-sm-6">
      <input type="text" placeholder="Enter text here" id="txt" onChange={(event)=>{setval1(event.target.value)}} value={val1}></input>
    </div>
    <div className="col-sm-4"><input type="date" onChange={(event)=>setval2(event.target.value)} value={val2} /></div>
     <div className="col-sm-2">
      <button type="button" className="btn btn-success" onClick={()=>{handleclick(val1,val2);setval1("");setval2("");}}>Add</button>
     </div>
     </div>
);
}
export default Filler;