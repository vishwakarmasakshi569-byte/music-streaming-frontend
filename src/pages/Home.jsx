import { useAudio } from "../context/AudioContext";
import { useLiked } from "../context/LikedContext";
import { Heart } from "lucide-react";

export default function Home() {
  const { playTrack } = useAudio();
  const { toggleLike, isLiked } = useLiked();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  const continueListening = [
    {
      id: 1,
      title: "Raabta",
      artist: "Arijit Singh",
      image: "/covers/raabta.jpg",
      audioUrl: "/songs/raabta.mp3",
      lyrics: `Kehte hain Khuda ne is
jahan mein sabhi ke liye
Kisi na kisi ko hai
banaya har kisike liye
Tera milna hai us Rab ka ishara maano
Mujhko banaya tere jaise hi kisi ke liye
Kehte hain Khuda ne is
jahan mein sabhi ke liye
Kisi na kisi ko hai
banaya har kisike liye
Tera milna hai us Rab ka ishara maano
Mujhko banaya tere jaise hi kisi ke liye
Kuchh to hai tujhse Raabta
Kuchh to hai tujhse raabta
Kaise hum jaanein humein kya pata
Kuchh to hai tujhse raabta
Tu humsafar hai, phir kya fikar hai
Jeene ki wajah hi yahi marna isi ke liye
Kehte hain Khuda ne is
jahan mein sabhi ke liye
Kisi na kisi ko hai
banaya har kisike liye
Uh ho.. Uh hooo...
mmmm... hooo.. heyyy.


Meharbani jaate jaate mujh pe kar gaya
Ghuzarta sa lamha ek daman bhar gaya
Tere nazara mila, roshan sitara mila
Taqdeer ki kashtiyon ko kinara mila

Sadiyon se tarse hain
jaisi zindagi ke liye
Teri sohbat mein duayein
hain usi ke liye
Tere milna hai us rab ka ishara maano
Mujhko banaya tere jaise hi kisi ke liye

Kuchh to hai tujhse raabta
Kuchh to hai tujhse raabta
Kaise hum jaanein humein kya pata
Kuchh to hai tujhse raabta
Tu humsafar hai, phir kya fikar hai
Jeene ki wajah hi yahi marna isi ke liye
Kehte hain Khuda ne is
jahan mein sabhi ke liye
Kisi na kisi ko hai
banaya har kisike liye...
MMM hooo.. Mm hooooo..
mmm.. oo... hyeah...`
    },
    {
      id: 2,
      title: "Heeriye",
      artist: "Jasleen Royal",
      image: "/covers/heeriye.jpg",
      audioUrl: "/songs/heeriye.mp3",
      lyrics: `Diamonds, diamonds, come on
ਹੀਰੀਏ, ਹੀਰੀਏ, ਆ

Diamonds, diamonds, come on
ਹੀਰੀਏ, ਹੀਰੀਏ, ਆ
Let me die for you, let me live
ਤੇਰੀ ਹੋਕੇ ਮਰਾਂ, ਜਿੰਦ-ਜਾਨ ਕਰਾਂ

Let me die for you, let me live
ਤੇਰੀ ਹੋਕੇ ਮਰਾਂ, ਜਿੰਦ-ਜਾਨ ਕਰਾਂ
Diamonds, diamonds, come on
ਹੀਰੀਏ, ਹੀਰੀਏ, ਆ

Diamonds, diamonds, come on
ਹੀਰੀਏ, ਹੀਰੀਏ, ਆ

Even the sleeps were broken, the stars remained
ਨੀਂਦਾਂ ਵੀ ਟੁੱਟ-ਟੁੱਟ ਗਈਆਂ, ਚੁੰਨਦੀ ਮੈਂ ਤਾਰੇ ਰਹੀਆਂ

Thinking of you, bro
ਸੋਚਾਂ ਵਿੱਚ ਤੇਰੀਆਂ ਪਈਆਂ, ਹਾਣੀਆ

Wake up all night, remember your memories
ਸਾਰੀ-ਸਾਰੀ ਰਾਤ ਜਗਾਵੇ, ਯਾਦਾਂ ਨੂੰ ਜ਼ਿਕਰ ਤੇਰਾ ਵੇ

Come on, why don't you come morning, Haniya?
ਆਏ, ਕਿਉਂ ਨਾ ਆਏ ਸੁਬਹ ਵੇ, ਹਾਣੀਆ?
Let me die for you, let me live
ਤੇਰੀ ਹੋਕੇ ਮਰਾਂ, ਜਿੰਦ-ਜਾਨ ਕਰਾਂ

Let me die for you, let me live
ਤੇਰੀ ਹੋਕੇ ਮਰਾਂ, ਜਿੰਦ-ਜਾਨ ਕਰਾਂ
Diamonds, diamonds, come on
ਹੀਰੀਏ, ਹੀਰੀਏ, ਆ

Diamonds, diamonds, come on
ਹੀਰੀਏ, ਹੀਰੀਏ, ਆ
Come soon, come soon, beautiful, don't let the night pass
ਛੇਤੀ ਆ, ਛੇਤੀ, ਸੋਹਣੇ, ਰਾਤ ਨਾ ਲੰਘੇ

Come, come, beautiful, don't let the night pass
ਆਜਾ ਵੇ, ਆਜਾ, ਸੋਹਣੇ, ਰਾਤ ਨਾ ਲੰਘੇ

Come soon, come soon, beautiful, don't let the night pass
ਛੇਤੀ ਆ, ਛੇਤੀ, ਸੋਹਣੇ, ਰਾਤ ਨਾ ਲੰਘੇ

Come, come, beautiful, don't let the night pass
ਆਜਾ ਵੇ, ਆਜਾ, ਸੋਹਣੇ, ਰਾਤ ਨਾ ਲੰਘੇ
Whenever I look at you, my eyes should be grateful
ਜਦ ਵੀ ਤੈਨੂੰ ਤੱਕਦੀ ਆਂ ਵੇ, ਅੱਖੀਆਂ ਵੀ ਸ਼ੁਕਰ ਮਨਾਵੇਂ

Come to the coals, don't go away, Haniya
ਕੋਲੇ ਆ, ਦੂਰ ਨਾ ਜਾ ਵੇ, ਹਾਣੀਆ

Shade because of the eyelids, let me sit next to you in the heart
ਪਲਕਾਂ ਦੀ ਕਰਕੇ ਛਾਵਾਂ, ਦਿਲ ਦੇ ਤੈਨੂੰ ਕੋਲ ਬਿਠਾਵਾਂ

Goodbye to you, my friend
ਤੱਕ-ਤੱਕ ਤੈਨੂੰ ਖ਼ੈਰਾਂ ਪਾਵਾਂ, ਹਾਣੀਆ
Your... (Haniya, Your)
ਤੇਰੀ... (ਹਾਣੀਆ, ਤੇਰੀ)

Your... (Haniya, Your)
ਤੇਰੀ... (ਹਾਣੀਆ, ਤੇਰੀ)
Let me die for you, let me live
ਤੇਰੀ ਹੋਕੇ ਮਰਾਂ, ਜਿੰਦ-ਜਾਨ ਕਰਾਂ

Let me die for you, let me live
ਤੇਰੀ ਹੋਕੇ ਮਰਾਂ, ਜਿੰਦ-ਜਾਨ ਕਰਾਂ
Diamonds, diamonds, come on
ਹੀਰੀਏ, ਹੀਰੀਏ, ਆ

Diamonds, diamonds, come on
ਹੀਰੀਏ, ਹੀਰੀਏ, ਆ

Neighbor, yours
ਹਾਣੀਆ, ਤੇਰੀ

Neighbor, yours
ਹਾਣੀਆ, ਤੇਰੀ`
    },
    {
      id: 3,
      title: "Kesariya",
      artist: "Arijit Singh",
      image: "/covers/kesariya.jpg",
      audioUrl: "/songs/kesariya.mp3",
      lyrics: `
Mujhko itna bataaye koyi
Kaise tujh se dil na lagaaye koyi
Rabba ne tujhko banaane mein
Kar di hain husn ki khaali tijoriyaan
Kaajal ki siyaahi se likhi
Hain tune jaane kitno ki love storiyan

Kesariya tera ishq hai, piya
Rang jaaun jo main haath lagaaun
Din beete saara teri fikr mein
Rain saari teri khair manaaun

Kesariya tera ishq hai, piya
Rang jaaun jo main haath lagaaun
Din beete saara teri fikr mein
Rain saari teri khair manaaun

Patjhad ke mausam mein bhi rangi chanaaron jaisi
Jhanke sannaaton mein tu veena ke taaron jaisi
Sadiyon se bhi lambi ye mann ki amaavasein hain
Aur tu phuljhadiyon waale tyohaaron jaisi

Chanda bhi deewaana hai tera
Jalti hain tujhse saari chakoriyaan
Kaajal ki siyaahi se likhi
Hain tune jaane kitnon ki love storiyan

Kesariya tera ishq hai, piya
Rang jaaun jo main haath lagaaun
Din beete saara teri fikr mein
Rain saari teri khair manaaun

Kesariya tera ishq hai, piya, ishq hai, piya
Kesariya tera ishq hai, piya, ishq hai, piya
Piya, ishq hai, piya, ishq hai, piya
Kesariya tera ishq hai, piya
Rang jaaun jo main haath lagaaun
      `,
    },
    {
      id: 4,
      title: "Tum Hi Ho",
      artist: "Arijit Singh",
      image: "/covers/tum-hi-ho.jpg",
      audioUrl: "/songs/tum-hi-ho.mp3",
      lyrics:`[Verse 1]
Hum tere bin ab reh nahi sakte
Tere bina kya wajood mera?
Hum tere bin ab reh nahi sakte
Tere bina kya wajood mera?
Tujhse juda gar ho jayenge
To khudse hi ho jayenge juda

[Chorus]
Kyunki tum hi ho, ab tum hi ho
Zindagi, ab tum hi ho
Chain bhi, mera dard bhi
Meri aashiqui, ab tum hi ho

[Verse 2]
Tera mera rishta hai kaisa
Ek pal dur gawara nahi
Tere liye har roz hai jeete
Tujhko diya mera waqt sabhi

[Pre-Chorus]
Koi lamha mera na ho tere bina
Har saans pe naam tera

[Chorus]
Kyunki tum hi ho, ab tum hi ho
Zindagi, ab tum hi ho
Chain bhi, mera dard bhi
Meri aashiqui, ab tum hi ho
See upcoming pop shows
Get tickets for your favorite artists

You might also like
Timeless
The Weeknd & Playboi Carti
So Long, London
Taylor Swift
Family Matters
Drake

[Bridge]
Tum hi ho
Tum hi ho
Tere liye hi jiya main
Khudko jo yun de diya hai
Teri wafa ne mujhko sambhala
Sare ghamon ko dil se nikala

[Pre-Chorus]
Tere saath mera hai naseeb juda
Tujhe paake aadura na raha

[Chorus]
Kyunki tum hi ho, ab tum hi ho
Zindagi, ab tum hi ho
Chain bhi, mera dard bhi
Meri aashiqui, ab tum hi ho

[Outro]
Kyunki tum hi ho, ab tum hi ho
Zindagi, ab tum hi ho
Chain bhi, mera dard bhi
Meri aashiqui, ab tum hi ho`
    },
  ];

  const trending = [
    {
      id: 5,
      title: "For A Reason",
      artist: "Unknown Artist",
      image: "/covers/for_a_reason.jpg",
      audioUrl: "/songs/for_a_reason.mp3",
    },
    {
      id: 6,
      title: "Raabta",
      artist: "Arijit Singh",
      image: "/covers/raabta.jpg",
      audioUrl: "/songs/raabta.mp3",
    },
    {
      id: 9,
      title: "Tum Hi Ho",
      artist: "Arijit Singh",
      image: "/covers/tum-hi-ho.jpg",
      audioUrl: "/songs/tum-hi-ho.mp3",
    },
    {
      id: 8,
      title: "Heeriye",
      artist: "Jasleen Royal",
      image: "/covers/heeriye.jpg",
      audioUrl: "/songs/heeriye.mp3",
    },
  ];

  return (
    <div className="max-w-6xl">
      <h1 className="text-3xl font-bold mb-1">{getGreeting()}</h1>
      <p className="text-zinc-400 mb-8">Let’s continue listening</p>

      <h2 className="text-xl font-semibold mb-4">Continue Listening</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
        {continueListening.map((track) => (
          <div
            key={track.id}
            onClick={() => playTrack(track, continueListening)}
            className="
              relative bg-zinc-900 p-4 rounded-xl cursor-pointer
              transition-all duration-300 ease-out
              hover:bg-zinc-800
              hover:-translate-y-6
              hover:scale-110
              hover:shadow-[0_30px_60px_rgba(0,0,0,0.85)]
            "
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleLike(track);
              }}
              className="absolute top-3 right-3 z-10"
            >
              <Heart
                size={22}
                className={
                  isLiked(track.id)
                    ? "fill-green-500 text-green-500"
                    : "text-zinc-400 hover:text-white"
                }
              />
            </button>

            <img
              src={track.image}
              alt={track.title}
              className="rounded-lg mb-3 aspect-square object-cover"
            />

            <h3 className="font-semibold truncate">{track.title}</h3>
            <p className="text-sm text-zinc-400 truncate">{track.artist}</p>
          </div>
        ))}
      </div>

      <h2 className="text-xl font-semibold mb-4">Trending Now</h2>

      <div className="space-y-2">
        {trending.map((track, index) => (
          <div
            key={track.id}
            onClick={() => playTrack(track, trending)}
            className="flex items-center gap-4 p-3 rounded-lg hover:bg-zinc-800 cursor-pointer transition"
          >
            <span className="text-zinc-400 w-6">{index + 1}</span>

            <img
              src={track.image}
              alt={track.title}
              className="w-12 h-12 rounded object-cover"
            />

            <div className="flex justify-between items-center w-full">
              <div>
                <p className="font-medium">{track.title}</p>
                <p className="text-sm text-zinc-400">{track.artist}</p>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleLike(track);
                }}
              >
                <Heart
                  size={18}
                  className={
                    isLiked(track.id)
                      ? "fill-green-500 text-green-500"
                      : "text-zinc-500 hover:text-white"
                  }
                />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
