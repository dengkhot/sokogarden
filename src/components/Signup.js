import {Link} from 'react-router-dom'; //It is used for navigation or routing
import {useState} from 'react';//It is used for state management 
import axios from "axios"; //It is used to access the API
const Signup = () => {
    // Initialize the hooks
    const [username,setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [phone, setPhone] = useState("");

    const [success,setSuccess] = useState("");
    const [error,setError] = useState("");
    const [loading,setLoading] = useState("");

    // An arrow function to submit user data
    const submit = async (e) => {
        e.preventDefault(); //Prevent default javascript actions eg.submit

        // update state of app to be..
        setLoading("Please wait as we upload your data")

        try{
            //let the user enter their details
            //Update the user details using the hooks
            //create an object called Formdata()
            const data = new FormData();
            data.append('username',username); //first is key second is value
            data.append('email', email);
            data.append('passwd',password);
            data.append('phone',phone);

            console.log({username, email, password, phone});

            //post the data to the api
            //create an object to store the API details
            const response = await axios.post("https://juliet.alwaysdata.net/api/signup", data,
                
            );

            // set the state to be loading
            setLoading("Loading")
            setSuccess(response.data.message)



            //Clear the input fields
            setUsername("");
            setEmail("");
            setPassword("");
            setPhone("");

        } catch(error) {

            setLoading("");//Update loading hook to be empty
            setError(error.message);
            
        }
    }

    return (
         <div className="row justify-content-center mt-4">
            <div className="col-md-6 card shadow pd-4" id='signup'>

                <h2>Sign Up</h2>
                <form onSubmit={submit}>
                    {loading}
                    {error}
                    {success}




                    <input type="text" 
                    className = "form-control"
                     value={username} 
                    onChange={(e) => setUsername (e.target.value)} 
                    placeholder="Enter Username"
                    required/>
                    <br />

                    <input type="email"
                     className="form-control" 
                     value={email}
                     onChange={(e) => setEmail(e.target.value)}
                     placeholder="Enter email.." 
                      required />
                    <br />

                    <input type="password" 
                    className="form-control" 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password.."
                     required />
                    <br />

                    <input type="text" 
                    className="form-control" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter phone number.." 
                    required />
                    <br />

                    <button type="submit"  className="btn btn-primary">
                        Sign up
                    </button>

                </form>

                Already have an account? <Link to='/signin'>Sign In</Link>

            </div>
        </div>
    )

}

export default Signup;