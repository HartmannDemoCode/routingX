import {useState} from 'react';
import {login} from '../../../apiReader';
export default function Login(){
    const [credentials, setCredentials] = useState({username:'', password:''});
    
    const handleChange = (evt) => {
        const {name, value} = evt.target;
        setCredentials((prev)=>{return {...prev, [name]:value}});
    }

    const handleSubmit = async (evt) => {
        evt.preventDefault();
        console.log('Credentials: ',credentials);
        const data = await login(credentials);
        console.log(data)
    }

    return (
        <>
        <form onSubmit={handleSubmit}>
            <input name="username" type="text" value={credentials.username} onChange={handleChange} placeholder="skriv username" />
            <input name="password" type="text" value={credentials.password} onChange={handleChange} placeholder="skriv password" />
            <button type="submit">Login</button>
        </form>
        </>
    );
}