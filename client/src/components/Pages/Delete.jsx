import React, { useEffect, useState } from 'react'

const Delete = () => {

  const [student, setStudent] = useState({})


  const getData = () => {
    const response = axios.get(`http://localhost:8000/${studentID}`)
    const result = response.data
    setStudent(result)
  }

  useEffect(() => {
    getData()
  }, [])

  const deleteData = () => {
    axios.delete(`http://localhost:8000/${studentID}`)
    alert("data deleted")
  }

  return (
    <div>
      <button onClick={deleteData}>Yes</button>
      <button>No</button>
    </div>
  )
}

export default Delete