const express=require('express');
const { MongoClient, ServerApiVersion } = require('mongodb');
const ObjectId=require('mongodb').ObjectId;

const cors=require('cors')
const app=express();
const port=process.env.PORT||5000;

// middle wear
app.use(cors())
app.use(express.json())


const uri = "mongodb://vote:IIZuOyzQF2O18EJD@cluster0-shard-00-00.iwcqk.mongodb.net:27017,cluster0-shard-00-01.iwcqk.mongodb.net:27017,cluster0-shard-00-02.iwcqk.mongodb.net:27017/?ssl=true&replicaSet=atlas-wi4hd1-shard-0&authSource=admin&appName=Cluster0";
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});


async function run(){
    try{
       await client.connect()
       const database = client.db('voteDB');
       
       const drawCollection = database.collection("draw");

app.post("/draw",async (req, res) => {
  const { name,phone } = req.body;

  const draw = { name, phone };

  const user = {
        name,
        phone,
      };


      const result = await drawCollection.insertOne(user);

      res.status(201).json({
        success: true,
        message: "User added successfully",
        data: result,
      });

    });



     // Get all users
    app.get("/draw", async (req, res) => {

      const users = await drawCollection.find({}).toArray();


      res.status(200).json(users);

    });

     // Draw random winner
    app.get("/draw-winner", async (req, res) => {

      const users = await drawCollection.find({}).toArray();


      if (users.length === 0) {

        return res.status(404).json({
          success: false,
          message: "No users available"
        });

      }



      // Random user selection
      const randomIndex = Math.floor(
        Math.random() * users.length
      );


      const winner = users[randomIndex];



      res.status(200).json({

        success: true,

        winner: {
          name: winner.name,
          phone: winner.phone
        }

      });

    });


 
    }
    finally {
        // await  client.close();
    }
   
}
run().catch(console.dir)



app.get('/',async(req,res)=>{
    console.log('hello voters')
    res.send('hello voters')
})

app.listen(port,()=>{
    console.log(port)
   
})