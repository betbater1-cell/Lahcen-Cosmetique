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

export interface Product {
  id: string;
  name: string;
  image: string;
}

export const products: Product[] = [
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
];
