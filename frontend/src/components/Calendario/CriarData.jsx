import './CriarData.css'
import BtnTexto from '../Buttons/Texto/BtnTexto'
import BtnCircular from '../Buttons/Circular/BtnCircular'
import { useState } from 'react';


const FormDataTarefa = () => (
    <>
        <form>
            <input type="text" placeholder="Nome" />
            <input type="date" placeholder="Data" />
            <input type="time" placeholder="Horario" />
            <input type="text" placeholder="Descrição" />
        </form>
    </>
)

const FormDataProva = () => (
    <>
        <form>
            <input type="text" placeholder="Nome" />
            <input type="date" placeholder="Data" />
            <input type="time" placeholder="Horario"/>
            <input type="text" placeholder="Materia"/>
            <input type="text" placeholder="Descrição"/>
        </form>
    </>
)

const Form = ({ prova }) => {
    return prova ? <FormDataProva /> : <FormDataTarefa />;
}

const CriarData = () => {
    const [aberto, setAberto] = useState(false);
    const [prova, setProva] = useState(false);

    return (
        <>
            <BtnTexto margin="2em 0em 0em 0em" onClick={() => setAberto(true)}>
                Adicionar
            </BtnTexto>
            
           {aberto && (
            <div className="form-overlay" onClick={() => setAberto(false)}>
                <div className="form-data" onClick={(e) => e.stopPropagation()}>
                    <div className="cabecalho">
                        <BtnCircular margin="0" onClick={() => setAberto(false)}>
                            
                        </BtnCircular>
                    </div>
                    <div className="form-container">
                        <div className="select">
                            <BtnTexto className={`BtnTarefa ${!prova ? 'ativo' : ''}`} onClick={() => setProva(false)}>
                                Tarefa
                            </BtnTexto>

                            <BtnTexto className={`BtnProva ${prova ? 'ativo' : ''}`} onClick={() => setProva(true)}>
                                Prova
                            </BtnTexto>
                        </div>

                        <Form prova={prova} />
                    </div>
                </div>
            </div>
        )}
        </>
    )
}

export default CriarData