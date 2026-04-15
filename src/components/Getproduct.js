import { useState, useEffect } from "react"; //For state management
import axios from "axios"; // For the API access
import {Link, useNavigate} from "react-router-dom"; //Used to link other components


const Getproduct = () => {
    // Initialize the hooks
    const [products,setProducts] = useState([]); //Empty array
    const [loading, setLoading] = useState(""); // Loading message to show loading state
    const [error, setError] = useState(""); // Error message to show when an error occurs

    //Create an object of useNavigate()
    const navigate = useNavigate();



    // Specify the location of the images
    const img_url = "https://juliet.alwaysdata.net/static/images/";

    // Function to help us fetch data from the API
    const getProducts = async () => {
        setLoading("Loading products please wait..."); // Set State to be loading
        
        //Try- catch to assist managing the process

        try{
            const response = await axios.get("https://juliet.alwaysdata.net/api/get_product_details");
            setProducts(response.data);
            setLoading(""); 

        }catch(error){
            setLoading("");
            setError("There is an error!")
        }    

    }

    // useEffect to help trigger the process of products fetching once component has fully loaded
    useEffect(() => {
        //Call the function responsible for fetching the products
        getProducts();
    }, [])




    return (
        <div className="row">
          <h3 className="mt-5">Available Products </h3>

          {/* bind the variable */}
          {loading && <p>{loading} </p>}
          {error && <p className="text-danger">{error} </p>}

          {/* Map the products and display them */}
          {products.map((product) => (
                // create a UI for each product to be displayed on
                <div className="col-md-3 justify-content-center mb-4"
                key={product.id}>
                    {/* card to display the products */}
                    <div className="card shadow card-margin">
                        {/* product image */}
                        <img
                            className="product_img mt-4 w-90"   
                            height={200}  
                                                                        
                            src={img_url + product.product_photo}
                            alt={product.product_name}
                        />
                    </div>
                    <div className="card-body">
                        <h5 className="mt-2">{product.product_name} </h5>
                        <p className="text-muted">{product.product_description} </p>
                        <b className="text-warning">{product.product_cost} KES</b> <br />

                        {/* button */}
                        <button className="btn btn-dark mt-2 w-100" onClick={() => navigate('/makepayment', {state : {product}})}>
                            Purchase Now

                        </button>
                    </div>

                </div>
          ))}
        </div>

    )
}

export default Getproduct;