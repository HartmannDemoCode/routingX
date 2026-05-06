import { useParams, useOutletContext } from "react-router";
export function NotFound(){
    const params = useParams();

    return (
        <>
        <h2>
        404 The ressource: {params["*"]} could not be found
        </h2>
        </>
    );
}
export function ShowName(){
    const {userName} = useOutletContext();
    
    return (
        <><p>Name: {userName}</p></>
    );
}
export function UpdateName(){
    const {setUserName, userName} = useOutletContext();
    return (
        <>
        <input type="text" onChange={(evt)=>setUserName(evt.target.value)} value={userName}/>
        </>
    );
}

export function Details(){
    const { id } = useParams();
    return (
        <>
        <h3>We got id: {id} </h3>
        </>
    );
}
export function Protected({children, user}){
   const {role} = user;
//    const role = "admin";
    if(role!=='admin')
        return;
    return (
        <>
            <h2>Protected content</h2>
            {children}
        </>
    )

}
export function AdminPage(){
    return (
        <>
            <p>Admin secret content</p>
        </>
    );
}
const ImageDetails = () => {
    const { id } = useParams();
    const { images } = useOutletContext();
    const image = images.find((img) => img.id === id);

    if (!image) {
        return <p>Image not found</p>;
    }

    return (
        <section className="image-details">
            <h2>{image.title}</h2>
            <img src={image.url} alt={image.title} />
            <p>{image.description}</p>
        </section>
    );

}
export {ImageDetails}