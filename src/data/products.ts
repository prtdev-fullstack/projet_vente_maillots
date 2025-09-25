import { Product } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Maillot Domicile PSG 2024',
    team: 'Paris Saint-Germain',
    league: 'Ligue 1',
    price: 89.99,
    originalPrice: 109.99,
    images: [
      'https://thumblr.uniid.it/product/392883/bcce93458467.jpg?width=1920&format=webp&q=75',
      'https://thumblr.uniid.it/product/392883/342b8c7dd6af.jpg?width=1920&format=webp&q=75'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    category: 'club',
    description: 'Maillot officiel domicile du Paris Saint-Germain pour la saison 2024. Technologie Dri-FIT pour une évacuation optimale de la transpiration.',
    features: ['Technologie Dri-FIT', '100% Polyester recyclé', 'Coupe standard', 'Logos brodés'],
    inStock: true,
    rating: 4.8,
    reviews: 124
  },
  {
    id: '2',
    name: 'Maillot Domicile Real Madrid 2024',
    team: 'Real Madrid',
    league: 'La Liga',
    price: 94.99,
    images: [
      'https://thumblr.uniid.it/product/397040/3f2ca9b9392c.jpg?width=1920&format=webp&q=75',
      'https://thumblr.uniid.it/product/397040/fa778145f935.jpg?width=1920&format=webp&q=75'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    category: 'club',
    description: 'Maillot emblématique du Real Madrid avec le design classique blanc royal. Qualité premium pour les fans des Merengues.',
    features: ['Tissu respirant', 'Design authentique', 'Écusson thermocollé', 'Coupe athlétique'],
    inStock: true,
    rating: 4.9,
    reviews: 89
  },
  {
    id: '3',
    name: 'Maillot Équipe de France 2025',
    team: 'France',
    league: 'Équipe Nationale',
    price: 84.99,
    originalPrice: 99.99,
    images: [
      'https://dimension-foot.com/23166-large_default/maillot-france-2024-2025-h.jpg',
      'https://footdealer.co/wp-content/uploads/2024/03/Maillot-Enfant-Equipe-De-France-Domicile-Euro-2024-3-800x800.jpg'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    category: 'national',
    description: 'Maillot officiel de l\'équipe de France pour les compétitions internationales. Arborez fièrement les couleurs tricolores.',
    features: ['Bleu France authentique', 'Coq brodé', 'Technologie AEROREADY', 'Matière recyclée'],
    inStock: true,
    rating: 4.7,
    reviews: 156
  },
  {
    id: '4',
    name: 'Maillot Manchester United Domicile',
    team: 'Manchester United',
    league: 'Premier League',
    price: 92.99,
    images: [
      'https://thumblr.uniid.it/product/396416/d63c56bfe14f.jpg?width=1920&format=webp&q=75',
      'https://thumblr.uniid.it/product/396416/a9327389a943.jpg?width=1920&format=webp&q=75'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    category: 'club',
    description: 'Le rouge légendaire de Manchester United dans sa version 2024. Un incontournable pour tous les supporters des Red Devils.',
    features: ['Rouge Manchester iconique', 'Logo du diable rouge', 'Matière performance', 'Coupe moderne'],
    inStock: true,
    rating: 4.6,
    reviews: 203
  },
  {
    id: '5',
    name: 'Maillot FC Barcelone Domicile',
    team: 'FC Barcelone',
    league: 'La Liga',
    price: 89.99,
    images: [
      'https://thumblr.uniid.it/product/408200/c7b2a283a09e.jpg?width=1920&format=webp&q=75',
      'https://thumblr.uniid.it/product/408200/bbb3e3e49811.jpg?width=1920&format=webp&q=75'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    category: 'club',
    description: 'Les couleurs blaugrana du FC Barcelone avec le design traditionnel. Qualité officielle pour les supporters culés.',
    features: ['Rayures blaugrana', 'Écusson tissé', 'Technologie Climalite', 'Coupe ergonomique'],
    inStock: true,
    rating: 4.8,
    reviews: 178
  },
  {
    id: '6',
    name: 'Maillot Brésil Édition Spéciale',
    team: 'Brésil',
    league: 'Équipe Nationale',
    price: 99.99,
    images: [
      'https://i.etsystatic.com/33023098/r/il/3305af/4398660839/il_fullxfull.4398660839_mrj7.jpg',
      'https://backtothefootball.com/wp-content/uploads/2022/07/BRE04_2-920x1227.png'
    ],
    sizes: ['M', 'L', 'XL'],
    category: 'special',
    description: 'Édition spéciale du maillot brésilien avec des détails dorés. Une pièce de collection pour célébrer la Seleção.',
    features: ['Jaune auriverde', 'Détails dorés', 'Édition limitée', 'Matière premium'],
    inStock: true,
    rating: 4.9,
    reviews: 67
  }
];