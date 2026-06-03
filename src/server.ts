import app from "./app";


const bootsTrap = () =>{
    try{
        app.listen(process.env.PORT, () => {
            console.log(`Server is running on port ${process.env.PORT} 🚀`);
        });
    }catch(error){
        console.error("Error starting the server:", error);
    }
}

bootsTrap();