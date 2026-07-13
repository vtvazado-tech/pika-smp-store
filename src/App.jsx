import { BrowserRouter, Routes, Route } from "react-router-dom";
import Compra from "./pages/Compra";
import "./App.css";


function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/compra" element={<Compra />} />

      </Routes>

    </BrowserRouter>

  );

}



function Home() {

  return (

    <div className="pagina">


      <header>

        <h2>🔥 Pika SMP Store</h2>

        <nav>

          <a href="#">
            Início
          </a>

          <a href="#vips">
            Loja
          </a>

          <a href="#">
            Discord
          </a>

        </nav>

      </header>



      <section className="banner">

        <h1>
          O melhor servidor Minecraft
        </h1>


        <p>
          Compre VIPs e Kits exclusivos!
        </p>


        <a href="#vips">

          <button>
            Ver Loja
          </button>

        </a>


      </section>





      <section id="vips" className="loja">


        <h2>
          👑 Nossos VIPs
        </h2>



        <div className="produtos">



          <div className="card">

            <h3>
              🥉 VIP Bronze
            </h3>

            <h2>
              R$15,00
            </h2>


            <p>
              ✔ Kit Bronze
              <br/>
              ✔ Tag VIP
              <br/>
              ✔ Comandos exclusivos
            </p>


            <a href="/compra?produto=VIP%20Bronze&valor=15">

            <button>
            Comprar
            </button>

            </a> 

          </div>





          <div className="card">

            <h3>
              🥇 VIP Ouro
            </h3>

            <h2>
              R$30,00
            </h2>


            <p>
              ✔ Kit Ouro
              <br/>
              ✔ Fly
              <br/>
              ✔ Tag especial
            </p>


            <a href="/compra?produto=VIP%20Ouro&valor=30">

            <button>
            Comprar
            </button>

            </a>


          </div>






          <div className="card">

            <h3>
              💎 VIP Lendário
            </h3>

            <h2>
              R$60,00
            </h2>


            <p>
              ✔ Todos os kits
              <br/>
              ✔ Fly permanente
              <br/>
              ✔ Benefícios exclusivos
            </p>


            <a href="/compra?produto=VIP%20Lendário&valor=60">

            <button>
            Comprar
            </button>

            </a>


          </div>



        </div>


      </section>



    </div>

  );

}



export default App;