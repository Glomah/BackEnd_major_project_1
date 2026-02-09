import router from 'express';
import { createNewUser, getAllUsers} from '../controller/users.controller.js';

const userRouter = router();

userRouter.route('/')
    .get(getAllUsers)
    .post(createNewUser)

export default userRouter;

