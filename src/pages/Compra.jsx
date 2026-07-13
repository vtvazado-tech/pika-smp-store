import { useSearchParams } from "react-router-dom";
import { useState } from "react";
import pix from "../assets/qrcode-pix.png";


function Compra(){

const [searchParams] = useSearchParams();


const produto = searchParams.get("produto");
const valor = searchParams.get("valor");


const [nome,setNome]=useState("");
const [nick,setNick]=useState("");
const [discord,setDiscord]=useState("");
const [email,setEmail]=useState("");

const [mostrarPix,setMostrarPix]=useState(false);



function enviarPedido(e){

e.preventDefault();


console.log({

produto,
valor,
nome,
nick,
discord,
email

});


setMostrarPix(true);


}




return(

<form 
className="compra"
onSubmit={enviarPedido}
>


<h1>
🛒 Finalizar Compra
</h1>


<h2>
{produto}
</h2>


<h3>
Valor: R${valor}
</h3>



<input
required
placeholder="Nome"
value={nome}
onChange={(e)=>setNome(e.target.value)}
/>



<input
required
placeholder="Nick Minecraft"
value={nick}
onChange={(e)=>setNick(e.target.value)}
/>



<input
required
placeholder="Discord"
value={discord}
onChange={(e)=>setDiscord(e.target.value)}
/>



<input
required
type="email"
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>



<button>
Gerar Pix
</button>




{
mostrarPix &&

<div>


<h2>
Pague pelo QR Code:
</h2>


<img 
src={pix}
width="250"
/>


<p>
Chave Pix:
</p>


<p>
22996151510
</p>



</div>


}



</form>

)

}


export default Compra;