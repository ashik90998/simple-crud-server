const express = require('express');
const app = express();
const cors = require('cors')
const { MongoClient, ServerApiVersion } = require('mongodb');
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json())


const uri = `mongodb+srv://simpleCrudUser:ASJgFwJVUCvdQPY0@cluster0.z7f4hk3.mongodb.net/?appName=Cluster0`

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

const run = async () => {
    try {
        await client.connect();

        const db = client.db('simpleCrud')
        const userCollection = db.Collection('users')

        app.get('/users', async(req, res) =>{
            const cursor = userCollection.find();
            const result = await toArray();
            res.send(result)
        })

        await client.db('admin').command({ ping: 1 })
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    }
    finally {
        // await client.close()

    }
}
run().catch(console.dir)

app.get('/', (req, res) => {
    res.send('Simple CRUD server is serbing')

})

app.listen(port, (req, res) => {
    console.log(`Simple CRUD server is serbing on port ${port}`)
})
