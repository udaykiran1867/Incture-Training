import { useState ,useEffect,use} from "react";
import axios from "axios";

const UserListAxios=()=>{
 const [users,setUsers]=useState([]);
 const[loading,setLoading]=useState(true);
 const[error,setErrors]=useState(" ");

 useEffect(()=>{
    axios.get("https://jsonplaceholder.typicode.com/users")
    .then((response)=>{
        setUsers(response.data);
        setLoading(false)
    })
    .catch((err)=>{
        setErrors(err.message)
        setLoading(false)
    })
 },[])
 if(loading){
    <p>loading users details</p>
 }
    if(error){
       return <p>Error : {error}</p>
    }
 

    return (
             <div>
                <h2>User list with axios</h2>
                <ul>
                    {users.map((user)=>(
                        <li key={user.id}>
                           {user.name}
                        </li>
                    ))}
                </ul>
             </div>
    )
}
export default UserListAxios