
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
        await connection.execute('INSERT INTO phone (phone_brand, phone_model, phone_stor) VALUES (?, ?)', [phone_brand, phone_model, phone_stor]);
        res.status(201).json({ message: 'Phone ' + phone_brand + ' added successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error - could not add phone ' + phone_brand });
    }
});

app.put('/updatephone/:id', async (req, res) => {
    const { id } = req.params;
    const { phone_brand, phone_model, phone_stor } = req.body;
    try {
        let connection = await mysql.createConnection(dbConfig);
        await connection.execute('UPDATE phone SET phone_brand = ? , phone_model = ? , phone_stor = ? WHERE id = ?', [phone_brand, phone_model, phone_stor, id]);
        res.status(200).json({ message: 'Phone ' + phone_brand + ' updated successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error - could not update ' + phone_brand });
    }
});

app.delete('/deletephone/:id', async (req, res) => {
    const { id } = req.params;
    const { phone_brand, phone_model, phone_stor } = req.body;
    try {
        let connection = await mysql.createConnection(dbConfig);
        await connection.execute('DELETE FROM phone WHERE id = ?', [id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Phone with ID '+ id +' not found' });
        }
        res.status(200).json({ message: 'Phone ' + phone_brand + ' deleted successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error - could not deletee ' + phone_brand });
    }
});
