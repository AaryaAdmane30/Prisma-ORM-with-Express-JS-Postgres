 1. npm init  -y
 
 2. npm i express


<!--  Nodemon   : restarts your server automatically.-->
3. npm install --save-dev nodemon 
4. npm install -g nodemon // globally 

With nodemon:

You edit code
Save
Server restarts by itself



 5. Change to : 

  "main": "server.js",

  "type": "module",

  "scripts":
    "start": "node server.js",
     "server": "nodemon server.js" // so we need to start the server again and again 

6 . Prisma Downlaod : https://www.prisma.io/docs 
<!--  DO with Postgres and node js  -->

<!--  For JS  --> 
1.npm i prisma   npx prisma init
2.npm install @prisma/client



3.push into DB  npx prisma migrate dev --name create_user_schema

npx prisma generate



4.npx prisma studio

5. npx prisma db push 



 