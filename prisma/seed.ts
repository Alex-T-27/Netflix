import { PrismaClient } from "../src/generated/prisma/client.js";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import bcrypt from "bcryptjs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(__dirname, "..", "dev.db");
const adapter = new PrismaBetterSqlite3({ url: `file:${dbPath}` });
const prisma = new PrismaClient({ adapter });

async function main() {
  // Demo user
  const hashedPassword = await bcrypt.hash("password123", 12);
  const user = await prisma.user.upsert({
    where: { email: "demo@netflix.local" },
    update: {},
    create: {
      email: "demo@netflix.local",
      name: "Demo User",
      hashedPassword,
      subscription: {
        create: { status: "active", plan: "standard" },
      },
    },
  });
  console.log("Demo user:", user.email);

  // Sample content using free/public domain videos
  const content = [
    {
      title: "Big Buck Bunny",
      description:
        "A large and lovable rabbit deals with three tiny bullies, led by a flying red squirrel. This animated short showcases stunning open-source animation.",
      thumbnailUrl:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Big_buck_bunny_poster_big.jpg/800px-Big_buck_bunny_poster_big.jpg",
      videoUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      genre: "Animation",
      duration: 596,
      releaseYear: 2008,
      maturityRating: "G",
      featured: true,
    },
    {
      title: "Sintel",
      description:
        "A lonely young woman searches for her pet dragon in a fantasy world. This open-source animated short from the Blender Foundation tells a tale of loss and adventure.",
      thumbnailUrl:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Sintel_poster.jpg/800px-Sintel_poster.jpg",
      videoUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
      genre: "Fantasy",
      duration: 888,
      releaseYear: 2010,
      maturityRating: "PG-13",
      featured: false,
    },
    {
      title: "Tears of Steel",
      description:
        "In a dystopian future, a group of warriors and scientists must deal with robots that have taken over the world. A live-action short by the Blender Foundation.",
      thumbnailUrl:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Tears_of_Steel_poster.jpg/800px-Tears_of_Steel_poster.jpg",
      videoUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
      genre: "Sci-Fi",
      duration: 734,
      releaseYear: 2012,
      maturityRating: "PG-13",
      featured: false,
    },
    {
      title: "Elephant Dream",
      description:
        "Two people explore a strange mechanical world, discovering the boundaries between reality and imagination in this pioneering open-source animated film.",
      thumbnailUrl:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Elephants_Dream_s5_both.jpg/800px-Elephants_Dream_s5_both.jpg",
      videoUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
      genre: "Animation",
      duration: 653,
      releaseYear: 2006,
      maturityRating: "PG",
      featured: false,
    },
    {
      title: "For Bigger Blazes",
      description:
        "An action-packed short film featuring intense fire sequences and dramatic stunts. A showcase of visual effects and cinematography.",
      thumbnailUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerBlazes.jpg",
      videoUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      genre: "Action",
      duration: 15,
      releaseYear: 2013,
      maturityRating: "PG",
      featured: false,
    },
    {
      title: "For Bigger Escapes",
      description:
        "A thrilling escape sequence showcasing high-octane action and incredible practical effects in a cinematic short.",
      thumbnailUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerEscapes.jpg",
      videoUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
      genre: "Action",
      duration: 15,
      releaseYear: 2013,
      maturityRating: "PG",
      featured: false,
    },
    {
      title: "For Bigger Fun",
      description:
        "A lighthearted and entertaining short film filled with fun moments and creative storytelling that will put a smile on your face.",
      thumbnailUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerFun.jpg",
      videoUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
      genre: "Comedy",
      duration: 60,
      releaseYear: 2013,
      maturityRating: "G",
      featured: false,
    },
    {
      title: "For Bigger Joyrides",
      description:
        "An exhilarating ride through stunning landscapes featuring incredible vehicles and breathtaking speeds in this visual spectacle.",
      thumbnailUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerJoyrides.jpg",
      videoUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
      genre: "Action",
      duration: 15,
      releaseYear: 2013,
      maturityRating: "PG",
      featured: false,
    },
    {
      title: "For Bigger Meltdowns",
      description:
        "A dramatic short exploring themes of chaos and transformation with stunning visual effects and compelling narrative.",
      thumbnailUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerMeltdowns.jpg",
      videoUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
      genre: "Drama",
      duration: 15,
      releaseYear: 2013,
      maturityRating: "PG",
      featured: false,
    },
    {
      title: "Subaru Outback On Street And Dirt",
      description:
        "Experience the versatility of outdoor adventure as this documentary short captures the thrill of exploring both urban streets and rugged terrain.",
      thumbnailUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/SubaruOutbackOnStreetAndDirt.jpg",
      videoUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
      genre: "Documentary",
      duration: 66,
      releaseYear: 2013,
      maturityRating: "G",
      featured: false,
    },
  ];

  for (const item of content) {
    await prisma.content.upsert({
      where: { id: item.title.replace(/\s+/g, "-").toLowerCase() },
      update: item,
      create: { ...item, id: item.title.replace(/\s+/g, "-").toLowerCase() },
    });
  }

  console.log(`Seeded ${content.length} titles`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
