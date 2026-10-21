import './CriarData.css'
import BtnTexto from '../Buttons/Texto/BtnTexto'


const FormDataTarefa = () => (
    <>
        <form>
            <input type="text" placeholder="Nome" />
            <input type="date" placeholder="Data" />
            <input type="time" placeholder="Horario" />
            <input type="text" placeholder="Materia"/>
            <input type="text" placeholder="Descrição" />
        </form>
    </>
)




const CriarData = () => {

    return (
        <>
            <div className="form-container">
                <h1>Criar Tarefa</h1>
                <FormDataTarefa />
            </div>

            <div className="btns-container">
                <BtnTexto margin=" 10px 35px ">
                    Criar Tarefa
                </BtnTexto>
            </div>

        </>
    )
}

export default CriarData