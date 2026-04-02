import type { Anime, Episode, Genre, ContinueWatchingItem, WatchHistoryItem, User } from "../types"

export const GENRES: Genre[] = [
  { id: "action", name: "Action" },
  { id: "adventure", name: "Adventure" },
  { id: "comedy", name: "Comedy" },
  { id: "drama", name: "Drama" },
  { id: "fantasy", name: "Fantasy" },
  { id: "horror", name: "Horror" },
  { id: "mecha", name: "Mecha" },
  { id: "mystery", name: "Mystery" },
  { id: "romance", name: "Romance" },
  { id: "sci-fi", name: "Sci-Fi" },
  { id: "slice-of-life", name: "Slice of Life" },
  { id: "sports", name: "Sports" },
  { id: "supernatural", name: "Supernatural" },
  { id: "thriller", name: "Thriller" },
  { id: "isekai", name: "Isekai" },
  { id: "psychological", name: "Psychological" },
]

const getCoverImage = (id: number, label: string) =>
  `https://picsum.photos/seed/${label.replace(/\s+/g, "-").toLowerCase()}/300/420`

const getBannerImage = (id: number, label: string = "Banner") =>
  `https://picsum.photos/seed/${label.replace(/\s+/g, "-").toLowerCase()}-banner/1200/400`

export const ANIME_LIST: Anime[] = [
  {
    id: "attack-on-titan",
    title: "Shingeki no Kyojin",
    englishTitle: "Attack on Titan",
    coverImage: getCoverImage(1, "Attack on Titan"),
    bannerImage: getBannerImage(1),
    synopsis:
      "Several hundred years ago, humans were nearly exterminated by Titans. Titans are typically several stories tall, seem to have no intelligence, devour human beings and, worst of all, seem to do it for pleasure rather than as a food source. A small percentage of humanity survived by walling themselves in a city protected by extremely high walls, even taller than the greatest Titans. Eren Yeager, a young boy living in the outermost district, witnesses the fall of his home and the death of his mother at the hands of a colossal Titan. He dedicates his life to their eradication.",
    genres: ["action", "drama", "fantasy", "mystery"],
    rating: 9.0,
    year: 2013,
    status: "finished",
    episodeCount: 87,
    type: "TV",
    duration: "24 min per ep",
    studio: "Wit Studio / MAPPA",
    source: "Manga",
    season: "Spring 2013",
  },
  {
    id: "demon-slayer",
    title: "Kimetsu no Yaiba",
    englishTitle: "Demon Slayer",
    coverImage: getCoverImage(2, "Demon Slayer"),
    bannerImage: getBannerImage(2),
    synopsis:
      "It is the Taisho Period in Japan. Tanjiro, a kindhearted boy, sees his family slaughtered by a demon. His little sister Nezuko is the sole survivor, but she has been transformed into a demon herself. Tanjiro sets out to become a demon slayer to avenge his family and find a cure for his sister.",
    genres: ["action", "adventure", "fantasy", "supernatural"],
    rating: 8.9,
    year: 2019,
    status: "airing",
    episodeCount: 55,
    type: "TV",
    duration: "24 min per ep",
    studio: "ufotable",
    source: "Manga",
    season: "Spring 2019",
  },
  {
    id: "jujutsu-kaisen",
    title: "Jujutsu Kaisen",
    englishTitle: "Jujutsu Kaisen",
    coverImage: getCoverImage(3, "Jujutsu Kaisen"),
    bannerImage: getBannerImage(3),
    synopsis:
      "Yuji Itadori is a boy with tremendous physical strength, though he lives a completely ordinary high school life. One day, to save a friend who has been attacked by curses, he eats the finger of Ryoumen Sukuna, taking the curse into his own soul. From now on, he shares one body with Sukuna. Guided by the most powerful of sorcerers, Satoru Gojou, Itadori is admitted to the Tokyo Metropolitan Technical High School of Sorcery.",
    genres: ["action", "adventure", "fantasy", "supernatural"],
    rating: 8.7,
    year: 2020,
    status: "airing",
    episodeCount: 47,
    type: "TV",
    duration: "24 min per ep",
    studio: "MAPPA",
    source: "Manga",
    season: "Fall 2020",
  },
  {
    id: "fullmetal-alchemist",
    title: "Hagane no Renkinjutsushi: Brotherhood",
    englishTitle: "Fullmetal Alchemist: Brotherhood",
    coverImage: getCoverImage(4, "FMA Brotherhood"),
    bannerImage: getBannerImage(4),
    synopsis:
      "Alchemy is bound by this Law of Equivalent Exchange—something the young brothers Edward and Alphonse Elric only realize after attempting human transmutation, the one taboo alchemical act. They pay a terrible price for their transgression—Edward loses his left leg, and Alphonse his body. Edward sacrifices his right arm to seal his brother's soul into a suit of armor.",
    genres: ["action", "adventure", "drama", "fantasy"],
    rating: 9.1,
    year: 2009,
    status: "finished",
    episodeCount: 64,
    type: "TV",
    duration: "24 min per ep",
    studio: "Bones",
    source: "Manga",
    season: "Spring 2009",
  },
  {
    id: "spy-x-family",
    title: "Spy x Family",
    englishTitle: "Spy x Family",
    coverImage: getCoverImage(5, "Spy x Family"),
    bannerImage: getBannerImage(5),
    synopsis:
      "World peace is at stake and secret agent Twilight must undergo his most difficult mission yet—pretend to be a family man. Posing as a loving husband and father, he'll infiltrate an elite school to get close to a high-profile politician. He has the perfect cover, except his wife is a deadly assassin and neither knows each other's identity.",
    genres: ["action", "comedy", "slice-of-life"],
    rating: 8.6,
    year: 2022,
    status: "airing",
    episodeCount: 37,
    type: "TV",
    duration: "24 min per ep",
    studio: "Wit Studio / CloverWorks",
    source: "Manga",
    season: "Spring 2022",
  },
  {
    id: "steins-gate",
    title: "Steins;Gate",
    englishTitle: "Steins;Gate",
    coverImage: getCoverImage(6, "Steins;Gate"),
    bannerImage: getBannerImage(6),
    synopsis:
      "The self-proclaimed mad scientist Rintarou Okabe rents out a room in a building in Akihabara, where he indulges himself in his hobby of inventing prospective gadgets. With his friends, Okabe founds the Future Gadget Laboratory and spends his days testing the inventions. One day, they accidentally discover that one of their inventions, the Phone Microwave, can send emails to the past.",
    genres: ["sci-fi", "thriller", "drama", "psychological"],
    rating: 9.1,
    year: 2011,
    status: "finished",
    episodeCount: 24,
    type: "TV",
    duration: "24 min per ep",
    studio: "White Fox",
    source: "Visual Novel",
    season: "Spring 2011",
  },
  {
    id: "violet-evergarden",
    title: "Violet Evergarden",
    englishTitle: "Violet Evergarden",
    coverImage: getCoverImage(7, "Violet Evergarden"),
    bannerImage: getBannerImage(7),
    synopsis:
      "The Great War finally came to an end after four long years of conflict; the Armistice was signed and the world was at peace once more. Violet Evergarden, a young girl formerly known as 'the weapon', has left the battlefield to start a new life at CH Postal Service. There, she begins her journey as an Auto Memory Doll, a profession that involves writing letters for others.",
    genres: ["drama", "fantasy", "slice-of-life", "romance"],
    rating: 8.7,
    year: 2018,
    status: "finished",
    episodeCount: 13,
    type: "TV",
    duration: "24 min per ep",
    studio: "Kyoto Animation",
    source: "Light Novel",
    season: "Winter 2018",
  },
  {
    id: "death-note",
    title: "Death Note",
    englishTitle: "Death Note",
    coverImage: getCoverImage(8, "Death Note"),
    bannerImage: getBannerImage(8),
    synopsis:
      "Light Yagami is a genius high school student who is about to learn about life through a supernatural notebook. He discovers the 'Death Note', a notebook that kills anyone whose name is written in it. After experimenting with the notebook, Light confirms its power and begins using it to rid the world of criminals.",
    genres: ["mystery", "psychological", "supernatural", "thriller"],
    rating: 8.6,
    year: 2006,
    status: "finished",
    episodeCount: 37,
    type: "TV",
    duration: "23 min per ep",
    studio: "Madhouse",
    source: "Manga",
    season: "Fall 2006",
  },
  {
    id: "my-hero-academia",
    title: "Boku no Hero Academia",
    englishTitle: "My Hero Academia",
    coverImage: getCoverImage(9, "My Hero Academia"),
    bannerImage: getBannerImage(9),
    synopsis:
      "In a world where most people have superpowers called 'Quirks', Izuku Midoriya dreams of becoming a hero despite being born without one. After a chance encounter with the world's greatest hero All Might, Izuku inherits his Quirk 'One For All' and enrolls in U.A. High School, a prestigious academy for training heroes.",
    genres: ["action", "adventure", "comedy", "fantasy"],
    rating: 7.9,
    year: 2016,
    status: "airing",
    episodeCount: 138,
    type: "TV",
    duration: "24 min per ep",
    studio: "Bones",
    source: "Manga",
    season: "Spring 2016",
  },
  {
    id: "one-punch-man",
    title: "One Punch Man",
    englishTitle: "One Punch Man",
    coverImage: getCoverImage(10, "One Punch Man"),
    bannerImage: getBannerImage(10),
    synopsis:
      "Saitama is a hero who only became a hero for fun. After three years of 'special' training, he's become so strong that he's practically invincible. In fact, he's too powerful—he can defeat any foe with a single punch. But being the strongest hero has made him bored with life. Will Saitama ever find a worthy opponent?",
    genres: ["action", "comedy", "sci-fi"],
    rating: 8.5,
    year: 2015,
    status: "finished",
    episodeCount: 24,
    type: "TV",
    duration: "24 min per ep",
    studio: "Madhouse / J.C.Staff",
    source: "Web Manga",
    season: "Fall 2015",
  },
  {
    id: "your-name",
    title: "Kimi no Na wa.",
    englishTitle: "Your Name.",
    coverImage: getCoverImage(11, "Your Name"),
    bannerImage: getBannerImage(11),
    synopsis:
      "Mitsuha Miyamizu, a high school girl, yearns to live the life of a boy in the bustling city of Tokyo—a dream that stands in stark contrast to her present life in the countryside. Meanwhile, in the city, Taki Tachibana balances his life as a student and part-time worker, aspiring to pursue a career in architecture. One day, Mitsuha awakens in a room that is not her own and finds herself living her dream life in Tokyo.",
    genres: ["drama", "romance", "supernatural"],
    rating: 8.9,
    year: 2016,
    status: "finished",
    episodeCount: 1,
    type: "Movie",
    duration: "1 hr 46 min",
    studio: "CoMix Wave Films",
    source: "Original",
    season: "Fall 2016",
  },
  {
    id: "chainsaw-man",
    title: "Chainsaw Man",
    englishTitle: "Chainsaw Man",
    coverImage: getCoverImage(12, "Chainsaw Man"),
    bannerImage: getBannerImage(12),
    synopsis:
      "Denji is a teenage boy living with a Chainsaw Devil named Pochita. Due to the debt his father left behind, he has been living a rock-bottom life while repaying his debt by harvesting devil corpses with Pochita. One day, Denji is betrayed and killed. As his consciousness fades, he makes a contract with Pochita and is reborn as 'Chainsaw Man'.",
    genres: ["action", "fantasy", "supernatural", "horror"],
    rating: 8.4,
    year: 2022,
    status: "airing",
    episodeCount: 12,
    type: "TV",
    duration: "24 min per ep",
    studio: "MAPPA",
    source: "Manga",
    season: "Fall 2022",
  },
  {
    id: "sword-art-online",
    title: "Sword Art Online",
    englishTitle: "Sword Art Online",
    coverImage: getCoverImage(13, "Sword Art Online"),
    bannerImage: getBannerImage(13),
    synopsis:
      "In the year 2022, virtual reality has progressed by leaps and bounds. The latest VRMMORPG, Sword Art Online (SAO), offers a world of swords and fighting unlike any other. However, the players soon discover they cannot log out. The creator of the game reveals that death in-game means death in the real world, and the only way to escape is to beat all 100 floors of Aincrad.",
    genres: ["action", "adventure", "fantasy", "romance"],
    rating: 7.2,
    year: 2012,
    status: "finished",
    episodeCount: 96,
    type: "TV",
    duration: "24 min per ep",
    studio: "A-1 Pictures",
    source: "Light Novel",
    season: "Summer 2012",
  },
  {
    id: "made-in-abyss",
    title: "Made in Abyss",
    englishTitle: "Made in Abyss",
    coverImage: getCoverImage(14, "Made in Abyss"),
    bannerImage: getBannerImage(14),
    synopsis:
      "The Abyss—a gaping chasm stretching down into the depths of the earth, filled with mysterious creatures and relics from a time long past. An orphan girl named Riko lives at the edge of the Abyss and dreams of exploring its depths like her mother did. One day, she meets a humanoid robot and together they descend into the treacherous Abyss.",
    genres: ["adventure", "drama", "fantasy", "mystery"],
    rating: 8.7,
    year: 2017,
    status: "finished",
    episodeCount: 25,
    type: "TV",
    duration: "25 min per ep",
    studio: "Kinema Citrus",
    source: "Web Manga",
    season: "Summer 2017",
  },
  {
    id: "mob-psycho-100",
    title: "Mob Psycho 100",
    englishTitle: "Mob Psycho 100",
    coverImage: getCoverImage(15, "Mob Psycho 100"),
    bannerImage: getBannerImage(15),
    synopsis:
      "Shigeo 'Mob' Kageyama is an average middle school boy who just wants to live a normal life. But he has a powerful psychic ability that he keeps bottled up inside. When his emotions surge to a level of 100%, his powers unleash in full force. He works at a psychic consultation office run by his mentor Reigen, an ordinary man who claims to be a psychic.",
    genres: ["action", "comedy", "supernatural"],
    rating: 8.6,
    year: 2016,
    status: "finished",
    episodeCount: 37,
    type: "TV",
    duration: "24 min per ep",
    studio: "Bones",
    source: "Web Manga",
    season: "Summer 2016",
  },
  {
    id: "code-geass",
    title: "Code Geass: Hangyaku no Lelouch",
    englishTitle: "Code Geass: Lelouch of the Rebellion",
    coverImage: getCoverImage(16, "Code Geass"),
    bannerImage: getBannerImage(16),
    synopsis:
      "In the year 2010, the Holy Empire of Britannia is establishing itself as a dominant military nation. Japan is conquered and renamed Area 11. Lelouch, an exiled Britannian prince, encounters a mysterious girl named C.C. who grants him the Geass, the 'Power of Kings'. With this power, Lelouch can make anyone obey his commands. He dons a mask and becomes Zero, leading a rebellion against Britannia.",
    genres: ["action", "drama", "mecha", "sci-fi"],
    rating: 8.7,
    year: 2006,
    status: "finished",
    episodeCount: 50,
    type: "TV",
    duration: "24 min per ep",
    studio: "Sunrise",
    source: "Original",
    season: "Fall 2006",
  },
  {
    id: "haikyuu",
    title: "Haikyuu!!",
    englishTitle: "Haikyu!!",
    coverImage: getCoverImage(17, "Haikyuu"),
    bannerImage: getBannerImage(17),
    synopsis:
      "Inspired by a small-statured pro volleyball player, Shouyou Hinata creates a volleyball team at his middle school. Despite losing his first and only match, he vows to surpass the 'King of the Court'—Tobio Kageyama. In high school, Hinata joins the Karasuno volleyball team, only to find that his rival Kageyama is now his teammate.",
    genres: ["comedy", "drama", "sports"],
    rating: 8.7,
    year: 2014,
    status: "finished",
    episodeCount: 85,
    type: "TV",
    duration: "24 min per ep",
    studio: "Production I.G",
    source: "Manga",
    season: "Spring 2014",
  },
  {
    id: "rezero",
    title: "Re:Zero kara Hajimeru Isekai Seikatsu",
    englishTitle: "Re:ZERO -Starting Life in Another World-",
    coverImage: getCoverImage(18, "Re:Zero"),
    bannerImage: getBannerImage(18),
    synopsis:
      "Subaru Natsuki is an ordinary high school student who is suddenly summoned to another world on his way home from a convenience store. Lost and alone, he is attacked by a group of thugs. He is saved by a mysterious silver-haired girl named Emilia. To repay his debt, Subaru helps her search for a stolen insignia. During their search, both are killed. Subaru then awakens and discovers he has the power 'Return by Death', enabling him to reverse time upon death.",
    genres: ["action", "adventure", "drama", "fantasy", "isekai", "psychological", "thriller"],
    rating: 8.3,
    year: 2016,
    status: "airing",
    episodeCount: 50,
    type: "TV",
    duration: "25 min per ep",
    studio: "White Fox",
    source: "Light Novel",
    season: "Spring 2016",
  },
  {
    id: "cowboy-bebop",
    title: "Cowboy Bebop",
    englishTitle: "Cowboy Bebop",
    coverImage: getCoverImage(19, "Cowboy Bebop"),
    bannerImage: getBannerImage(19),
    synopsis:
      "In the year 2071, humanity has colonized several planets and moons. The Inter Solar System Police maintains peace with the help of bounty hunters, known as 'Cowboys'. Spike Spiegel and Jet Black travel the solar system in their spaceship, the Bebop, hunting bounties and confronting their pasts. They are joined by a con artist, an explosives expert, and a genetically engineered corgi.",
    genres: ["action", "adventure", "drama", "sci-fi"],
    rating: 8.8,
    year: 1998,
    status: "finished",
    episodeCount: 26,
    type: "TV",
    duration: "24 min per ep",
    studio: "Sunrise",
    source: "Original",
    season: "Spring 1998",
  },
  {
    id: "dragon-ball-z",
    title: "Dragon Ball Z",
    englishTitle: "Dragon Ball Z",
    coverImage: getCoverImage(20, "Dragon Ball Z"),
    bannerImage: getBannerImage(20),
    synopsis:
      "Five years after winning the World Martial Arts tournament, Gokuu is now living a peaceful life with his son Gohan. That peace is shattered when an alien named Raditz arrives, claiming to be Gokuu's long-lobrother. He reveals Gokuu's origins as a member of the Saiyan race. Gokuu must team up with former enemies and push his limits to protect Earth from increasingly powerful threats.",
    genres: ["action", "adventure", "comedy", "fantasy"],
    rating: 8.2,
    year: 1989,
    status: "finished",
    episodeCount: 291,
    type: "TV",
    duration: "24 min per ep",
    studio: "Toei Animation",
    source: "Manga",
    season: "Spring 1989",
  },
  {
    id: "konosuba",
    title: "Kono Subarashii Sekai ni Shukufuku wo!",
    englishTitle: "KonoSuba: God's Blessing on This Wonderful World!",
    coverImage: getCoverImage(21, "KonoSuba"),
    bannerImage: getBannerImage(21),
    synopsis:
      "After dying a laughable and pathetic death on his way back from buying a game, high school student Kazuma Satou finds himself sitting before a beautiful but obnoxious goddess named Aqua. She gives him two choices: continue on to heaven or be reincarnated in a real fantasy world. Choosing to start a new life, Kazuma is tasked with defeating the Demon King. But first, he must assemble a party. Unfortunately, the goddess, an explosion-obsessed mage, and a crusader with a masochistic streak are far from the ideal team.",
    genres: ["adventure", "comedy", "fantasy", "isekai"],
    rating: 8.1,
    year: 2016,
    status: "finished",
    episodeCount: 31,
    type: "TV",
    duration: "24 min per ep",
    studio: "Studio Deen",
    source: "Light Novel",
    season: "Winter 2016",
  },
  {
    id: "neon-genesis-evangelion",
    title: "Shin Seiki Evangelion",
    englishTitle: "Neon Genesis Evangelion",
    coverImage: getCoverImage(22, "Evangelion"),
    bannerImage: getBannerImage(22),
    synopsis:
      "In the year 2015, the world stands on the brink of destruction. Humanity's last hope lies in the hands of Nerv, a special agency under the United Nations. Shinji Ikari, a fourteen-year-old boy, is summoned by his father to pilot a giant bio-machine called Evangelion. Shinji must overcome his own fears and insecurities to fight mysterious beings known as Angels.",
    genres: ["action", "drama", "mecha", "psychological", "sci-fi"],
    rating: 8.4,
    year: 1995,
    status: "finished",
    episodeCount: 26,
    type: "TV",
    duration: "24 min per ep",
    studio: "Gainax",
    source: "Original",
    season: "Fall 1995",
  },
]

function generateEpisodes(anime: Anime): Episode[] {
  const count = Math.min(anime.episodeCount, 12)
  const episodes: Episode[] = []
  const titles = [
    "The Beginning",
    "A New Path",
    "The First Step",
    "Unraveling",
    "Into the Depths",
    "Revelation",
    "The Confrontation",
    "Breaking Point",
    "Turning Tides",
    "The Truth Revealed",
    "Final Stand",
    "Beyond the Horizon",
  ]
  for (let i = 0; i < count; i++) {
    episodes.push({
      id: `${anime.id}-ep-${i + 1}`,
      animeId: anime.id,
      number: i + 1,
      title: titles[i] ?? `Episode ${i + 1}`,
      thumbnail: `https://picsum.photos/seed/${anime.id}-ep-${i + 1}/320/180`,
      duration: anime.type === "Movie" ? anime.duration : "24 min",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    })
  }
  return episodes
}

export const EPISODES_MAP: Record<string, Episode[]> = Object.fromEntries(
  ANIME_LIST.map((anime) => [anime.id, generateEpisodes(anime)])
)

export function getAnimeById(id: string): Anime | undefined {
  return ANIME_LIST.find((a) => a.id === id)
}

export function getEpisodesByAnimeId(animeId: string): Episode[] {
  return EPISODES_MAP[animeId] ?? []
}

export function getEpisode(animeId: string, episodeNumber: number): Episode | undefined {
  return EPISODES_MAP[animeId]?.find((ep) => ep.number === episodeNumber)
}

export function searchAnime(query: string): Anime[] {
  const q = query.toLowerCase()
  return ANIME_LIST.filter(
    (a) =>
      a.title.toLowerCase().includes(q) ||
      a.englishTitle.toLowerCase().includes(q) ||
      a.genres.some((g) => g.toLowerCase().includes(q))
  )
}

export function filterByGenre(genreId: string): Anime[] {
  return ANIME_LIST.filter((a) => a.genres.includes(genreId))
}

export function getTrendingAnime(): Anime[] {
  return [...ANIME_LIST].sort((a, b) => b.rating - a.rating).slice(0, 8)
}

export function getRecentlyAdded(): Anime[] {
  return [...ANIME_LIST].sort((a, b) => b.year - a.year).slice(0, 8)
}

export function getAnimeByGenre(genreId: string): Anime[] {
  return ANIME_LIST.filter((a) => a.genres.includes(genreId))
}

export function getRelatedAnime(animeId: string): Anime[] {
  const anime = getAnimeById(animeId)
  if (!anime) return []
  return ANIME_LIST.filter(
    (a) => a.id !== animeId && a.genres.some((g) => anime.genres.includes(g))
  ).slice(0, 6)
}

export const DUMMY_USER: User = {
  name: "Tanjiro Kamado",
  email: "tanjiro@slayer.corp",
  avatar: "https://picsum.photos/seed/user-avatar/200/200",
}

export const DUMMY_WATCHLIST: string[] = [
  "attack-on-titan",
  "demon-slayer",
  "spy-x-family",
  "steins-gate",
  "violet-evergarden",
  "fullmetal-alchemist",
  "chainsaw-man",
]

export const DUMMY_WATCH_HISTORY: WatchHistoryItem[] = [
  {
    animeId: "attack-on-titan",
    animeTitle: "Attack on Titan",
    animeCover: getCoverImage(1, "Attack on Titan"),
    episodeNumber: 5,
    episodeTitle: "First Battle",
    progress: 72,
    watchedAt: new Date(Date.now() - 1000 * 60 * 30),
  },
  {
    animeId: "demon-slayer",
    animeTitle: "Demon Slayer",
    animeCover: getCoverImage(2, "Demon Slayer"),
    episodeNumber: 3,
    episodeTitle: "Sabito and Makomo",
    progress: 45,
    watchedAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
  },
  {
    animeId: "jujutsu-kaisen",
    animeTitle: "Jujutsu Kaisen",
    animeCover: getCoverImage(3, "Jujutsu Kaisen"),
    episodeNumber: 7,
    episodeTitle: "The Confrontation",
    progress: 100,
    watchedAt: new Date(Date.now() - 1000 * 60 * 60 * 5),
  },
  {
    animeId: "spy-x-family",
    animeTitle: "Spy x Family",
    animeCover: getCoverImage(5, "Spy x Family"),
    episodeNumber: 2,
    episodeTitle: "A New Path",
    progress: 30,
    watchedAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
  },
  {
    animeId: "steins-gate",
    animeTitle: "Steins;Gate",
    animeCover: getCoverImage(6, "Steins;Gate"),
    episodeNumber: 9,
    episodeTitle: "The Truth Revealed",
    progress: 88,
    watchedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
  },
]

export const DUMMY_CONTINUE_WATCHING: ContinueWatchingItem[] = [
  {
    anime: ANIME_LIST.find((a) => a.id === "attack-on-titan")!,
    episode: EPISODES_MAP["attack-on-titan"]![4]!,
    progress: 72,
  },
  {
    anime: ANIME_LIST.find((a) => a.id === "demon-slayer")!,
    episode: EPISODES_MAP["demon-slayer"]![2]!,
    progress: 45,
  },
  {
    anime: ANIME_LIST.find((a) => a.id === "jujutsu-kaisen")!,
    episode: EPISODES_MAP["jujutsu-kaisen"]![6]!,
    progress: 100,
  },
  {
    anime: ANIME_LIST.find((a) => a.id === "spy-x-family")!,
    episode: EPISODES_MAP["spy-x-family"]![1]!,
    progress: 30,
  },
]