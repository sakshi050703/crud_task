import React, { useEffect, useState } from 'react'

const Show = () => {

  const [student, setStudent] = useState([])
  const getData = async () => {
    const response = await axios.get('http://localhost:8080')
    const result = response.data
    setStudent(result)
  }

  useEffect(() => {
    getData()
  }, [])

  return (
    <div>
      <table className='table'>
        <thead>
          <th>Name</th>
          <th>Email</th>
          <th>Password</th>
          <th>Course</th>
          <th>Action</th>
        </thead>
        <tbody>
          {
            student.map((item, index) => {
              return (
                <tr key={index}>
                  <td>{item.name}</td>
                  <td>{item.email}</td>
                  <td>{item.password}</td>
                  <td>{item.course}</td>
                  <td>
                    <button>Edit</button>
                    <button>Delete</button>
                  </td>
                </tr>
              )
            })
          }
        </tbody>
      </table>
    </div>
  )
}

export default Show