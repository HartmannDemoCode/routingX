import { useState } from "react";
import {login, getData} from '../../../apiReader'
const Login = () => {
    const [formInput, setFormInput] = useState({username:'',password:''})
    const handleChange = (evt) => {
        const {name, value} = evt.target;
        setFormInput({...formInput, [name]:value})
    }
    const handleSubmit = (evt) => {
        evt.preventDefault();
        login(formInput);
    }

    return (
        <>
        <form onSubmit={handleSubmit}>
            <input type="text" name="username" value={formInput.username} onChange={handleChange} placeholder="enter username"/>
            <input type="text" name="password" value={formInput.password} onChange={handleChange} placeholder="enter password"/>
            <button type="submit">Login</button>
        </form>
        <button onClick={()=>getData("auth/userprotected")}>get data</button>
        </>
    );
};
export default Login;