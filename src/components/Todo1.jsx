function Todo1(props){
  
return(<div class="row">
    <div className="col-sm-6 t">{props.Tasks}</div>
    <div className="col-sm-4 d">{props.Dates}</div>
    <div className="col-sm-2"><button type="button" className="btn btn-danger" onClick={()=>props.handledelete(props.index)}>Delete</button></div>
  </div>
);
}
export default Todo1;