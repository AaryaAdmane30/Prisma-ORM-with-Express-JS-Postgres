import { PrismaClient } from "@prisma/client/extension";

const prisma = new PrismaClient({ 

    // every time you want DB access, you’d have to:

// const prisma = new PrismaClient();


// in every route, every service, every controller.

    
    log:["query"],  
});

export default prisma