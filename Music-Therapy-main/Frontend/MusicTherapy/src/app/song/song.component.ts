import { Component, OnInit } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { HttpClient } from '@angular/common/http';
import { NgForm } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-song',
  templateUrl: './song.component.html',
  styleUrls: ['./song.component.css']
})
export class SongComponent implements OnInit {
  disorders: any[] = [];
  song !: string;
  id !: String;
  name !: string;
  youtubeUrl: SafeResourceUrl | null = null;
  recommendations: any;
  recommendedSong: any;
  email: string;
  selectedHr: any = null;
  selectedMin: any = null;
  selectedAmPm: any = null;
  languages = ['English', 'Kannada', 'Tamil', 'Telugu'];
  selectedLanguage = 'English'; // default
  showDropdown = false;
  moreSongs: string[] = [];

  songMap: any = {
    "Social Anxiety Disorder(SAD)": {
      Tamil: {
        main: "Thuli Thuli",
        more: [
          "Unakkenna Venum Sollu – Yennai Arindhaal",
          "Ennodu Nee Irundhaal – I",
          "Neethane – Minsara Kanavu",
          "Oru Naalil – Pudhupettai",
          "Vaazhkai Oru"
        ]
      },
      Kannada: {
        main: "Ninna Nodalenthu",
        more: [
          "Ninna Nodalento – Amma I Love You",
          "Ninna Nambide – Bell Bottom",
          "Usire Usire – Huchcha",
          "Karagide – Mungaru Male 2",
          "Nooru Janmaku – America America"
        ]
      },
      Telugu: {
        main: "Nee Kallathoti",
        more: [
          "Pranama – Orange",
          "Kanulanu Thaake – Manam",
          "Nuvvunte Naa Jathagaa – Ishq",
          "Aakasam Ammayaithe – Gabbar Singh",
          "Yevandoi Nani Garu – MCA"
        ]
      },
      English: {
        main: "Let It Be",
        more: [
          "Brave – Sara Bareilles",
          "Fight Song – Rachel Platten",
          "Lovely – Billie Eilish & Khalid",
          "Let It Go – Idina Menzel (Frozen)",
          "This Is Me – Keala Settle (The Greatest Showman)"
        ]
      }
    },
    "Panic Disorder(PD)": {
      Tamil: {
        main: "Pachai Nirame",
        more: [
          "Munbe Vaa – Sillunu Oru Kaadhal",
          "Anbil Avan – Vinnaithaandi Varuvaayaa",
          "Un Perai Sollum Pothe – Angadi Theru",
          "Aaromale – Vinnaithaandi Varuvaayaa",
          "Oru Naalil – Pudhupettai"
        ]
      },
      Kannada: {
        main: "Anisuthide",
        more: [
          "Male Ninthu Hodha Mele – Milana",
          "Nanna Kanasalli – Tirupathi Express",
          "Anisuthide Yaako Indu – Mungaru Male",
          "Belakina Kavithe – Simple Agi Ondh Love Story",
          "Preethiyinda – Paramathma"
        ]
      },
      Telugu: {
        main: "Priyathama",
        more: [
          "Pacha Bottesina – Baahubali",
          "Yem Sandeham Ledu – Oohalu Gusagusalade",
          "Nuvvunte Naa Jathagaa – Ishq",
          "Kanulanu Thaake – Manam",
          "Chinni Chinni Aasa – Roja (Telugu version)"
        ]
      },
      English: {
        main: "Don't Stop Believin'",
        more: [
          "Weightless – Marconi Union",
          "Breathe Me – Sia",
          "Let Her Go – Passenger",
          "River Flows in You – Yiruma (Instrumental)",
          "Lost in Japan (Acoustic) – Shawn Mendes"
        ]
      }
    },
    "Generalized anxiety disorder(GAD)": {
      Tamil: {
        main: "Pookkal Pookkum",
        more: [
          "Poovukkul Olinthirukkum – Jeans",
          "Sandaliye – Bachelor",
          "Vinnaithaandi Varuvaayaa (Theme) – VTV",
          "New York Nagaram – Sillunu Oru Kaadhal",
          "En Kaadhal Solla Neramillai – Paiyaa"
        ]
      },
      Kannada: {
        main: "Noorondu Nenapu",
        more: [
          "Mussanje Veleli – Psycho",
          "Gaganave Baagi – Chandramukhi Pranasakhi",
          "Ninnindale – Milana",
          "Nee Sanihake – French Biryani",
          "Arere Avala Nagu – Amruthavarshini"
        ]
      },
      Telugu: {
        main: "Jaamu Raatiri",
        more: [
          "Nee Jathaga Nenundali – Yevadu",
          "Nuvvena – Anukokunda Oka Roju",
          "Priyathama Neevachata Kushalama – Majili",
          "Aakasam Ammayaithe – Gabbar Singh",
          "Vellipomaakey – Saahasam Swaasaga Saagipo"
        ]
      },
      English: {
        main: "Here Comes the Sun",
        more: [
          "Someone Like You – Adele",
          "Yellow – Coldplay",
          "Holocene – Bon Iver",
          "Better Together – Jack Johnson",
          "Banana Pancakes – Jack Johnson"
        ]
      }
    },
    "Major Depression": {
      Tamil: {
        main: "Munbe Vaa",
        more: [
          "Suttum Vizhi Chudare – Kandukondain Kandukondain",
          "Nenjukkul Peidhidum – Vaaranam Aayiram",
          "Anbil Avan – Vinnaithaandi Varuvaayaa",
          "Thuli Thuli – Paiyaa",
          "Uyire Uyire – Bombay"
        ]
      },
      Kannada: {
        main: "Bombe Helutaite",
        more: [
          "Onde Ondu Saari – Mungaru Male 2",
          "Ale Aleyitu – America America",
          "Kariya I Love You – Duniya",
          "Kareyole – Rangitaranga",
          "Ninna Nodalentho – Amma I Love You"
        ]
      },
      Telugu: {
        main: "Kalusukovalani",
        more: [
          "Manasa – Munna",
          "Kanulanu Thaake – Manam",
          "Nijanga Nenena – Kotha Bangaru Lokam",
          "Pranam – Orange",
          "Em Sandeham Ledu – Oohalu Gusagusalade"
        ]
      },
      English: {
        main: "Fix You",
        more: [
          "The Night We Met – Lord Huron",
          "Let Her Go – Passenger",
          "All I Want – Kodaline",
          "Skinny Love – Birdy",
          "Fix You – Coldplay"
        ]
      }
    },
    "Manic Disorder": {
      Tamil: {
        main: "Uyire",
        more: [
          "Enge Pogudho Vaanam – Ko",
          "Oh Penne – Vanakkam Chennai",
          "Maari Thara Local – Maari",
          "Vaadi Vaadi – Sachien",
          "Aaluma Doluma – Vedalam"
        ]
      },
      Kannada: {
        main: "Belageddu",
        more: [
          "Tagaru Banthu Tagaru – Tagaru",
          "Bombe Helutaithe – Raajakumara",
          "Kariya I Love You – Duniya",
          "Belageddu – Kirik Party",
          "Karabuu – Pogaru"
        ]
      },
      Telugu: {
        main: "Butta Bomma",
        more: [
          "Butta Bomma – Ala Vaikunthapurramuloo",
          "Cinema Choopistha Mava – Race Gurram",
          "Ringa Ringa – Arya 2",
          "Dosti – RRR",
          "Bujji – Jagame Thandhiram (Telugu)"
        ]
      },
      English: {
        main: "Happy",
        more: [
          "Can’t Stop the Feeling – Justin Timberlake",
          "Uptown Funk – Mark Ronson ft. Bruno Mars",
          "Happy – Pharrell Williams",
          "Stronger – Kanye West",
          "Don’t Start Now – Dua Lipa"
        ]
      }
    },
    "Persistent Depressive Disorder": {
      Tamil: {
        main: "Kannalane",
        more: [
          "Vizhiyile Mani Vizhiyil – Apoorva Sagodharargal",
          "En Iniya Pon Nilavae – Moodu Pani",
          "Kannodu Kanbathellam – Jeans",
          "Vinnaithaandi Varuvaayaa – Vinnaithaandi Varuvaayaa",
          "Nila Kaigirathu – Indira"
        ]
      },
      Kannada: {
        main: "Naguva Nayana",
        more: [
          "Neene Neene – Akash",
          "Hoo Kanasa Jokali – America America",
          "Male Haniye – Mungaru Male",
          "Ninna Nodalento – Amma I Love You",
          "Anisutide Yaako Indu – Mungaru Male"
        ]
      },
      Telugu: {
        main: "Vennello Godari",
        more: [
          "Nee Kallalona – Fidaa",
          "Manasa Manasa – Munna",
          "Em Cheppanu – Oohalu Gusagusalade",
          "Priyathama – Majili",
          "Nuvve Nuvve – Nuvve"
        ]
      },
      English: {
        main: "Stronger",
        more: [
          "Mad World – Tears for Fears",
          "Everybody Hurts – R.E.M.",
          "The Sound of Silence – Simon & Garfunkel",
          "Creep – Radiohead",
          "Hurt – Johnny Cash"
        ]
      }
    }
  };

  private API_URL = 'http://localhost:5001/api/disorder';

  constructor(private http: HttpClient, private sanitizer: DomSanitizer, private toastr: ToastrService) { }

  ngOnInit(): void {
    this.http.get('http://localhost:5001/api/userDetails', { withCredentials: true })
      .subscribe({
        next: (response: any) => {
          this.email = response.email;
          this.name = response.name;
        },
        error: (err) => {
          console.log(err);
        }
      });

    this.http.get<any[]>(this.API_URL, { withCredentials: true }).subscribe(
      data => {
        this.disorders = data;
        if (this.disorders.length > 0) {
          const latestDisorder = this.disorders[this.disorders.length - 1];
          this.song = this.songSuggestion(latestDisorder.disorder);
          this.fetchVideoId(this.song);
        }
      },
      error => {
        console.log('Error:', error);
      }
    );
  }

  onSongSelect(song: string): void {
    console.log(song);
    this.fetchVideoId(song);
  }

  OnSubmit(form: NgForm) {

    console.log(this.selectedHr, this.selectedMin, this.selectedAmPm);

    const now = new Date();

    let appointmentDate = new Date();
    appointmentDate.setHours(this.selectedHr, this.selectedMin, 0, 0);

    if (appointmentDate < now) {
      appointmentDate.setDate(appointmentDate.getDate() + 1);
    }

    const appointmentDateString = appointmentDate.toISOString().substring(0, 10);

    if (!this.selectedHr || !this.selectedMin || !this.selectedAmPm) {
      this.toastr.error("Please Fill all the details", "Missing Fields")
    }
    else {
      this.toastr.success("Scheduled Successfully", "Done", {
        progressBar: true
      });
      const url = 'http://localhost:5001/api/sendEmail';
      const body = {
        email: this.email,
        hour: this.selectedHr,
        minute: this.selectedMin,
        ampm: this.selectedAmPm,
        date: appointmentDateString
      };
      this.http.post(url, body).subscribe(response => {
        console.log(response);
      }, error => {
        console.log(error);
      });
    }
  }


  songSuggestion(disorder: string): string {
    // Get the main song for the selected disorder and language
    const song = this.songMap[disorder]?.[this.selectedLanguage]?.main || '';
    this.http.post('http://localhost:5001/predict', { song: song, language: this.selectedLanguage }).subscribe(
      data => {
        this.recommendations = data;
      },
      error => {
        console.log(error);
      }
    );
    return song;
  }

  async fetchVideoId(songName: string): Promise<void> {
    const response = await fetch(`https://www.googleapis.com/youtube/v3/search?part=snippet&q=${songName}+lyrical&key=YOUR_YOUTUBE_API_KEY`);
    const data = await response.json();
    console.log('YouTube API response:', data); // Add this lined
    const items = data.items;
    if (items && items.length > 0) {
      this.id = items[0].id.videoId;
      this.youtubeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
        `https://www.youtube.com/embed/${this.id}?autoplay=1`
      );
      console.log(this.youtubeUrl); // Debug: should log a SafeResourceUrl
    } else {
      console.error('No YouTube video found for:', songName, data);
      this.youtubeUrl = null; // Optionally clear the video
    }
  }

  onLanguageChange() {
    if (this.disorders.length > 0) {
      const latestDisorder = this.disorders[this.disorders.length - 1];
      this.song = this.songSuggestion(latestDisorder.disorder);
      this.fetchVideoId(this.song); // <-- Add this line to update the video
      this.moreSongs = []; // Clear more songs when language changes
      this.showDropdown = false;
    }
  }

  recommendSong() {
    if (this.disorders.length > 0) {
      const latestDisorder = this.disorders[this.disorders.length - 1];
      const song = this.songMap[latestDisorder.disorder]?.[this.selectedLanguage] || '';
      this.http.post('http://localhost:5001/predict', { song: song, language: this.selectedLanguage }).subscribe(
        (data: any) => {
          if (data && data.length > 0) {
            // Pick a random song from recommendations
            const randomSong = data[Math.floor(Math.random() * data.length)];
            this.song = randomSong;
            this.fetchVideoId(this.song);
          }
        },
        error => {
          console.log(error);
        }
      );
    }
  }

  toggleDropdown() {
    if (!this.showDropdown) {
      this.fetchMoreSongs();
    }
    this.showDropdown = !this.showDropdown;
  }

  fetchMoreSongs() {
    if (this.disorders.length > 0) {
      const latestDisorder = this.disorders[this.disorders.length - 1];
      const disorder = latestDisorder.disorder;
      const lang = this.selectedLanguage;

      // Use the 'more' array for all disorders and languages if available
      if (this.songMap[disorder]?.[lang]?.more) {
        this.moreSongs = this.songMap[disorder][lang].more.slice(0, 5);
      } else {
        // Fallback to backend if not found in songMap
        const song = this.songMap[disorder]?.[lang]?.main || '';
        this.http.post('http://localhost:5001/predict', { song: song, language: lang }).subscribe(
          (data: any) => {
            this.moreSongs = (data || []).slice(0, 5);
          },
          error => {
            this.moreSongs = [];
            console.log(error);
          }
        );
      }
    }
  }

  selectRecommendedSong(song: string) {
    this.song = song;
    this.fetchVideoId(song);
    this.showDropdown = false;
  }
}
