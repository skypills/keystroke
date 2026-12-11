export type TextLanguage = 'english' | 'russian'

const english: string[] = [
  'A bright sun rises over the calm ocean every single morning while small white boats drift slowly toward the distant harbor.',
  'Fast fingers and a clear mind are the true keys to winning this game when the clock starts ticking down to zero.',
  'Fresh coffee helps me wake up quickly before I open my laptop and start writing clean code for a brand new project.',
  'Soft music plays in the quiet room while gentle summer rain taps steadily against the wide glass window all evening.',
  'Running along the forest trail early in the morning brings fresh energy and clears away all the stress from yesterday.',
  'The old wooden train moves smoothly through green fields and quiet valleys on its long journey to the northern coast.',
  'Every great adventure begins with a single brave step into the unknown world beyond the familiar borders of your town.',
  'Warm bread and sweet pastries fill the tiny corner bakery with an amazing smell that wakes up the entire neighborhood.',
  'Silver stars shine brightly in the dark night sky far away from the glowing lights and noisy streets of the big city.',
  'Learning how to type without looking at the keyboard takes daily practice but soon becomes as natural as breathing.',
  'Cool autumn wind blows yellow leaves across the empty park bench where two old friends used to meet every Sunday.',
  'Building a fun web game requires creative ideas, smart logic, and plenty of testing to make sure everything runs smooth.',
  'Waves crash loudly against the rocky shore as seagulls fly high above the water searching for fish in the morning light.',
  'Reading a good book by the warm fireplace is the best way to spend a cold winter night when snow covers the ground.',
  'Focus on accuracy first and speed will naturally follow as your hands learn the exact rhythm of every common word.'
]

const russian: string[] = [
  'Яркое утреннее солнце медленно поднимается над спокойным морем, а белые лодки тихо плывут в сторону далекой гавани.',
  'Быстрые пальцы и ясная голова помогут тебе победить в этой игре, когда таймер начнет свой обратный отсчет до нуля.',
  'Ароматный горячий кофе помогает быстро проснуться перед тем, как открыть ноутбук и начать писать чистый и понятный код.',
  'Тихая музыка играет в уютной комнате, пока легкий летний дождь ритмично стучит по широкому стеклу до самого вечера.',
  'Утренняя пробежка по лесной тропинке дарит свежий заряд энергии и помогает легко забыть обо всех вчерашних заботах.',
  'Старый поезд плавно движется через зеленые поля и тихие долины в своем долгом путешествии к далекому северному берегу.',
  'Любое большое приключение всегда начинается с одного смелого шага в неизведанный мир за пределами привычного города.',
  'Свежий хлеб и сладкая выпечка наполняют маленькую пекарню чудесным ароматом, который будит всю улицу ранним утром.',
  'Яркие звезды светят в темном ночном небе далеко от шумных проспектов, неоновых вывесок и огней большого мегаполиса.',
  'Умение печатать вслепую требует ежедневной практики, но совсем скоро становится таким же естественным, как дыхание.',
  'Прохладный осенний ветер гонит желтые листья мимо пустой парковой скамейки, где старые друзья встречались по выходным.',
  'Создание увлекательной игры требует свежих идей, хорошей логики и проверки всех деталей ради плавной работы системы.',
  'Высокие волны с шумом разбиваются о каменистый берег, а белые чайки кружат над водой в поисках рыбы на рассвете.',
  'Чтение интересной книги у теплого камина становится лучшим способом провести зимний вечер, когда за окном идет снег.',
  'Сначала сфокусируйся на точности нажатий, и высокая скорость придет сама, когда руки запомнят ритм привычных слов.'
]

// const code: string[] = [
//   `const sum = (a: number, b: number): number => a + b;`,

//   `const activeUsers = users.filter(user => user.isActive && user.age >= 18);`,

//   `for (let i = 0; i < items.length; i++) {
//   total += items[i].price;
// }`,

//   `interface UserProfile {
//   id: string;
//   username: string;
//   isAdmin?: boolean;
// }`,

//   `const fetchData = async (url: string) => {
//   const res = await fetch(url);
//   return res.json();
// };`,

//   `const [count, setCount] = useState<number>(0);
// const increment = () => setCount(prev => prev + 1);`,

//   `const uniqueTags = Array.from(new Set(posts.flatMap(post => post.tags)));`,

//   `try {
//   const data = JSON.parse(rawInput);
// } catch (err) {
//   console.error('Invalid JSON', err);
// }`,

//   `export const debounce = (fn: Function, ms = 300) => {
//   let timer: ReturnType<typeof setTimeout>;
//   return (...args: any[]) => {
//     clearTimeout(timer);
//     timer = setTimeout(() => fn(...args), ms);
//   };
// };`,

//   `const isPalindrome = (str: string): boolean => {
//   const clean = str.toLowerCase().replace(/[^a-z0-9]/g, '');
//   return clean === clean.split('').reverse().join('');
// };`,

//   `type Status = 'idle' | 'loading' | 'success' | 'error';
// const currentStatus: Status = 'loading';`,

//   `const grouped = items.reduce((acc, item) => {
//   acc[item.category] = (acc[item.category] || 0) + 1;
//   return acc;
// }, {} as Record<string, number>);`,

//   `document.addEventListener('keydown', (e: KeyboardEvent) => {
//   if (e.key === 'Escape') closeModal();
// });`,

//   `const randomHex = () => '#' + Math.floor(Math.random() * 16777215).toString(16);`,

//   `const sleep = (ms: number): Promise<void> => new Promise(resolve => setTimeout(resolve, ms));`
// ]

const byLang = { english, russian }

export function getRandomText(lang: TextLanguage): string {
  const pool = byLang[lang]
  return pool[Math.floor(Math.random() * pool.length)]
}