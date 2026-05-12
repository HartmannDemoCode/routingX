import { useState, useEffect } from 'react'
import { fetchFromServer } from '../../../apiReader';

const DataViewer = () => {
    const [dataFromServer, setDataFromServer] = useState({msg:''});
    useEffect(()=>{
        (async () => {
            const data =  await fetchFromServer('userprotected');
            setDataFromServer(data);
        })();
    });
    return (
       <>
        <h1>Data: {dataFromServer.msg}</h1>
       </> 
    );
}
export default DataViewer;