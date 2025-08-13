import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useParams } from 'react-router-dom'

const Update = () => {

  const { register, handleSubmit, setValue } = useForm()
  const { studentID } = useParams()

  const getData = () => {
    const result = axios.get(`http://localhost:8080/studentID`)
    setValue('name', result.data.name)
    setValue('email', result.data.email)
    setValue('password', result.data.password)
    setValue('course', result.data.course)
  }

  useEffect(() => {
    getData()
  }, [])

  const updateData = () => {
    axios.put('http://localhost:8080')
    alert('Data Submited')
  }

  return (
    <div>
      <section className="h-100 h-custom" >
        <div className="container py-5 h-100">
          <div className="row d-flex justify-content-center align-items-center h-100">
            <div className="col-lg-8 col-xl-6">
              <div className="card rounded-3">
                <img src="https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-registration/img3.webp"
                  className="w-100 abc"
                  alt="Sample photo" />
                <div className="card-body p-4 p-md-5">
                  <h3 className="mb-4 pb-2 pb-md-0 mb-md-5 px-md-2">Registration Info</h3>

                  <form className="px-md-2" onSubmit={handleSubmit(postData)}>

                    <div data-mdb-input-init className="form-outline mb-4">
                      <input type="text" id="form3Example1q" className="form-control" {...register('name')} />
                      <label className="form-label" htmlFor="form3Example1q">Name</label>
                    </div>

                    <div data-mdb-input-init className="form-outline mb-4">
                      <input type="text" id="form3Example1q" className="form-control" {...register('email')} />
                      <label className="form-label" htmlFor="form3Example1q">Email</label>
                    </div>


                    <div data-mdb-input-init className="form-outline mb-4">
                      <input type="text" id="form3Example1q" className="form-control"  {...register('password')} />
                      <label className="form-label" htmlFor="form3Example1q">Password</label>
                    </div>

                    <div data-mdb-input-init className="form-outline mb-4">
                      <input type="text" id="form3Example1q" className="form-control" {...register('course')} />
                      <label className="form-label" htmlFor="form3Example1q">Course</label>
                    </div>

                    <button type="submit" onClick={updateData} data-mdb-button-init data-mdb-ripple-init className="btn btn-success btn-lg mb-1">Submit</button>

                  </form>

                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Update