const express = require('express');
const mongoose = require('mongoose');
const contractRoutes = require('./routes/contract-routes');
const { graphqlHTTP } = require('express-graphql');
const { schema, root } = require('./graphql/schema');

const app = express();
app.set("view engine", "ejs"); // Налаштування шаблонізатора 
app.use(express.urlencoded({ extended: true })); // Для парсингу даних з форм
app.use(express.json());

const PORT = 3000;
// ВАЖЛИВО: Замініть цей рядок на ваш реальний URI підключення до MongoDB Atlas
const db = "mongodb+srv://Nightcore:3897@back-stud.89zrtk9.mongodb.net/?appName=back-stud";

mongoose.connect(db)
  .then(() => console.log("Connected to DB"))
  .catch((error) => console.log(error));

app.listen(PORT, (error) => {
  error ? console.log(error) : console.log(`Listening on port ${PORT}`);
});

// Перенаправлення з кореня на список договорів
app.get('/', (req, res) => {
  res.redirect('/contracts');
});

app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true // Вмикає зручний графічний інтерфейс для тестування у браузері
}));
// Підключення роутів
app.use(contractRoutes);