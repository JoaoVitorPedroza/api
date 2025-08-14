
const express = require('express');
const app = express();

const PORT = 5000;


app.use(express.json());


let items = [];

let nextId = 1;


app.get('/', (req, res) => {
  res.send('API de Lista de Compras');
});

app.get('/items', (req, res) => {
  const { type } = req.query;

  if (type) {
    const filteredItems = items.filter(item => item.type === type);
    return res.json(filteredItems);
  }

  res.json(items);
});

app.get('/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const item = items.find(i => i.id === id);

  if (!item) {

    return res.status(404).send('Item não encontrado.');
  }

  res.json(item);
});



app.post('/items', (req, res) => {
  const { name, quantity, type } = req.body;


  if (!name || !quantity || !type) {
    return res.status(422).send('Todos os campos (name, quantity, type) são obrigatórios.');
  }


  if (!Number.isInteger(quantity) || quantity <= 0) {
    return res.status(422).send('A quantidade deve ser um número inteiro positivo.');
  }

  const existingItem = items.find(item => item.name === name);
  if (existingItem) {
    return res.status(409).send('Já existe um item com este nome na lista.');
  }

  const newItem = {
    id: nextId++,
    name,
    quantity,
    type
  };

  items.push(newItem);


  res.status(201).json(newItem);
});

app.put('/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { name, quantity, type } = req.body;

  const itemIndex = items.findIndex(item => item.id === id);
  if (itemIndex === -1) {
    return res.status(404).send('Item não encontrado.');
  }

  if (name) {
    const existingItem = items.find((item, index) => item.name === name && index !== itemIndex);
    if (existingItem) {
      return res.status(409).send('Já existe um item com este nome na lista.');
    }
    items[itemIndex].name = name;
  }
  if (quantity) {
    if (!Number.isInteger(quantity) || quantity <= 0) {
      return res.status(422).send('A quantidade deve ser um número inteiro positivo.');
    }
    items[itemIndex].quantity = quantity;
  }
  if (type) {
    items[itemIndex].type = type;
  }

  res.status(200).json(items[itemIndex]);
});


app.delete('/items/:id', (req, res) => {
  const id = parseInt(req.params.id);

  const itemIndex = items.findIndex(item => item.id === id);
  if (itemIndex === -1) {
    return res.status(404).send('Item não encontrado.');
  }

  items.splice(itemIndex, 1);


  res.status(204).send();
});


app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});