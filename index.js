const express = require("express");
const http = require("http");

const {Server} = require("socket.io");

const app = express()
const server = http.createServer(app)
const io = new Server(server)

io.on( "connection", ( socket ) => {
    console.log( "A user connected", socket.id )
    socket.on( "message", ( sendMsg ) => {
        console.log(sendMsg)
        io.emit("message", sendMsg)
        io.emit("r-message", sendMsg)
    } )
    socket.on( "r-message", ( rSendMsg ) => {
        console.log(rSendMsg)
        io.emit("r-message", rSendMsg)
        io.emit("message", rSendMsg)
    } )
} )

app.use( express.static( "./public" ) )

app.get( "/", ( req, res ) => {
    return res.sendFile("./public/index.html")
} )

server.listen( 5000, () => {
    console.log("Server started at 5000")
} )
