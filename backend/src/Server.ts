import app from "./App";
import "dotenv/config";

const port =  process.env.PORT || 9999

app.listen(port, () =>{
  console.log(`Server is running... Listening on port ${port}.`)
})
