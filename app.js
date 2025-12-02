const express=require("express")
const app=express()
const { createServer } = require('node:http');
const { setupSocket, dailyAnalytics } = require("./socket");  // ✅ IMPORT DIRECTLY

app.use(express.json())
const server = createServer(app);

setupSocket(server)

app.get("/analytics/:user_id",(req,res)=>{
    const {user_id}=req.params
    // ✅ Use imported dailyAnalytics instead of requiring again
    const data = dailyAnalytics[user_id] || {
        connections: 0,
        total_time_connected_ms: 0  // ✅ CHANGE HERE
    }
    
    res.json({
        user_id,
        date: new Date().toISOString().split("T")[0],
        connections: data.connections,
        total_time_connected_ms: data.total_time_connected_ms  // ✅ CHANGE HERE
    })
})

module.exports=server