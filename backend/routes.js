const express=require("express")
const mongoose=require("mongoose")
const router=express.Router()
const todomodel=require("./model")

router.post('/add',async (req,res)=>{
    const data=new todomodel({
        title:req.body.title,
        description:req.body.description
    })
    try{
        const save=await data.save()
        res.status(200).json(save)

    }catch(error){
        res.status(400).json(error)
    }
})


router.get('/get', async (req, res) => {
    try {
        const data = await todomodel.find()
        res.status(200).json(data)
    } catch (error) {
        res.status(400).json(error)
    }
})




router.delete('/delete/:id',async (req,res)=>{
    try {
        const id=req.params.id;
        const data=await todomodel.findByIdAndDelete(id)
        res.send(`document with ${data.title} has been deleted......`)
    } catch (error) {
        res.status(440).json({message: error.message})
    }
})


router.put('/update/:id',async (req,res)=>{
    try {
        const id=req.params.id;
        const updatedData=req.body;
        const options={new:true};

        const result=await todomodel.findByIdAndUpdate(
            id,updatedData,options
        )
        res.send(result)
    } catch (error) {
        res.status(400).json({message: error.message})
    }
})

module.exports = router









