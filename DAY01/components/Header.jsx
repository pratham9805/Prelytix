


export default function Header(){
 
    const hr = new Date().getHours();
    
    if(hr>=5&&hr<=11)
        return <h2>Good Morning</h2>

    if(hr>11&&hr<=17)
        return <h2>Good Afternoon</h2>

    if(hr>17||(hr>=0&&hr<5))
        return <h2>Good Evening</h2>
}

