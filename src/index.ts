import { createServer } from "node:http";

import { sendResponse } from "./utils";
import { orderRoute } from "./routes/orders.route";

const server = createServer((req, res) => {
    const url = req.url ?? "/";
    if(url === "/"){
        sendResponse(res, {message: "Greetings from the backend!", data: null},200);
        return
    }
 else{
     sendResponse(res, {message: "Not Found :C", data: null},404);
 }
 if (url.startsWith("/order")) {
    orderRoute(req,res);
    return
 }
});
const PORT = 3000;
server.listen(PORT, () =>{
  console.log(`server running at port ${PORT}`)
});
