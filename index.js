const express = require('express')
const cors = require('cors');
require('dotenv').config()
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
// const { use } = require('react');
const app = express()
const port = process.env.PORT || 3000


//MIDDLEWARE 
app.use(cors());
app.use(express.json())


const uri = `mongodb://${process.env.DB_USER}:${process.env.DB_PASS}@ac-owg5bqp-shard-00-00.urmcs7x.mongodb.net:27017,ac-owg5bqp-shard-00-01.urmcs7x.mongodb.net:27017,ac-owg5bqp-shard-00-02.urmcs7x.mongodb.net:27017/?ssl=true&replicaSet=atlas-jk5te9-shard-0&authSource=admin&appName=Cluster0`;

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

async function run() {
    try {
        await client.connect();
        const db = client.db('db_user')
        const productsCollection = db.collection('products');
        const bidsCollection = db.collection('bids');
        const userCollection = db.collection('users');

//users api
        app.get('/users', async (req, res) => {
            const cursor = userCollection.find();
            const result = await cursor.toArray();
            res.send(result);
        });

        app.post('/users', async (req, res) => {
            const newUser = req.body;
            const email = req.body.email;
            const query = { email: email }
            const existingUser = await userCollection.findOne(query);
            if (existingUser) {
               return res.send({message:'user already exists'});
            }
            else {
                const result = await userCollection.insertOne(newUser);
                res.send(result)
            }

        })

        ///products api 
        app.get('/products', async (req, res) => {
            const projectFields = { tittle: 1, price_min: 1, price_max: 1 }
            console.log(Request.query)
            const email = req.query.email;
            const query = {}
            if (email) {
                query.email = email;
            }


            const cursor = productsCollection.find(query)//.sort({price_min: 1}).skip(2).limit(5);
            const result = await cursor.toArray();
            res.send(result)
        })

app.get('/latest-products',async(req,res)=>{
    const cursor = productsCollection.find().sort({created_at: -1}).limit(6);
    const result = await cursor.toArray();
    res.send(result);
})

        app.get('/products/:id', async (req, res) => {
            const id = req.params.id;
            const query = { _id: new ObjectId(id) }
            const result = await productsCollection.findOne(query);
            res.send(result);
        })


const sampleProducts = [
  {
    title: "Water Bottle",
    price_min: 800,
    price_max: 1200,
    email: "seller6@gmail.com",
    category: "Lifestyle",
    image: "https://i.ibb.co/Nd7Pbcfr/steinar-engeland-cs-QEHjxz8-VU-unsplash.jpg",
    status: "pending",
    location: "Sylhet",
    condition: "new",
    usage: "6 months",
    description: "Premium water bottle",
    seller_name: "Rakib Islam",
    seller_contact: "01466666666",
    created_at: new Date()
  },
  {
    title: "Color Bottle Set",
    price_min: 600,
    price_max: 1000,
    email: "seller6@gmail.com",
    category: "Lifestyle",
    image: "https://i.ibb.co/SDXkqsNR/quokkabottles-6g-Lya-tn-P8-unsplash.jpg",
    status: "pending",
    location: "Sylhet",
    condition: "used",
    usage: "1 year",
    description: "Colorful bottle set",
    seller_name: "Rakib Islam",
    seller_contact: "01466666666",
    created_at: new Date()
  },
  {
    title: "Nike Shoe",
    price_min: 2000,
    price_max: 2800,
    email: "seller6@gmail.com",
    category: "Fashion",
    image: "https://i.ibb.co/7Fb4mZb/luis-felipe-lins-LG88-A2-Xg-IXY-unsplash.jpg",
    status: "pending",
    location: "Sylhet",
    condition: "used",
    usage: "1 year",
    description: "Comfortable Nike shoe",
    seller_name: "Rakib Islam",
    seller_contact: "01466666666",
    created_at: new Date()
  },
  {
    title: "Black Sneaker",
    price_min: 2200,
    price_max: 3000,
    email: "seller6@gmail.com",
    category: "Fashion",
    image: "https://i.ibb.co/vx4VgJbv/andres-jasso-Pqb-L-mxma-UE-unsplash.jpg",
    status: "pending",
    location: "Sylhet",
    condition: "used",
    usage: "8 months",
    description: "Black sneaker for daily use",
    seller_name: "Rakib Islam",
    seller_contact: "01466666666",
    created_at: new Date()
  },
  {
    title: "Headphone",
    price_min: 1500,
    price_max: 2200,
    email: "seller6@gmail.com",
    category: "Electronics",
    image: "https://i.ibb.co/bMM46GK7/kiran-ck-LSNJ-pltdu8-unsplash.jpg",
    status: "pending",
    location: "Sylhet",
    condition: "used",
    usage: "5 months",
    description: "Good quality headphone",
    seller_name: "Rakib Islam",
    seller_contact: "01466666666",
    created_at: new Date()
  },
  {
    title: "Casual Shoe",
    price_min: 1800,
    price_max: 2500,
    email: "seller6@gmail.com",
    category: "Fashion",
    image: "https://i.ibb.co/1fhKwJ4k/irene-kredenets-KSt-Si-M1-Uv-Pw-unsplash.jpg",
    status: "pending",
    location: "Sylhet",
    condition: "used",
    usage: "10 months",
    description: "Casual shoe for men",
    seller_name: "Rakib Islam",
    seller_contact: "01466666666",
    created_at: new Date()
  },
  {
    title: "Green Bottle",
    price_min: 700,
    price_max: 1100,
    email: "seller6@gmail.com",
    category: "Lifestyle",
    image: "https://i.ibb.co/STBcg0B/joan-tran-re-Ey-SFady-JQ-unsplash.jpg",
    status: "pending",
    location: "Sylhet",
    condition: "new",
    usage: "3 months",
    description: "Green reusable bottle",
    seller_name: "Rakib Islam",
    seller_contact: "01466666666",
    created_at: new Date()
  },
  {
    title: "Red Nike Shoe",
    price_min: 2800,
    price_max: 3500,
    email: "seller6@gmail.com",
    category: "Fashion",
    image: "https://i.ibb.co/Xrb14HPR/ryan-waring-164-6w-VEHf-I-unsplash.jpg",
    status: "pending",
    location: "Sylhet",
    condition: "used",
    usage: "7 months",
    description: "Red Nike running shoe",
    seller_name: "Rakib Islam",
    seller_contact: "01466666666",
    created_at: new Date()
  },
  {
    title: "Smart Watch",
    price_min: 3500,
    price_max: 5000,
    email: "seller6@gmail.com",
    category: "Electronics",
    image: "https://i.ibb.co/B23CSd2w/daniel-korpai-hb-TKIbu-Mm-BI-unsplash.jpg",
    status: "pending",
    location: "Sylhet",
    condition: "used",
    usage: "1 year",
    description: "Smart watch with display",
    seller_name: "Rakib Islam",
    seller_contact: "01466666666",
    created_at: new Date()
  },
  {
    title: "Black Perfume",
    price_min: 1200,
    price_max: 1800,
    email: "seller6@gmail.com",
    category: "Beauty",
    image: "https://i.ibb.co/KvqZrJf/laura-chouette-X1-Eum-Bzs-MWI-unsplash.jpg",
    status: "pending",
    location: "Sylhet",
    condition: "new",
    usage: "2 months",
    description: "Black perfume bottle",
    seller_name: "Rakib Islam",
    seller_contact: "01466666666",
    created_at: new Date()
  },
  {
    title: "Pink Perfume",
    price_min: 1300,
    price_max: 2000,
    email: "seller6@gmail.com",
    category: "Beauty",
    image: "https://i.ibb.co/PsC8hkhr/fernando-andrade-pot-CPE-Cw8-A-unsplash.jpg",
    status: "pending",
    location: "Sylhet",
    condition: "new",
    usage: "1 month",
    description: "Pink perfume bottle",
    seller_name: "Rakib Islam",
    seller_contact: "01466666666",
    created_at: new Date()
  }
];


app.post('/add-sample-products', async (req, res) => {
    const result = await productsCollection.insertMany(sampleProducts);
    res.send(result);
});

        app.post('/products', async (req, res) => {
            const newProduct = req.body;
            const result = await productsCollection.insertOne(newProduct);
            res.send(result);
        })

        app.patch('/products/:id', async (req, res) => {
            const id = req.params.id;
            const updatedProduct = req.body;
            const query = { _id: new ObjectId(id) }
            const update = {
                $set: {
                    name: updatedProduct.name,
                    price: updatedProduct.price,
                }
            }
            const result = await productsCollection.updateOne(query, update)
            res.send(result);

        })




        app.delete('/products/:id', async (req, res) => {
            const id = req.params.id;
            const query = { _id: new ObjectId(id) }
            const result = await productsCollection.deleteOne(query);
            res.send(result);
        }
        )

        //bids related api

        app.get('/bids', async (req, res) => {
            const email = req.query.email;
            const query = {}
            if (email) {
                query.buyer_email = email;

            }


            const cursor = bidsCollection.find(query);
            const result = await cursor.toArray();
            res.send(result);
        })

        app.get('/products/bids/:productId',async(req,res)=>{
            const productId = req.params.productId;
            const query = {product: productId}
            const cursor = bidsCollection.find(query).sort({bid_price:-1})
            const result = await cursor.toArray();
            res.send(result)
        })

        app.get('/bids', async(req,res)=>{

            const query={};
            if(query.email){
                query.buyer_email = email;
            }
            const cursor = bidsCollection.find();
            const result = await cursor.toArray();
            res.send(result)
        })

        app.post('/bids', async (req, res) => {
            const newBid = req.body;
            const result = await bidsCollection.insertOne(newBid);
            res.send(result);
        })

        app.delete('/bids/:id', async (req, res) => {
            const id = req.params.id;
            const query = { _id: new ObjectId(id) }
            const result = await bidsCollection.deleteOne(query);
            res.send(result);
        })

app.delete('/bids/:id',async(req,res)=>{
    const id = req.params.id;
    const query = {_id : new ObjectId(id)}
    const result = await bidsCollection.deleteOne(query);
    res.send(result)
})



        await client.db("admin").command({ ping: 1 });
        console.log("pinged your deployment. you sucessfully connected to MongoDB!")

    }

    catch(error) {
console.log(error)
    }
}
run().catch(console.dir)


app.listen(port, () => {
    console.log(`Smart Server is Running on port  ${port}`)
})

