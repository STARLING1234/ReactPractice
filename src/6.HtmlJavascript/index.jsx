function index(){

    function handleDark(){
        document.body.style.backgroundColor = 'black';
        document.body.style.color = 'white'
    }

    function handleLight(){
        document.body.style.backgroundColor = 'white';
        document.body.style.color = 'black'
    }
    
    return(
        <div className="m-4 d-flex justify-content-around align-items-center">
            <button onClick={handleDark}>DarkMode</button>
            <button onClick={handleLight}>LightMode</button>
        </div>
    )
}

export default index;