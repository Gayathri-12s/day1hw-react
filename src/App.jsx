
import './App.css';
import images from "./images/john.jpg";
function App() {
  let personName = "John Doe";
  let description = "A passionate web developer.";

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div className='card' style={{border:"2px solid black", padding:"20px", backgroundColor:"#fdfafaff", textAlign:"center", width:"500px"}}>
        <img src = {images} className = "img-fluid mx-auto" alt = "Responsive Image" width = "150" height = "150" style={{borderRadius: "50%", marginBottom:"10px"}}/>
        <h2>{personName}</h2>



        <img src = "https://webpobdesign.com/assets/blog/gFhEQcAna0621.jpg" className = "img-fluid mx-auto" alt = "Responsive Image" style={{       marginTop:"20px", marginBottom:"10px", width:"250px" , height:"250px"} }/>
        <p>{description}</p>



        </div> 
        </div>
  );
}

export default App;
