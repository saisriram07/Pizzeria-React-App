<div className="container mt-4">

    <h2 className="text-center mb-4">
        Build Your Pizza
    </h2>

    <div className="row">

        {toppings.map((item)=>(
            <div className="col-md-4 mb-4" key={item.id}>

                <div className="card shadow">

                    <img
                        src={item.image}
                        className="card-img-top"
                        alt={item.tname}
                    />

                    <div className="card-body">

                        <h5>{item.tname}</h5>

                        <h6>₹ {item.price}</h6>

                        <button className="btn btn-warning w-100">
                            Add
                        </button>

                    </div>

                </div>

            </div>
        ))}

    </div>

</div>