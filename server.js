
const express = require('express');
const mysql = require('mysql2/promise');
require('dotenv').config();
const port = 3000;




const dbConfig = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 100,
    queueLimit: 0
}

const app = express();
app.use(express.json());



app.listen(port, () => {
    console.log(`Server is running on `,port);
});


app.get('/allphones', async (req, res) => {
    try{
        let connection = await mysql.createConnection(dbConfig);
        const [rows] = await connection.execute('SELECT * FROM defaultdb.phone');
        res.json(rows);
    } catch(err){
        console.error(err);
        res.status(500).json({message: 'Server error for allphones'});
    }});


app.post('/addphone', async (req, res) => {
    const { card_name, card_pic } = req.body;
    try {
        let connection = await mysql.createConnection(dbConfig);
        await connection.execute('INSERT INTO phone (phone_brand, phone_stor, phone_pic) VALUES (?, ?)', [phone_brand, phone_stor, phone_pic]);
        res.status(201).json({ message: 'Phone ' + phone_brand + ' added successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error - could not add phone ' + phone_brand });
    }
});