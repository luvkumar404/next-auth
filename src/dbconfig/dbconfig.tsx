import mongoose from 'mongoose';

export async function connect() {
    try {
        mongoose.connect(process.env.MONGO_URL!);
        const connection = mongoose.connection;

        connection.on('connected', ()  => {
            console.log("MONGODB Connected Successfully")
        })

        connection.on('err',(err) => {
            console.log("Please make sure your mongodb is running" + err);
            process.exit();
        })
    }   
    catch(err) {
        console.log("Somethig went wrong!!")
        console.log(err)
    }
}