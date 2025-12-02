const {Server}=require("socket.io")

const dailyAnalytics={}
let currentDay=new Date().toISOString().split("T")[0]

function setupSocket(server){
    const io=new Server(server)

    setInterval(()=>{
        const today=new Date().toISOString().split("T")[0]
        if(today !==currentDay){
            for (const user_id in dailyAnalytics) delete dailyAnalytics[user_id]
            currentDay=today
            console.log("Daily analytics reset for new day",currentDay)
        }
    },60*1000)

    io.on("connection",(socket)=>{
        const user_id=socket.handshake.headers.auth;
        console.log("user id ",user_id)
        console.log("user id ", user_id)
        console.log("All headers:", socket.handshake.headers) 
        if(!user_id) return socket.disconnect(true)
            if(!dailyAnalytics[user_id]){
                dailyAnalytics[user_id]={
                    connections:0,
                    total_time_connected_ms:0, 
                    lastConnectedAt:null
                }
            }
            const userData=dailyAnalytics[user_id]
            userData.connections +=1
            userData.lastConnectedAt=Date.now();
            

            socket.on("disconnect",()=>{
                const now=Date.now()
                userData.total_time_connected_ms +=now-(userData.lastConnectedAt || now) 
                userData.lastConnectedAt=null
            })
    })

    return dailyAnalytics
}

module.exports={
    setupSocket,
    dailyAnalytics 
}