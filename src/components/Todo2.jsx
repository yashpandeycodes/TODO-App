function Todo2(props){
   
 return(<div className="row">

    <div className="col-sm-6 t">{props.Tasks}</div>
    <div className="col-sm-4 d">{props.Dates}</div>
    <div className="col-sm-2"> <button type="button" className="btn btn-danger">Delete</button>
    </div>
  </div>
 );
}
export default Todo2;