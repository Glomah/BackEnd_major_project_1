import shopdata from '../model/connect.js';
import {AddUser, insertUser, selectUsers} from '../model/user.models.js';

const createUsersTable = shopdata.run(AddUser, (err) => {
    if (err) {
        console.error('Could not create table', err);
    } else {
        console.log('Table created or already exists');
    }
}); 

const createNewUser = async (req, res) => {
    const { name, email, password_hash, role } = req.body;
    // const { password: hashedPassword } = await registerUser(password);
    shopdata.run(insertUser, [name, email, password_hash, role || 'users'], (err) => {
        if (err) {
            console.error('Could not insert user', err);
            res.status(500).send('Error creating user');
        } else {
            console.log('User inserted successfully');
            res.send('User created successfully');
        }
    });
}

const getAllUsers = (req, res) => {
    shopdata.all(selectUsers, [], (err, rows) => {
        if (err) {
            console.error('Could not fetch users', err);
            res.status(500).send('Error fetching users');
        } else {
            res.json(rows);
        }
    });
}

export { createUsersTable, createNewUser, getAllUsers };