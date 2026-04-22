const express = require('express');
const fetch = require('node-fetch');
const app = express();
app.use(express.json());

app.post('/', async (req, res) => {
  try {
    const text = req.body.text || '';
    const response = await fetch(
      'https://api.sarvam.ai/text-to-speech',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'api-subscription-key': process.env.SARVAM_KEY
        },
        body: JSON.stringify({
          inputs: [text],
          target_language_code: 'ml-IN',
          speaker: 'meera',
          model: 'bulbul:v1',
          pitch: 0,
          pace: 1.0,
          loudness: 1.5
        })
      }
    );
    const data = await response.json();
    const audio = Buffer.from(data.audios[0], 'base64');
    res.set('Content-Type', 'audio/wav');
    res.send(audio);
  } catch(err) {
    console.error(err);
    res.status(500).json({error: err.message});
  }
});

app.listen(process.env.PORT || 3000);
