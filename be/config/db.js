import moongoose from 'mongoose';

const connetDB = async () => {
    try {
        moongoose.set('strictQuery', true);
        const conn = await moongoose.connect(process.env.DB_URL, {
            useUnifiedTopology: false,
            useNewUrlParser: true,

        });
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
};

export default connetDB;
