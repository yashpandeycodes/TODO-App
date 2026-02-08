function Filler(){
return( <div className="row">
    <div className="col-sm-6">
      <input type="text" placeholder="Enter text here" id="txt"/>
    </div>
    <div className="col-sm-4"><input type="date" /></div>
     <div className="col-sm-2">
      <button type="button" className="btn btn-success">Add</button>
     </div>
     </div>
);
}
export default Filler;