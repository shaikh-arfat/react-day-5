import { Link } from "react-router-dom";

function Studentview2(){
    const student=[
        {id:1,name:"arfat"},
        {id:2,name:"Shaikh"},
        {id:3,name:"Anshuman"}
    ];

    return (
<div className="conatiner mat-4">
    <h3>Student List</h3>

    <ul className="list-group">
      {student.map(s=>(
        <li key={s.id} className="list-group-item">
            {s.id}:{s.name}
            <Link to={`/student/view/${s.id}`} className="btn btn-sm btn-primary float-end">View Details
            </Link>
        </li>
      ))}
    </ul>
</div>
    );
}

export default Studentview2;