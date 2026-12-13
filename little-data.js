/* Little Things ke cards.
   Har card = ["front par kya likha ho", "palatne par kya likha ho"].
   Naya card add karne ke liye ek aur [ "...", "..." ], line copy kar do. */
const LOVE_CARDS = [
  [
    "Tum se baat ho jaye",
    "To pata nahi kyun mood khud hi acha ho jata hai."
  ],
  [
    "Tumhari choti choti baatein",
    "Mujhe sab yaad rehti hain, chahe tum khud bhool jao."
  ],
  [
    "Tumhari hansi",
    "Sach mein, tum hansti ho to bohat pyari lagti ho."
  ],
  [
    "Tum se baat karna",
    "Kabhi kabhi bas dil karta hai ke baat khatam hi na ho."
  ],
  [
    "Tumhara message",
    "Aata hai to chehre par khud hi smile aa jati hai."
  ],
  [
    "Tumhari zid",
    "Bachon ki tarah zid karti ho, lekin mujhe achi lagti hai."
  ],
  [
    "Tumhara pyaar se baat karna",
    "Us waqt sach mein sab kuch acha lagne lagta hai."
  ],
  [
    "Tum kitni khaas ho",
    "Shayad tumhein khud bhi andaza nahi hai."
  ],
  [
    "Tum se larna",
    "Lekin ladai ke baad bhi dil tumse hi baat karna chahta hai."
  ],
  [
    "Tumhari awaaz",
    "Ab to iski bhi aadat si ho gayi hai."
  ],
  [
    "Tumhara saath",
    "Tum paas ho to kisi aur cheez ki itni fikar nahi rehti."
  ],
  [
    "Tumhari be-tuki baatein",
    "Pata nahi kyun, lekin mujhe bohat achi lagti hain."
  ],
  [
    "Tumhein dekhna",
    "Kabhi kabhi bas dekhta rehta hoon aur sochta hoon kitni pyari ho."
  ],
  [
    "Tumhare saath guzra waqt",
    "Pata nahi kyun, har baar bohat yaad aata hai."
  ],
  [
    "Tumhara mera khayal rakhna",
    "Jab tum aisa karti ho na, dil ko bohat acha lagta hai."
  ],
  [
    "Tumhari narazgi",
    "Bas zyada der baat band mat kiya karo, acha nahi lagta."
  ],
  [
    "Tumhare saath har baat share karna",
    "Choti se choti cheez bhi tumhein batane ka dil karta hai."
  ],
  [
    "Tum meri aadat ho",
    "Aur sach kahoon to mujhe ye aadat bohat pasand hai."
  ],
  [
    "Jab tum mera naam leti ho",
    "Pata nahi kyun, lekin bohat acha sa lagta hai."
  ],
  [
    "Tumhari choti choti baatein",
    "Woh bhi yaad rehti hain jo tum khud bhool jati ho."
  ],
  [
    "Tumse milne ka khayal",
    "Soch kar hi chehre par smile aa jati hai."
  ],
  [
    "Tumhare saath baatein",
    "Main tumhare saath ghanton baith kar baatein kar sakta hoon."
  ],
  [
    "Tumhari tasveer",
    "Ek picture bhi kabhi kabhi mera poora din bana deti hai."
  ],
  [
    "Tumhara sharmana",
    "Jab tum thora sa sharmati ho na, bohat cute lagti ho."
  ],
  [
    "Tumhara mere liye waqt nikalna",
    "Mujhe ye choti si baat bhi bohat special feel karwati hai."
  ],
  [
    "Jab tumse baat nahi hoti",
    "To din mein kuch kami si mehsoos hoti hai."
  ],
  [
    "Tumhare saath mazaq karna",
    "Meri favourite cheezon mein se ek hai."
  ],
  [
    "Tumhara meri fikar karna",
    "Jab tum poochti ho sab theek hai na, dil khush ho jata hai."
  ],
  [
    "Tumhari har nayi picture",
    "Mujhe har baar pehle se zyada achi lagti hai."
  ],
  [
    "Tumhare saath future",
    "Kabhi kabhi sochta hoon aur bas smile aa jati hai."
  ],
  [
    "Tumhein tang karna",
    "Sirf is liye karta hoon ke tum hans do."
  ],
  [
    "Tumhari choti si khushi",
    "Pata nahi kyun, mujhe bhi utna hi khush kar deti hai."
  ],
  [
    "Mere din ka favourite hissa",
    "Woh hota hai jab tumse baat hoti hai."
  ],
  [
    "Tumhara mujhe samjhana",
    "Jab pyaar se samjhati ho to bas sunte rehne ka dil karta hai."
  ],
  [
    "Tumhare saath khamoshi",
    "Tum paas ho to chup rehna bhi boring nahi lagta."
  ],
  [
    "Tumhari ajeeb si aadatein",
    "Jo shayad kisi aur ko samajh na aayein, mujhe phir bhi pasand hain."
  ],
  [
    "Tumhein khush dekhna",
    "Sach mein, tum khush hoti ho to mujhe bhi sukoon milta hai."
  ],
  [
    "Tumhara mujhe tang karna",
    "Kabhi bohat tang karti ho, lekin phir bhi sabse pyari ho."
  ],
  [
    "Tumse har baat kehna",
    "Mujhe acha lagta hai ke main tumhare saath sab kuch share kar sakta hoon."
  ],
  [
    "Tumhara khayal aana",
    "Aur phir bina kisi wajah ke khud hi muskura dena."
  ],
  [
    "Tum meri khushiyon ki wajah ho",
    "Tum sirf meri life ka hissa nahi, bohat important hissa ho."
  ],
  [
    "Tumhara kehna apna khayal rakhna",
    "Pata nahi kyun, tumse sun kar ye baat aur bhi achi lagti hai."
  ],
  [
    "Tumhare saath choti choti yaadein",
    "Mujhe nahi pata kyun, lekin ye sab mere liye bohat special hain."
  ],
  [
    "Tumhari aadatein",
    "Jaisi bhi hain, mujhe tum waise hi pasand ho."
  ],
  [
    "Tumse baat karte hue",
    "Waqt ka pata hi nahi chalta."
  ],
  [
    "Kabhi kabhi dil karta hai",
    "Tumhein bataoon ke main tumhein kitna chahta hoon."
  ],
  [
    "Tumhare saath guzra ek acha pal",
    "Bohat der tak mere chehre par smile rakhta hai."
  ],
  [
    "Tumhara meri life mein hona",
    "Bas yehi baat mere liye bohat achi hai."
  ],
  [
    "Tumhari hansi hamesha rahe",
    "Main chahta hoon tum hamesha mere saath aise hi hansti raho."
  ],
  [
    "Aur aakhir mein...",
    "Tum ho to mere liye bohat kuch hai. ❤️"
  ]
];

const HATE_CARDS = [
  [
    "I hate how you're so free with other boys.",
    "It makes me uncomfortable in ways I can't explain."
  ],
  [
    "I hate you going out alone with Shayan.",
    "I wish I didn't have to worry about it."
  ],
  [
    "I hate when you call me 'Tum'.",
    "I miss the way you used to address me."
  ],
  [
    "I hate when you ignore my messages.",
    "I keep waiting for your reply."
  ],
  [
    "I hate when you talk to someone else mid-conversation.",
    "It makes me feel like I'm not important."
  ],
  [
    "I hate when you cut the call without telling me.",
    "At least let me know before you go."
  ],
  [
    "I hate when you stay silent on calls.",
    "I just want to hear your voice."
  ],
  [
    "I hate when you add boys on Snapchat.",
    "It makes me uncomfortable."
  ],
  [
    "I hate seeing you laugh and joke with other boys.",
    "I wish I could have that side of you all to myself."
  ],
  [
    "I hate when you're too bold.",
    "Sometimes I wish you'd understand my feelings."
  ],
  [
    "I hate when you hide things from me.",
    "I want us to be honest with each other."
  ],
  [
    "I hate when you give others more importance than me.",
    "I want to feel special in your life too."
  ],
  [
    "I hate when you lie to me.",
    "The truth matters more to me than anything."
  ],
  [
    "I hate when you're with me but busy with someone else.",
    "I want your attention when we're together."
  ],
  [
    "I hate when you don't share little things with me.",
    "I want to be part of your everyday life."
  ],
  [
    "I hate when you make fun of me when I'm upset.",
    "Sometimes I just need you to understand me."
  ],
  [
    "I hate when you show me attitude.",
    "I want us to talk with love, not ego."
  ],
  [
    "I hate when you interrupt me.",
    "Sometimes I just want you to listen."
  ],
  [
    "I hate when you hide your WhatsApp last seen and online status.",
    "It makes me wonder why you don't want me to see it."
  ]
];
  

