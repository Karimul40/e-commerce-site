const express = require('express')
const cors = require('cors');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const app = express()
const port = process.env.PORT || 3000

//MIDDLEWARE 
app.use(cors());
app.use(express.json())

const uri = "mongodb://simpleDBUser:TKUwsyxJfpYVtDCm@ac-owg5bqp-shard-00-00.urmcs7x.mongodb.net:27017,ac-owg5bqp-shard-00-01.urmcs7x.mongodb.net:27017,ac-owg5bqp-shard-00-02.urmcs7x.mongodb.net:27017/?ssl=true&replicaSet=atlas-jk5te9-shard-0&authSource=admin&appName=Cluster0";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});


app.get('/', (req, res) => {
  res.send('Smart Server is Running')
})

async function run(){
try{
await client.connect();
const db = client.db('db_user')
const productsCollection = db.collection('products');

app.get('/products', async(req,res)=>{
    const cursor = productsCollection.find();
    const result =await cursor.toArray();
    res.send(result)
})

app.get('/products/:id',async(req, res)=>{
    const id =req.params.id;
    const query ={_id: new ObjectId(id)}
    const result = await productsCollection.findOne(query);
    res.send(result);
})

app.post('/products', async(req,res)=>{
    const newProduct = req.body;
    const result = await productsCollection.insertOne(newProduct);
    res.send(result);
})

app.patch('/products/:id', async(req,res)=>{
    const id = req.params.id;
    const updatedProduct =req.body;
    const query = {_id: new ObjectId(id)}
    const update ={
        $set:{
            name: updatedProduct.name,
            price:updatedProduct.price,
        }
    }
    const result= await productsCollection.updateOne(query,update)
    res.send(result);

})




app.delete('/products/id', async(req,res)=>{
    const id =req.params.id;
    const query = {_id: new ObjectId(id)}
    const result= await productsCollection.deleteOne(query);
    res.send(result);
}
)



await client.db("admin").command({ping: 1});
console.log("pinged your deployment. you sucessfully connected to MongoDB!")

}

catch{

}
}
run().catch(console.dir)


app.listen(port, () => {
  console.log(`Smart Server is Running on port  ${port}`)
})
