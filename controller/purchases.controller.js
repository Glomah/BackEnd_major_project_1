import shopdata from '../model/connect.js';
import {orders, insertOrders, selectOrders_Choices} from '../model/purchases.model.js';

const createPurchaseTable = shopdata.run(orders, (err) => {
    if (err) {
        console.error('could not create order table', err);
    } else {
        console.log('Table created or already exist');
    }
});

const createNewPurchase = (req, res) => {
    const {userId, bookId, amount_paid, payment_reference} = req.body;

    shopdata.run(insertOrders, [userId, bookId, amount_paid, payment_reference], (err) => {
        if (err) {
            console.error('Could not insert purchase', err);
            res.status(500).send('Error creating purchase');
        } else {
            console.log('Purchase created successfully');
            res.send('Purchase created successfully');
        }
    });
}

const getAllOrders = (req, res) => {
    shopdata.all(selectOrders_Choice, [], (err, rows) => {
        if (err) {
            console.error('Could not fetch order', err);
            res.status(500).send('Error fetching out orders');
        } else {
            res.json(rows);
        }
    });
}

const getById = (req, res) => {
    const {orderId} = req.params;
    shopdata.get(selectById, [orderId], (err, rows) => {
        if (err) {
            console.error('Could not fetch order', err);
            res.status(500).send('Error fetching order');
        } else {
            res.json(rows                               );
        }
    });
}

const deleteOrderById = (req, res) => {
    const {orderId} = req.params;
    shopdata.run(deleteOrder, [orderId], function (err) {
        if (err) {
            console.error("Error", err.message);
            res.status(500).send("Error deleting order");
        } else {
            console.log(`An order has been deleted with the ID ${this.lastID}`);
            res.send(`Order has been deleted successfully`);
        }
    }); 
}


export {createNewPurchase, createPurchaseTable, getAllOrders, getById, deleteOrderById}