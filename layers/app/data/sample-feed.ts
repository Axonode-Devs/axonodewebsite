import type { FeedPost, Startup } from '../types/feed'

// Invented startups for the preview. Replace with API data.
export const sampleStartups: Startup[] = [
  { id: 'tarlam', name: 'Tarlam', stage: 'users', color: 'var(--main1-color)', tagline: { tr: 'Küçük çiftçiler için sulama takibi', en: 'Irrigation tracking for small farms' } },
  { id: 'notka', name: 'Notka', stage: 'prototype', color: 'var(--main2-color)', tagline: { tr: 'Ders notlarını sınav sorusuna çevirir', en: 'Turns lecture notes into quiz questions' } },
  { id: 'durak', name: 'Durak', stage: 'idea', color: 'var(--main3-color)', tagline: { tr: 'Kampüs içi ortak yolculuk', en: 'Ride sharing on campus' } },
  { id: 'kilden', name: 'Kilden', stage: 'revenue', color: 'var(--main1-color)', tagline: { tr: 'Seramik atölyeleri için sipariş yönetimi', en: 'Order management for ceramic studios' } },
]

const [tarlam, notka, durak, kilden] = sampleStartups as [Startup, Startup, Startup, Startup]

export const samplePosts: FeedPost[] = [
  {
    id: 'p1', startup: notka, kind: 'launch', hoursAgo: 2, supports: 48, supported: false,
    text: {
      tr: 'Notka’nın ilk sürümü açık. Ders notunun fotoğrafını yükle, sana 10 soruluk bir deneme hazırlasın. En çok merak ettiğimiz şey: sorular gerçekten sınava benziyor mu?',
      en: 'The first version of Notka is live. Upload a photo of your notes and get a 10-question practice test. What we want to know most: do the questions feel like a real exam?',
    },
  },
  {
    id: 'p2', startup: durak, kind: 'hiring', hoursAgo: 5, supports: 21, supported: false,
    text: {
      tr: 'Fikri 30 öğrenciyle konuştuk, 22’si haftada en az bir kez kullanacağını söyledi. Şimdi ilk prototipi birlikte yapacak iki kişi arıyoruz.',
      en: 'We talked to 30 students and 22 said they would use this at least once a week. Now we need two people to build the first prototype with us.',
    },
    roles: [
      { tr: 'Mobil geliştirici', en: 'Mobile developer' },
      { tr: 'Arayüz tasarımcısı', en: 'UI designer' },
    ],
  },
  {
    id: 'p3', startup: tarlam, kind: 'milestone', hoursAgo: 9, supports: 134, supported: false,
    text: {
      tr: '100. tarla sisteme eklendi. İlk 10 tarlayı kapı kapı dolaşarak bulmuştuk, son 40’ı birbirine tavsiye eden çiftçilerden geldi.',
      en: 'Field number 100 just joined. We found the first 10 by knocking on doors; the last 40 came from farmers telling each other.',
    },
  },
  {
    id: 'p4', startup: kilden, kind: 'hiring', hoursAgo: 26, supports: 37, supported: false,
    text: {
      tr: 'Siparişler büyüdü, destek mesajlarına yetişemiyoruz. Atölyelerle doğrudan konuşacak bir ekip arkadaşı arıyoruz.',
      en: 'Orders have grown and we can’t keep up with support. We’re looking for a teammate to talk with studios directly.',
    },
    roles: [{ tr: 'Müşteri ilişkileri', en: 'Customer relations' }],
  },
]
