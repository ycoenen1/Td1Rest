var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', async function(req, res, next) {

  var modeles =  await fetch('http://localhost:1337/api/Modeles?populate=*').then((res) => res.json());

  res.render('index', { title: 'Modeles', modeles: modeles });
});


router.get('/marques/', async function(req, res, next) {
  var reponse = await fetch('http://localhost:1337/api/Marques/').then((res) => res.json());

  res.render('marques', { title:'Marques',reponse: reponse });
});
router.get('/energies/', async function(req, res, next) {
  var reponse = await fetch('http://localhost:1337/api/Energies').then((res) => res.json());
  res.render('energies', { title:'Energies',reponse: reponse });
});
router.post('/modifEnergie/:documentId', async function (req, res) {
  const { documentId } = req.params;
  const { Name, Description } = req.body;

  await fetch(`http://localhost:1337/api/Energies/${documentId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ data: { Name, Description } })
  });

  res.redirect('/energies');
});
router.get('/modifEnergie/:documentId', async function (req, res, next) {
  const { documentId } = req.params;

  const reponse = await fetch(`http://localhost:1337/api/Energies/${documentId}`)
      .then((r) => r.json());

  res.render('modifEnergie', { title: 'Energie', energie: reponse.data });
});
router.get('/supprimerEnergie/:documentId', async function (req, res) {
  const { documentId } = req.params;

  const reponse = await fetch(`http://localhost:1337/api/energies/${documentId}`, {
    method: 'DELETE',
  });

  if (!reponse.ok) {
    console.log('Erreur Strapi :', reponse.status, await reponse.text());
  }

  res.redirect('/energies');
});
router.get('/voiture/', async function(req, res, next) {
  var reponse = await fetch('http://localhost:1337/api/Modeles?populate=:documentId').then((res) => res.json());

  res.render('voiture', { title:'Marques',reponse: reponse });
});
router.get('/ajouterEnergie', function (req, res) {
  res.render('ajouterEnergie', { title: 'Energie' });
});

router.post('/ajouterEnergie', async function (req, res) {
  const { Name, Description } = req.body;

  const reponse = await fetch('http://localhost:1337/api/energies', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ data: { Name, Description } })
  });

  if (!reponse.ok) {
    console.log('Erreur Strapi :', reponse.status, await reponse.text());
  }

  res.redirect('/energies');
});
router.get('/ajouterMarque', function (req, res) {
  res.render('ajouterMarque', { title: 'Marque' });
});

router.post('/ajouterMarque', async function (req, res) {
  const { Name, Description } = req.body;

  const reponse = await fetch('http://localhost:1337/api/marques', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ data: { Name, Description } })
  });

  if (!reponse.ok) {
    console.log('Erreur Strapi :', reponse.status, await reponse.text());
  }

  res.redirect('/marques');
});
router.post('/modifMarque/:documentId', async function (req, res) {
  const { documentId } = req.params;
  const { Name, Description } = req.body;

  await fetch(`http://localhost:1337/api/Marques/${documentId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ data: { Name, Description } })
  });

  res.redirect('/marques');
});
router.get('/modifMarque/:documentId', async function (req, res, next) {
  const { documentId } = req.params;

  const reponse = await fetch(`http://localhost:1337/api/Marques/${documentId}`)
      .then((r) => r.json());

  res.render('modifMarque', { title: 'Marque', marque: reponse.data });
});
router.get('/supprimerMarque/:documentId', async function (req, res) {
  const { documentId } = req.params;

  const reponse = await fetch(`http://localhost:1337/api/Marques/${documentId}`, {
    method: 'DELETE',
  });

  if (!reponse.ok) {
    console.log('Erreur Strapi :', reponse.status, await reponse.text());
  }

  res.redirect('/marques');
});
router.get('/supprimerModele/:documentId', async function (req, res) {
  const { documentId } = req.params;

  const reponse = await fetch(`http://localhost:1337/api/Modeles/${documentId}`, {
    method: 'DELETE',
  });

  if (!reponse.ok) {
    console.log('Erreur Strapi :', reponse.status, await reponse.text());
  }

  res.redirect('/');
});




module.exports = router;
