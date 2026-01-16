import { useNavigate } from "react-router-dom";

function Home(){
    const navigate=useNavigate();

    const goToAbout=()=>{
        navigate("/About");
    }


// const Home=()=>{
    return(
        <>
        <h1>This Is Home Page</h1>

           
           <div id="demo" class="carousel slide" data-bs-ride="carousel">
        <div class="carousel-indicators">
    <button type="button" data-bs-target="#demo" data-bs-slide-to="0" class="active"></button>
    <button type="button" data-bs-target="#demo" data-bs-slide-to="1" class="active"></button>
    <button type="button" data-bs-target="#demo" data-bs-slide-to="2" class="active"></button>
        </div>

        <div class="carousel-inner">
            <div class="carousel-item active">
                <img src="knight.jpg" alt="logo" class="d-block w-100" height="300" width="300"/>
            </div>
            <div class="carousel-item">
           <img src="project.jpg" alt="2nd-logo" class="d-block w-100" height="300" width="300"/>
            </div>
            <div class="carousel-item">
                <img src="Project-image.jpg" alt="logo" class="d-block w-100" height="300" width="300"/>
            </div>
        </div>

        <button class="carousel-control-prev" type="button" data-bs-target="#demo" data-bs-slide="prev">
            <span class="carousel-control-prev-icon"></span>
        </button>
        <button class="carousel-control-next" type="button" data-bs-target="#demo" data-bs-slide="next">
            <span class="carousel-control-next-icon"></span>
        </button>
    </div> 
    <button onClick={goToAbout}>Click About</button>
        </>
    )
}

export default Home;