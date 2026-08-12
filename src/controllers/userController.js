const userModel = require("../models/userModel");

async function listar(req, res) {
    const users = await userModel.getUsers();
    res.json(users);
}

async function criar(req, res) {
    const { nome, email } = req.body;

    if (!nome || !email) {
        return res.status(400).json({
            message: "Nome e e-mail são obrigatórios"
        });
    }

    const user = await userModel.createUser(nome, email);

    res.status(201).json(user);
}

async function atualizar(req, res) {
    const { id } = req.params;
    const { nome, email } = req.body;

    const user = await userModel.updateUser(id, nome, email);

    if (!user) {
        return res.status(404).json({
            message: "Usuário não encontrado"
        });
    }

    res.json(user);
}

async function remover(req, res) {
    const { id } = req.params;

    const deleted = await userModel.deleteUser(id);

    if (!deleted) {
        return res.status(404).json({
            message: "Usuário não encontrado"
        });
    }

    res.status(204).send();
}

module.exports = {
    listar,
    criar,
    atualizar,
    remover
};