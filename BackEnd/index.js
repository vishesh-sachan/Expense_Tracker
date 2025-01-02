const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const app = express()

mongoose.connect("mongodb+srv://visheshsachan021:KsLncYYxkfXLv2pm@cluster021.9mqhsyc.mongodb.net/ExpenseTracker")

const Entry = mongoose.model("Entry" , {
    Expense : String,
    Description : String,
    Amount : String
})

app.use(cors({}))
app.use(express.json())


app.get("/",async (req,res)=>{
    const Entries = await Entry.find({})
    res.status(200).json({Entries})
})

app.post("/entry",async (req,res)=>{
    await Entry.create({
        Expense : req.body.Expense,
        Description : req.body.Description,
        Amount : req.body.Amount
    })
    res.status(200).json({msg : "created"})
})

app.post("/update",async (req,res)=>{
    await Entry.updateOne({_id : req.body.id},{Expense : req.body.Expense , Description : req.body.Description , Amount : req.body.Amount})
    res.json({msg:"updated"})
    
})

app.post("/delete" , async (req,res)=>{
    await Entry.deleteOne({_id : req.body.id})
    res.json({msg:"deleted"})
})

app.listen(3000)