const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect('mongodb://127.0.0.1:27017/b0506')
  .then(() => console.log('mongoDB connected'))
  .catch((error) => console.log(error))

const studentSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  course: String
})

const Students = mongoose.model('Students', studentSchema)

app.post('/student', async (req, res) => {
  try {
    const student = new Students(req.body)
    await student.save()
    res.status(201).send(student)
  } catch (error) {
    res.status(400).send(error)
  }
})


app.get('/student', async (req, res) => {
  try {
    const student = await Students.find()
    res.status(200).send(student)
  } catch (error) {
    res.status(500).send(error)
  }
})


app.get('/student/:id', async (req, res) => {
  try {
    const student = await Students.findById(req.params.id)
    res.status(200).json(student)

  } catch (error) {
    res.status(500).send(error)
  }
})


app.put('/update/student/:id', async (req, res) => {
  try {
    const updateStudent = await Students.findByIdAndUpdate(req.params.id, req.body, { new: true })
    res.status(200).json(updateStudent)
  } catch (error) {
    res.status(500).send(error)
  }
})

app.delete('/delete/student/:id', async (req, res) => {
  try {
    await Students.findByIdAndDelete(req.params.id)
    res.status(200).json({ message: "Data Deleted" })
  } catch (error) {
    res.status(500).send(error)
  }
})


app.listen(8000, () => {
  console.log('8000 is running')
})