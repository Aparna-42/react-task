import '../styles/Greeting.css'

const Greeting=({text})=>{

    const hours = new Date().getHours();
    let greeting;
    if (hours < 12) greeting = 'good morning';
    else if (hours < 18) greeting = 'good afternoon';
    else greeting = 'good evening';

    return (
        <>
            <h1>{greeting} {text}</h1>
            <img src="/KTU.jpg" alt="Greeting Image" />
        </>
    )
}

export default Greeting