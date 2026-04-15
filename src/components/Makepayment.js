import { useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";

const Makepayment = () => {
    //extract the location of the received request
    const {product} = useLocation().state || {};

    //Create a hook to hold phone number
    const [phone,setPhone] = useState("");
    const [message, setMessage] = useState("");

    //Create a submit function
    const submit = async (e) => {
        e.preventDefault(); //prevents default actions
        
        //Update the state using the set message function
        setMessage ("Please wait as we process!");

        //Create an object of the FormData

        const data = new FormData();
        data.append("phone", phone);
        data.append("amount", product.product_cost);

        // Post the data to the API
        const response = await axios.post("https://juliet.alwaysdata.net/api/mpesa_payment", data);

        setMessage("Please complete payment on your phone");

    }
   
    return (
        <div className="card" id="pay">

            <div className="card">
                <div className="card-body">
                    
                
                </div>

            </div>
            <h1 className="text-success" id="h1"> LIPA NA MPESA</h1>
            <p>Product Name: {product.product_name}</p>
            <p>Product Cost:{product.product_cost}</p>

            <form onSubmit={submit}>
                {message}  <br />
                <input 
                    type="text"
                    placeholder="Enter your Phone number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                />
                <br /> <br />
                <button className="btn btn-dark">Make Payment</button>
            </form>
        </div>
    );

};
export default Makepayment