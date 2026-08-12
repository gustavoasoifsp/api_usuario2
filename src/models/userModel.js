const db = require("../database/connection");

async function getUsers() {
    const [rows] = await db.query(
        "SELECT * FROM users ORDER BY id"
    );

    return rows;
}

async function createUser(nome, email) {
    const [result] = await db.execute(
        "INSERT INTO users (nome, email) VALUES (?, ?)",
        [nome, email]
    );

    return {
        id: result.insertId,
        nome,
        email
    };
}

async function updateUser(id, nome, email) {
    const [result] = await db.execute(
        "UPDATE users SET nome = ?, email = ? WHERE id = ?",
        [nome, email, id]
    );

    return result.affectedRows > 0
        ? { id, nome, email }
        : null;
}

async function deleteUser(id) {
    const [result] = await db.execute(
        "DELETE FROM users WHERE id = ?",
        [id]
    );

    return result.affectedRows > 0;
}

module.exports = {
    getUsers,
    createUser,
    updateUser,
    deleteUser
};
