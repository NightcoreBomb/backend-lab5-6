const express = require('express');
const Contract = require('../models/contract');
const router = express.Router();

// 1. Отримання всіх договорів (Read)
router.get('/contracts', (req, res) => {
  Contract.find().sort({ createdAt: -1 })
    .then(contracts => res.render('index', { contracts, title: 'Всі договори' }))
    .catch(error => res.status(500).send(error.message));
});

// 2. Отримання одного договору
router.get('/contracts/:id', (req, res) => {
  Contract.findById(req.params.id)
    .then(contract => res.render('contract', { contract, title: 'Договір' }))
    .catch(error => res.status(500).send(error.message));
});

// 3. Сторінка додавання (Create)
router.get('/add-contract', (req, res) => {
  res.render('add-contract', { title: 'Додати договір' });
});

router.post('/add-contract', (req, res) => {
  const { clientName, contractType, validityPeriod } = req.body;
  
  // Серверна перевірка: чи взагалі передали дату
  if (!validityPeriod) {
      return res.status(400).send("Помилка: Необхідно вказати термін дії (дату)!");
  }

  const contract = new Contract({ clientName, contractType, validityPeriod });
  
  contract.save()
    .then(() => res.redirect('/contracts'))
    .catch(error => res.status(500).send(error.message));
});

// 4. Сторінка редагування (Update)
router.get('/edit/:id', (req, res) => {
  Contract.findById(req.params.id)
    .then(contract => res.render('edit-contract', { contract, title: 'Редагувати договір' }))
    .catch(error => res.status(500).send(error.message));
});

// Використовуємо POST для оновлення даних з HTML-форми
router.post('/edit/:id', (req, res) => {
  const { clientName, contractType, validityPeriod } = req.body;
  Contract.findByIdAndUpdate(req.params.id, { clientName, contractType, validityPeriod })
    .then(() => res.redirect(`/contracts/${req.params.id}`))
    .catch(error => res.status(500).send(error.message));
});

// 5. Видалення (Delete)
router.delete('/contracts/:id', (req, res) => {
  Contract.findByIdAndDelete(req.params.id)
    .then(() => res.sendStatus(200))
    .catch(error => res.status(500).send(error.message));
});

// 6. Роут для виведення інформації у вигляді JSON 
router.get('/api/contracts', (req, res) => {
  Contract.find()
    .then(contracts => res.status(200).json(contracts))
    .catch(error => res.status(500).json({ error: error.message }));
});

module.exports = router;