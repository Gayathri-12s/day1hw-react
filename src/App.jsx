
import './App.css';
import images from "./images/john.jpg";
function App() {
  let personName = "John Doe";
  let description = "A passionate web developer.";

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div className='card' style={{border:"2px solid black", padding:"20px", backgroundColor:"#fdfafaff", textAlign:"center"}}>
        <img src = {images} className = "img-fluid" alt = "Responsive Image" width = "200" height = "200" style={{borderRadius: "50%", marginBottom:"10px"}}/>
        <h2>{personName}</h2>



        <img src = "https://media.licdn.com/dms/image/v2/D4D16AQEDm37BGsQJXQ/profile-displaybackgroundimage-shrink_200_800/profile-displaybackgroundimage-shrink_200_800/0/1696091971959?e=2147483647&v=beta&t=Zg01OvaqeNhrdZv1gbsm10tkQoet092RPNMtF40Lkow" className = "img-fluid" alt = "Responsive Image" width = "200" height = "200" style={{borderRadius: "50%", marginBottom:"10px"} }/>
        <p>{description}</p>



        </div> 
        </div>
  );
}

export default App;
