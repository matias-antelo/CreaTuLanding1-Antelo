const ItemListContainer = ({ greeting }) => {
    return (
        <div className="container mt-5">
            <div className="row">
                <div className="col text-center">
                    <h2 className="display-4">{greeting}</h2>
                    <p className="lead">Próximamente.</p>
                </div>
            </div>
        </div>
    );
};

export default ItemListContainer;