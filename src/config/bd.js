import { PrismaClient } from "@prisma/client/extension";

const prisma = new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["query", "Errors", "warn"] : ["error"]
});


const connectDB = async () => {
    try {
        await prisma.$connect();
        console.log("DB connected Through prisma");        
    } catch (error) {
        console.log( `this is a database connection Error ${error.message}` );
        process.exit(1);
    }
}

const disconnectDB = async () => {
    await prisma.$disconnect();
}


export {prisma, connectDB, disconnectDB};