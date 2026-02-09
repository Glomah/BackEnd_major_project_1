import router from 'express';
import {createNewPurchase, createPurchaseTable, getAllOrders, getById, deleteOrderById} from '../controller/purchases.controller.js';

const purchaseRouter = router();

purchaseRouter.route('/')
.get(getAllOrders)
.post(createPurchaseTable)

purchaseRouter.route('/:orderId')
.get(getById)
.delete(deleteOrderById)


export default purchaseRouter;