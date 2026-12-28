import app from './app.js';
import http from 'node:http';
import dotenv from 'dotenv';
import connectDB from './config/db.js';

dotenv.config(); 

const port = process.env.PORT 
const start = async () => {
    await connectDB();

    const server = http.createServer(app);
    server.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });
}



start()
//.catch((error) => {
    //console.error('Error starting the server:', error.message);
    //process.exit(1);
//});