const uuid = require('uuid').v4;
const bcrypt = require('bcrypt');

const users = [
    {
        id: '1',
        name: "Bruno",
        email: "bruno@gmail.com",
        password: "123"
    },
    {
        id: '2',
        name: "Pedro",
        email: "pedro@gmail.com",
        password: "123"
    },

]

module.exports = {
    getAllUsers: () => {
        return users;
    },

    getUserById: (id) => {
        return users.find(user => user.id === id);
    },

    getUserByEmail: (email) => {
        return users.find(user => user.email === email);
    },

    createUser: (name, email, password) => {
        const newUser = {
            id: uuid(),
            name,
            email,
            password: bcrypt.hashSync(password, 10)
        };
        users.push(newUser);
        return newUser;
    },
}