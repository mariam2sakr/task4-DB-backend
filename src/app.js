const mongodb = require("mongodb")
const MongoClient = mongodb.MongoClient
const connectionUrl = "mongodb://127.0.0.1:27017"
const dbname = "task-4"

MongoClient.connect(connectionUrl,(error , res)=>{
    if(error){
        console.log("connection doesn’t occure")
    }
    console.log("all is perfect")
    const db = res.db(dbname)

    db.collection('users').insertOne(
        {
            name:"mariam",
            age:20
        },(error,data)=>{
            if(error){
                return console.log("enable to insert data")
            }
            console.log(data.insertedId)
        }
    )
    db.collection('users').insertOne(
        {
            name:"mohamed",
            age:48
        },(error,data)=>{
            if(error){
                return console.log("enable to insert data")
            }
            console.log(data.insertedId)
        }
    )
    db.collection('users').insertMany([
        {
            name:"ahmed",
            age:17
        },
        {
            name:"yara",
            age:27
        },
        {
            name:"adam",
            age:27
        },
        {
            name:"aya",
            age:27
        },
         {
            name:"sara",
            age:18
        },
         {
            name:"khaled",
            age:27
        },
         {
            name:"esraa",
            age:30
        },
         {
            name:"tamer",
            age:19
        },
        {
            name:"menna",
            age:27
        },
        {
            name:"ahmed",
            age:32
        }
    ])
    db.collection('users').find({age:27}).toArray((error,data2)=>{
         if(error){
            console.log("can not find any doc")
        }
        console.log(data2.insertedCount)
    })
    db.collection('users').find({age:27}).limit(3).toArray((error,data3)=>{
         if(error){
            console.log("can not find any doc")
        }
        console.log(data3.insertedCount)
    })
    db.collection('users').updateOne({_id:mongodb.ObjectId("689bccc2dd60ab3e5c81d9a0")},{
        $set:{name:"asmaa"}
    })
    db.collection('users').updateOne({_id:mongodb.ObjectId("689bccc2dd60ab3e5c81d9a1")},{
        $set:{name:"ali"}
    })
    db.collection('users').updateOne({_id:mongodb.ObjectId("689bccc2dd60ab3e5c81d9a2")},{
        $set:{name:"donia"}
    })
    db.collection('users').updateOne({_id:mongodb.ObjectId("689bccc2dd60ab3e5c81d9a3")},{
        $set:{name:"haitham"}
    })
    db.collection('users').updateOne({_id:mongodb.ObjectId("689bd19e8317313f7f018c8a")},{
        $inc:{age:1}
    })
    db.collection('users').updateOne({_id:mongodb.ObjectId("689bccc2dd60ab3e5c81d9a1")},{
        $inc:{age:1}
    })
    db.collection('users').updateOne({_id:mongodb.ObjectId("689bccc2dd60ab3e5c81d9a2")},{
        $inc:{age:1}
    })
    db.collection('users').updateOne({_id:mongodb.ObjectId("689bccc2dd60ab3e5c81d9a3")},{
        $inc:{age:1}
    })

    db.collection('users').updateMany({},{$inc:{age:10}})
    db.collection('users').deleteMany({age:41},(error,data4)=>{
        if(error){
            console.log("can not be deleted")
        }
        console.log(data4.deletedCount)
    })
})