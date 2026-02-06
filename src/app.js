const express = require("express")

const noteModel = require("./notemodel/note.model")
const cors = require("cors")
const path = require("path")

const app = express()
app.use(cors())
app.use(express.json())
app.use(express.static("./public/dist"))

app.post("/notes/api", async (req, res) => {

    const { title, description } = req.body

    const note = await noteModel.create({
        title, description
    })

    res.status(201).json({
        message: "data posted correctely",
        note
    })

})

app.get("/notes/api",async(req,res)=>{
 const notes =   await noteModel.find()
 res.status(200).json({
    message:"data fecthed",
    notes
 })

})


app.delete("/notes/api/:id",async(req,res)=>{
    const id = req.params.id

    await noteModel.findByIdAndDelete(id)

   res.status(200).json({
    message:"successfully deleted",
    
   })
    

})

app.patch("/notes/api/:id", async (req, res) => {
    const id = req.params.id

   await noteModel.findByIdAndUpdate(id, {
        description: req.body.description
    })

    res.status(200).json({
        message: "note updated successfully",
      
    })
})



app.use("*name", (req, res) => {
  res.sendFile(path.join(__dirname, "..","/public/dist/index.html"));
});


module.exports = app
