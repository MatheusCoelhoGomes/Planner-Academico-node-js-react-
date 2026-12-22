import './AgendaPage.css'
import Calendario from "../components/Calendario/Calendario.jsx"
import CriarData from "../components/Calendario/CriarData.jsx"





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