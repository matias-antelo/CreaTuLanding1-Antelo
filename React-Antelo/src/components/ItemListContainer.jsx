const ItemListContainer = ({ bienvenida }) => {
    return (
        <div className="container mt-5">
            <div className="row">
                <div className="col text-center">
                    <h2 className="display-4">{bienvenida}</h2>
                    <p className="lead">Próximamente.</p>
                </div>
            </div>
        </div>
    );
};

export default ItemListContainer;