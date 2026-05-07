let Mysql=require('mysql2/promise')

let Db=Mysql.createPool({
    host:"localhost",
    user:"root",
    password:"",
    database:"Elitecare"
})

async function GetConnection() {
    try{
        let Connect=await Db.getConnection()
        console.log("Db Connected");
        Connect.release()
    }
    catch(err){
        console.log(err.name,err.message);
        
    }
}

module.exports={GetConnection,Db}