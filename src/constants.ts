import { Product, Category } from './types';

export const SAMPLE_CATEGORIES: Category[] = [
  { id: 'electronics', name: 'ইলেকট্রনিক্স', icon: 'laptop' },
  { id: 'fashion', name: 'ফ্যাশন', icon: 'apparel' },
  { id: 'kitchen', name: 'রান্নাঘর', icon: 'blender' },
  { id: 'beauty', name: 'সৌন্দর্য', icon: 'face' },
  { id: 'grocery', name: 'মুদি', icon: 'ios' },
];

export const SAMPLE_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'এমারেল্ড কাইনেটিক স্নিকার্স',
    description: 'বাউন্ডারি-পুশারদের জন্য তৈরি। ভেলোসিটি নাইট্রো এলিট আমাদের সিগনেচার কার্বন-ফাইবার টেক এবং আল্ট্রা-লাইটওয়েট ফোম ব্যবহার করে তৈরি করা হয়েছে যা আপনাকে সর্বোচ্চ এনার্জি রিটার্ন দেবে।',
    price: 210,
    discountPrice: 189,
    category: 'fashion',
    images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuCC2IevTZZnTJrnt0eA9fPuYz_2p9PKCLvteBsTpEwsb01JWbx9zY-Cf3ykasukTHE7QhHqCZ3GsJrs1EcjNhnT3Mzehic1DTyqpm2YlLKBtr66mM0ZdGNnxuGflztuJbdOt-Zy_4G8hrwp5HryCcUImS5mvgWbrPYG2HqnJpaezUf0uwKj3CmVGrZpntDpOOtQ0_UtnbMcL2jtHAlrFU9oYDJdIO_V2tw5r5xaCUr0hRV3bw8PztaTlAd80xJWI-jbYiqGqDr3-9M'],
    rating: 4.5,
    reviewsCount: 1200,
    stock: 10,
  },
  {
    id: 'p2',
    name: 'অনিক্স ক্রোনো মিনিমালিস্ট',
    description: 'সাদা ভেলভেট কুশনের উপর আধুনিক মিনিমালিস্ট ম্যাট ব্ল্যাক ঘড়ি, প্রফেশনাল স্টুডিও প্রোডাক্ট ফটোগ্রাফি, মার্জিত ছায়া।',
    price: 350,
    category: 'electronics',
    images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuCa0drpOjV_dZqwQQCyhplttUMnhm-jhqvlBPldMWZNucEv6DlgpuR5eL21jI-T3n5CF6Agi2fFAkBe8amV7FwyF5nOyV2DV8yzvLArVgiCIhdwdFWloV5_vyFVauB-yzmlT2JgSCqcbTaKXFamx6Od_yViOvBhqaXVaY39iHz9aLbBFldGsLMIUE6as8vS5DI_T3UTtaNR6FHFnHuBv-NU_RsYiTiAhxPfOe9vJGuwPHQJVpUxAkQzn80wd2Bwmy0-DrC_rMd19WI'],
    rating: 4.8,
    reviewsCount: 350,
    stock: 5,
  },
  {
    id: 'p3',
    name: 'স্টুডিও প্রো ওয়্যারলেস',
    description: 'কাঠের ডেস্কের উপর মসৃণ কালো ওয়্যারলেস নয়েজ-ক্যান্সেলিং হেডফোন, বায়ুমণ্ডলীয় আলো, ডেপথ অফ ফিল্ড।',
    price: 598,
    category: 'electronics',
    images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuAIQ_iGPOWqxHXK91n3bOnfzULGSxDfZHMKt0g1YXKGoI-wu8_G-LSuRCDbGozH5Q-ypOq-QFP2SN3Q2ah9xnUl3hGV1kTVk4RVRzI9tdY8-hBObEEzmy3lSfW526vh6XcZnpDIAah9gaHXIa1bCaSgB1u0526GQ79J0KpV-SWF7GqDQoksCQ0AiHi6n2XzQI1DtnxiZEB0s4vz_MRcCzZ_eSABv0rjD9kJcD0OwUVWEeOgSRbeRJBLyM-7hoPk5PgOwo4y6CjhDYw'],
    rating: 4.7,
    reviewsCount: 850,
    stock: 15,
  },
];
