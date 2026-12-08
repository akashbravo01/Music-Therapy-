const express = require('express');
const mongoose = require('mongoose');
const routes = require('./routes/routes');
const cors = require('cors');
const cookieParser = require('cookie-parser');

const app = express();

app.use(cors({
    credentials: true,
    origin: ['http://localhost:4200']
}));
app.use(cookieParser());
app.use(express.json());

app.use("/api", routes);

// Example mapping for disorders and languages
const disorderSongMap = {
  "Social Anxiety Disorder(SAD)": {
    Tamil: [
      "Unakkenna Venum Sollu – Yennai Arindhaal",
      "Ennodu Nee Irundhaal – I",
      "Neethane – Minsara Kanavu",
      "Oru Naalil – Pudhupettai",
      "Vaazhkai Oru – 3"
    ],
    Kannada: [
      "Ninna Nodalento – Amma I Love You",
      "Ninna Nambide – Bell Bottom",
      "Usire Usire – Huchcha",
      "Karagide – Mungaru Male 2",
      "Nooru Janmaku – America America"
    ],
    Telugu: [
      "Pranama – Orange",
      "Kanulanu Thaake – Manam",
      "Nuvvunte Naa Jathagaa – Ishq",
      "Aakasam Ammayaithe – Gabbar Singh",
      "Yevandoi Nani Garu – MCA"
    ],
    English: [
      "Brave – Sara Bareilles",
      "Fight Song – Rachel Platten",
      "Lovely – Billie Eilish & Khalid",
      "Let It Go – Idina Menzel (Frozen)",
      "This Is Me – Keala Settle (The Greatest Showman)"
    ]
  },
  "Panic Disorder(PD)": {
    Tamil: [
      "Munbe Vaa – Sillunu Oru Kaadhal",
      "Anbil Avan – Vinnaithaandi Varuvaayaa",
      "Un Perai Sollum Pothe – Angadi Theru",
      "Aaromale – Vinnaithaandi Varuvaayaa",
      "Oru Naalil – Pudhupettai"
    ],
    Kannada: [
      "Male Ninthu Hodha Mele – Milana",
      "Nanna Kanasalli – Tirupathi Express",
      "Anisuthide Yaako Indu – Mungaru Male",
      "Belakina Kavithe – Simple Agi Ondh Love Story",
      "Preethiyinda – Paramathma"
    ],
    Telugu: [
      "Pacha Bottesina – Baahubali",
      "Yem Sandeham Ledu – Oohalu Gusagusalade",
      "Nuvvunte Naa Jathagaa – Ishq",
      "Kanulanu Thaake – Manam",
      "Chinni Chinni Aasa – Roja (Telugu version)"
    ],
    English: [
      "Weightless – Marconi Union",
      "Breathe Me – Sia",
      "Let Her Go – Passenger",
      "River Flows in You – Yiruma (Instrumental)",
      "Lost in Japan (Acoustic) – Shawn Mendes"
    ]
  },
  "Generalized anxiety disorder(GAD)": {
    Tamil: [
      "Poovukkul Olinthirukkum – Jeans",
      "Sandaliye – Bachelor",
      "Vinnaithaandi Varuvaayaa (Theme) – VTV",
      "New York Nagaram – Sillunu Oru Kaadhal",
      "En Kaadhal Solla Neramillai – Paiyaa"
    ],
    Kannada: [
      "Mussanje Veleli – Psycho",
      "Gaganave Baagi – Chandramukhi Pranasakhi",
      "Ninnindale – Milana",
      "Nee Sanihake – French Biryani",
      "Arere Avala Nagu – Amruthavarshini"
    ],
    Telugu: [
      "Nee Jathaga Nenundali – Yevadu",
      "Nuvvena – Anukokunda Oka Roju",
      "Priyathama Neevachata Kushalama – Majili",
      "Aakasam Ammayaithe – Gabbar Singh",
      "Vellipomaakey – Saahasam Swaasaga Saagipo"
    ],
    English: [
      "Someone Like You – Adele",
      "Yellow – Coldplay",
      "Holocene – Bon Iver",
      "Better Together – Jack Johnson",
      "Banana Pancakes – Jack Johnson"
    ]
  },
  "Major Depression": {
    Tamil: [
      "Suttum Vizhi Chudare – Kandukondain Kandukondain",
      "Nenjukkul Peidhidum – Vaaranam Aayiram",
      "Anbil Avan – Vinnaithaandi Varuvaayaa",
      "Thuli Thuli – Paiyaa",
      "Uyire Uyire – Bombay"
    ],
    Kannada: [
      "Onde Ondu Saari – Mungaru Male 2",
      "Ale Aleyitu – America America",
      "Kariya I Love You – Duniya",
      "Kareyole – Rangitaranga",
      "Ninna Nodalentho – Amma I Love You"
    ],
    Telugu: [
      "Manasa – Munna",
      "Kanulanu Thaake – Manam",
      "Nijanga Nenena – Kotha Bangaru Lokam",
      "Pranam – Orange",
      "Em Sandeham Ledu – Oohalu Gusagusalade"
    ],
    English: [
      "Fix You – Coldplay",
      "The Night We Met – Lord Huron",
      "Let Her Go – Passenger",
      "All I Want – Kodaline",
      "Skinny Love – Birdy"
    ]
  },
  "Manic Disorder": {
    Tamil: [
      "Enge Pogudho Vaanam – Ko",
      "Oh Penne – Vanakkam Chennai",
      "Maari Thara Local – Maari",
      "Vaadi Vaadi – Sachien",
      "Aaluma Doluma – Vedalam"
    ],
    Kannada: [
      "Tagaru Banthu Tagaru – Tagaru",
      "Bombe Helutaithe – Raajakumara",
      "Kariya I Love You – Duniya",
      "Belageddu – Kirik Party",
      "Karabuu – Pogaru"
    ],
    Telugu: [
      "Butta Bomma – Ala Vaikunthapurramuloo",
      "Cinema Choopistha Mava – Race Gurram",
      "Ringa Ringa – Arya 2",
      "Dosti – RRR",
      "Bujji – Jagame Thandhiram (Telugu)"
    ],
    English: [
      "Can’t Stop the Feeling – Justin Timberlake",
      "Uptown Funk – Mark Ronson ft. Bruno Mars",
      "Happy – Pharrell Williams",
      "Stronger – Kanye West",
      "Don’t Start Now – Dua Lipa"
    ]
  },
  "Persistent Depressive Disorder": {
    Tamil: [
      "Vizhiyile Mani Vizhiyil – Apoorva Sagodharargal",
      "En Iniya Pon Nilavae – Moodu Pani",
      "Kannodu Kanbathellam – Jeans",
      "Vinnaithaandi Varuvaayaa – Vinnaithaandi Varuvaayaa",
      "Nila Kaigirathu – Indira"
    ],
    Kannada: [
      "Neene Neene – Akash",
      "Hoo Kanasa Jokali – America America",
      "Male Haniye – Mungaru Male",
      "Ninna Nodalento – Amma I Love You",
      "Anisutide Yaako Indu – Mungaru Male"
    ],
    Telugu: [
      "Nee Kallalona – Fidaa",
      "Manasa Manasa – Munna",
      "Em Cheppanu – Oohalu Gusagusalade",
      "Priyathama – Majili",
      "Nuvve Nuvve – Nuvve"
    ],
    English: [
      "Mad World – Tears for Fears",
      "Everybody Hurts – R.E.M.",
      "The Sound of Silence – Simon & Garfunkel",
      "Creep – Radiohead",
      "Hurt – Johnny Cash"
    ]
  }
};

app.post('/predict', (req, res) => {
  const { song, language } = req.body;
  // Find the disorder for the given song and language
  let foundDisorder = null;
  for (const [disorder, langs] of Object.entries(disorderSongMap)) {
    if (langs[language] && langs[language].includes(song)) {
      foundDisorder = disorder;
      break;
    }
  }
  // If not found, fallback to first disorder
  if (!foundDisorder) {
    foundDisorder = Object.keys(disorderSongMap)[0];
  }
  // Check if language exists for the found disorder
  const songs = disorderSongMap[foundDisorder][language];
  let recommendations = [];
  if (Array.isArray(songs)) {
    recommendations = songs.filter(s => s !== song).slice(0, 5);
  }
  res.json(recommendations);
});

mongoose.connect("mongodb://127.0.0.1:27017/musictherapy")
.then(() => {
    console.log("Connected to Database");
    app.listen(5001, () => {
        console.log("App is listening on port 5001");
    });
});
