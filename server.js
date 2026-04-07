const express = require('express');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const app = express();

app.use(express.json());
app.use(cors());

const pacientes = ['ABCD850101HDFMLC08', 'EFGH910202XYZ123'];

app.post('/consulta-curp', (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({error: 'Token requerido'});
    jwt.verify(token, 'mipui2026secret');
    
    const { curp, id_consulta } = req.body.consulta;
    const existe = pacientes.includes(curp);
    
    res.json({
      id_consulta,
      resultado: { 
        coincidencia: existe,
        timestamp: new Date().toISOString()
      }
    });
  } catch (e) {
    res.status(401).json({ error: 'JWT inválido' });
  }
});

app.get('/health-check', (req, res) => {
  res.json({ status: 'OK', message: '🚀 PUI David Ready 2026!' });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`PUI running on port ${port}`));
