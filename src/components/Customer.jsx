import React, { useEffect, useState } from 'react'
import axios from 'axios'
const Customer = () => {
    const [data,setData]=useState([])
    const [page,setPage]=useState(1)
    useEffect(()=>{
       axios.get(`http://127.0.0.1:8000/api/v1/customers?sort=id&order=desc&page=${page}&limit=5&search=key`).then(res=>setData(res.data.data))
    },[page])
 
  return (
    <>
    <h1>Customers</h1>
    <table border={1} cellSpacing={0} cellPadding={10}>
        <thead>
            <tr>
            <th>#</th>
            <th>First name</th>
            <th>Last name</th>
            <th>Email</th>
            <th>Phone</th>
        </tr>
        </thead>
        <tbody>
          {data?.items?.map((customer, index) => (
    <tr key={index}>
        <td>{customer.id}</td>
        <td>{customer.first_name}</td>
        <td>{customer.last_name}</td>
        <td>{customer.email}</td>
        <td>{customer.phone}</td>
    </tr>
))}
        </tbody>
    </table>
    <nav aria-label="Page navigation example">
  <ul class="pagination">
    <li class="page-item"><a class="page-link" href="#">Previous</a></li>
    <li class="page-item"><button onClick={()=>setPage(1)} >1</button></li>
    <li class="page-item"><button onClick={()=>setPage(2)} >2</button></li>
    <li class="page-item"><button onClick={()=>setPage(3)} >3</button></li>
    <li class="page-item"><a class="page-link" href="#">Next</a></li>
  </ul>
</nav>
    </>
    

  )
}

export default Customer