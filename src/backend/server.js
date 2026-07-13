const express = require("express");
const cors = require("cors");


const app = express();


app.use(cors());

app.use(express.json());



app.post("/pix", (req,res)=>{


const {produto, valor, nome, nick} = req.body;



console.log("Novo pedido:");

console.log(produto);

console.log(valor);

console.log(nome);

console.log(nick);




res.json({

mensagem:"Pedido criado",

qrCode:"GERAR_QRCODE_AQUI"

});


});



app.listen(3000,()=>{

console.log("Servidor rodando na porta 3000");

});