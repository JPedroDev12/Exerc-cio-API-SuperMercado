const express = require("express");
const app = express();

app.use(express.json())

let produtos = []

let idProduto = 1;

app.get('/produtos', (req, res) => {
    res.json(produtos);
})

// Criando Produto

app.post('/produtos', (req, res) => {
    const { nome, preco, categoria, disponivel } = req.body;

    if (!nome || nome.trim() === '' || !preco || preco <= 0 || !categoria || categoria.trim() === '') { // Obrigando a ter nome, um preço maior que 0 e uma categoria
        return res.status(400).json ({
            erro: 'Campos não preenchidos corretamente'
        })
    }

    const novoProduto = {
        id: idProduto,
        nome,
        preco,
        categoria,
        disponivel: disponivel ?? true // se não vier nada, o padrão será true
    }

    produtos.push(novoProduto);
    idProduto++

    res.status(201).json(novoProduto) // Resposta do Sucesso
})

// Pegando produto pelo id

app.get('/produtos/:id', (req, res) => {
    const id = parseInt(req.params.id); // convertendo string em numero
    const produto = produtos.find((p) => p.id === id); // procurando o id do produto de acordo com o id da URL

    if (!produto) { // fazendo o erro caso não tenha encontrado o produto
        return res.status(404).json({ // produto não existente
            erro: 'Produto inexistente ou não encontrado'
        });
    }

    res.json(produto)

})

// Atualizando Produto

app.put('/produtos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { nome, preco, categoria, disponivel } = req.body;

    const produto = produtos.find((p) => p.id === id);

    if (!produto) {
        return res.status(404).json({
            erro: 'Produto inexistente ou não encontrado'
        })
    };
    //Regra de Negocio
    if (!nome || nome.trim() === '' || !preco || preco <= 0 || !categoria || categoria.trim() === '') { // Obrigando a ter nome, um preço maior que 0 e uma categoria
        return res.status(400).json ({
            erro: 'Campos não preenchidos corretamente'
        })
    }

    produto.nome = nome;
    produto.preco = preco;
    produto.categoria = categoria;
    produto.disponivel = disponivel ?? produto.disponivel
    
    res.json(produto)
})

app.delete('/produtos/:id', (req, res) => {
    
    const id = parseInt(req.params.id)
    const index = produtos.findIndex((p) => p.id === id); //aqui ele procura a posição do id, ou seja, ele vai na array(ou table) "produtos", dentro dela ele vai procurar o id de acordo com o id da URL
    
    if (index === -1) {
        return res.status(404).json({
            erro: 'Produto não Encontrado'
        }) 
    }

    produtos.splice(index, 1) // splice é usado para remover, substituir ou adicionar elementos em uma array,ou seja, ele pega o index q a gente fez (no caso a posição do item q a gente quer apagar) e pega quantos item eu quero apagar, nesse caso é apenas 1 

    res.json({
        mensagem: 'Produto Removido'
    })
});

app.listen(3000, () => {
    console.log("Servidor online porta 3000");

})