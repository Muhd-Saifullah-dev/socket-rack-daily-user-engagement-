const server=require("./app")
const PORT=9091



server.listen(PORT,()=>console.log(`server is running on port : ${PORT}`))