import './AgendaPage.css'
import Calendario from "../components/Calendario/Calendario.jsx"
import CriarData from "../components/Calendario/CriarData.jsx"
import BtnTexto from "../components/Buttons/Texto/BtnTexto.jsx";
import BtnCircular from "../components/Buttons/Circular/BtnCircular.jsx"




const AgendaPage = () => {
    return(
        <div className="calendario-container">
            <Calendario/>
            <div className="gerenciar-datas">
                <CriarData />
            </div>
        </div>
    )
}

export default AgendaPage