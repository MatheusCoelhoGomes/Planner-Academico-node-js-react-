import './AddDisc.css'


const AddDisc = () => {
    return(
        <div className="add-disc-container">
            <h1>Adicionar disciplina</h1>

            <div className="add-disc-form"> 
                <form>
                <input type="text" placeholder="Nome" />
                <button type="submit">Adicionar disciplina</button>
                </form>
            </div>
        </div>
    )
}

export default AddDisc