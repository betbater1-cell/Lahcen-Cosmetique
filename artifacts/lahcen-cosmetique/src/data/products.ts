import img1 from '@assets/1783270511701_1783271480423.jpg';
import img2 from '@assets/1783270516567_1783271480441.jpg';
import img3 from '@assets/1783270520506_1783271480457.jpg';
import img4 from '@assets/1783270521937_1783271480476.jpg';
import img5 from '@assets/1783270523601_1783271480495.jpg';
import img6 from '@assets/1783270529394_1783271480509.jpg';
import img7 from '@assets/1783270532506_1783271480525.jpg';
import img8 from '@assets/1783270533915_1783271480542.jpg';
import img9 from '@assets/1783270539409_1783271480563.jpg';
import img10 from '@assets/1783270546557_1783271480582.jpg';
import img11 from '@assets/1783270549234_1783271480604.jpg';
import img12 from '@assets/1783270550603_1783271480628.jpg';
import img13 from '@assets/1783270553046_1783271480650.jpg';
import img14 from '@assets/1783270570281_1783271480673.jpg';
import img15 from '@assets/1783270571714_1783271480696.jpg';
import img16 from '@assets/1783270578053_1783271480721.jpg';
import img17 from '@assets/1783270579992_1783271480747.jpg';
import img18 from '@assets/1783270581866_1783271480772.jpg';
import img19 from '@assets/1783270592688_1783271512868.jpg';
// Batch 2
import img20 from '@assets/1783270593589_1783272479781.jpg';
import img21 from '@assets/1783270595372_1783272479796.jpg';
import img22 from '@assets/1783270596755_1783272479810.jpg';
import img23 from '@assets/1783270598009_1783272479825.jpg';
import img24 from '@assets/1783270599035_1783272479841.jpg';
import img25 from '@assets/1783270606746_1783272479858.jpg';
import img26 from '@assets/1783270608802_1783272479873.jpg';
import img27 from '@assets/1783270609860_1783272479890.jpg';
import img28 from '@assets/1783270613822_1783272479908.jpg';
import img29 from '@assets/1783270619303_1783272479926.jpg';
import img30 from '@assets/1783270620722_1783272479945.jpg';
import img31 from '@assets/1783270622426_1783272479962.jpg';
import img32 from '@assets/1783270623716_1783272479979.jpg';
import img33 from '@assets/1783270624506_1783272479996.jpg';
import img34 from '@assets/1783270626353_1783272480014.jpg';
import img35 from '@assets/1783270626752_1783272480033.jpg';
import img36 from '@assets/1783270628266_1783272479757.jpg';

export interface Product {
  id: string;
  name: string;
  image: string;
}

export const products: Product[] = [
  // — Batch 1 —
  { id: '1',  name: 'Miss Claire Hair Mayonnaise',              image: img1  },
  { id: '2',  name: 'Miss Claire Hair Food Banane',             image: img2  },
  { id: '3',  name: 'Miss Claire Hair Food Aloe Vera',          image: img3  },
  { id: '4',  name: 'Miss Claire Hair Food Avocat',             image: img4  },
  { id: '5',  name: 'Miss Claire Hair Food Coco',               image: img5  },
  { id: '6',  name: 'Nivea Men Dry Impact',                     image: img6  },
  { id: '7',  name: 'Tulipán Negro For Men Sport',              image: img7  },
  { id: '8',  name: 'Tulipán Negro Fragancia Original',         image: img8  },
  { id: '9',  name: 'Sanex Dermo Invisible',                    image: img9  },
  { id: '10', name: 'Sunsilk Brillance شامبو + بلسم',           image: img10 },
  { id: '11', name: 'Sunsilk Lisses et Soyeux شامبو + بلسم',   image: img11 },
  { id: '12', name: 'Sunsilk Force et Brillance شامبو + بلسم', image: img12 },
  { id: '13', name: 'Clear Hommes Purification Intense',        image: img13 },
  { id: '14', name: 'Swalis Eau Micellaire 3en1',               image: img14 },
  { id: '15', name: 'Swalis Mousse Micellaire Gentle Touch',    image: img15 },
  { id: '16', name: 'Calliderme Savon Visage بزيت الثوم',       image: img16 },
  { id: '17', name: 'Calliderme Savon Visage Noix de Coco',     image: img17 },
  { id: '18', name: "Calliderme Savon Visage d'Argan",          image: img18 },
  { id: '19', name: 'Sanicur Invisible Dry Anti-Perspirant',    image: img19 },
  // — Batch 2 —
  { id: '20', name: 'Balea Aloe Vera Deo Roll-on',              image: img20 },
  { id: '21', name: 'Balea Extra Dry Deo Roll-on',              image: img21 },
  { id: '22', name: 'Sanicur Invisible Dry للنساء',             image: img22 },
  { id: '23', name: 'Umbro Motion Deo Roll-on',                 image: img23 },
  { id: '24', name: 'Umbro Tempo Deo Roll-on',                  image: img24 },
  { id: '25', name: 'Zorah Lotion Corps',                       image: img25 },
  { id: '26', name: 'Zorah Eau Micellaire',                     image: img26 },
  { id: '27', name: 'Zorah Eau Micellaire Douceur',             image: img27 },
  { id: '28', name: 'Zorah Crème Solaire SPF 50+',              image: img28 },
  { id: '29', name: 'Evoria Tropical بخاخ عطري',                image: img29 },
  { id: '30', name: 'Evoria Sublime بخاخ عطري',                 image: img30 },
  { id: '31', name: 'Evoria Câlin بخاخ عطري',                   image: img31 },
  { id: '32', name: 'Evoria Jolie بخاخ عطري',                   image: img32 },
  { id: '33', name: 'Evoria Fraîcheur بخاخ عطري',               image: img33 },
  { id: '34', name: 'Evoria Rose Douce بخاخ عطري',              image: img34 },
  { id: '35', name: 'Evoria Vanille بخاخ عطري',                 image: img35 },
  { id: '36', name: 'Evoria Musk الطهارة بخاخ عطري',            image: img36 },
];
