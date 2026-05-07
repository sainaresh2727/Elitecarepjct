require('dotenv').config()

let Express=require('express')
let App=Express()

let Cors=require('cors')
App.use(Express.json())
App.use(Cors())

let Multer=require('multer')
let Path=require('path')

let {Db,GetConnection}=require('./Db/db')
GetConnection()

let Storage=Multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,Path.join(__dirname,"/ImageFolder"))
    },
    filename:(req,file,cb)=>{
        cb(null,`${Date.now()}-${file.originalname}`)
    }
})

let UploadImage=Multer({storage:Storage})

//DOCTORS ADD
App.post('/doctor/add', UploadImage.single("image"),async (req,res) => {
    let {name,age,department,salary,experience,gender,mailid,address,doctorID,departmentID,education}=req.body
    try{
        let image=req.file.filename
        let sql=`INSERT INTO Doctorsadd(name,age,department,salary,experience,gender,mailid,address,doctorID,departmentID,education,image) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`
        await Db.query(sql,[name,age,department,salary,experience,gender,mailid,address,doctorID,departmentID,education,image])
        res.status(200).json({
            success:true,
            message:"Doctors Data Added"
        })
    }
    catch(err){
        res.status(500).json({
            success:false,
            message:`ErrorName:${err.name} ErrorMessage:${err.message}`
        })
    }
})

App.listen(process.env.PORT,()=>{
    console.log("Server Running Successfully");
    
})