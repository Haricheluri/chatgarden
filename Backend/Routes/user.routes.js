import { RegisterUser} from "../Controller/user.controller.js";
import { loginUser } from "../Controller/user.controller.js";
import { fetchUsers } from "../Controller/user.controller.js";
import { authmiddleware } from "../middleware/authmiddleware.js";

export function userRoute(app){
    app.post('/api/user',RegisterUser);
    app.post('/api/login',loginUser);
    app.get('/api/users',authmiddleware,fetchUsers)
}

