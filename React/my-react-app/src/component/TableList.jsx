function TableList()
{
    const students=[
        {id:11,name:"ajay",city:"bangalore"},
        {id:12,name:"sjay",city:"mangalore"},
        {id:13,name:"bjay",city:"mangalore2"}
    ]
    return(
        <div>
            <h2>student Table</h2>
            <table border='2' cellPadding="10" cellSpacing="0">
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Name</th>
                        <th>City</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        students.map((s)=>(
                            <tr key={s.id}>
                                <td>{s.id}</td>
                                <td>{s.name}</td>
                                <td>{s.city}</td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    )
}
export default  TableList