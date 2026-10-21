import './Calendario.css'
import BtnTexto from "../Buttons/Texto/BtnTexto";
import BtnCircular from "../Buttons/Circular/BtnCircular";


function diasMes() {
    return(
        <>
            {Array.from({ length: 31 }, (_, i) => (
                <div key={i + 1}>{i + 1}</div>
            ))}
        </>
    );
}

const calendario = () => {
    return(
        <>
            <div className="calendario">
                <div className="select-data">
                    <BtnCircular margin=" 10px"/>
                    <h1>mês</h1>
                    <BtnCircular margin=" 10px"/>
                    <BtnTexto margin=" 10px 35px ">Hoje</BtnTexto>
                </div>
                <div className = "dias-semana">
                    <span id= "DOM">DOM</span>
                    <span>SEG</span>
                    <span>TER</span>
                    <span>QUA</span>
                    <span>QUI</span>
                    <span>SEX</span>
                    <span>SÁB</span>
                </div>
                <div className="dias-mes">
                    {diasMes()}
                </div>
            </div>
        </>
    )
}

export default calendario;