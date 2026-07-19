# Photo Upload Setup (Netlify)

Ab admin panel se photo upload karne pe wo **Netlify pe real save** hota hai aur turant
public "Gallery" section mein sabko dikhta hai — localStorage nahi use ho raha.

## Kaise kaam karta hai

- `netlify/functions/gallery-upload.js` — admin jo photo bhejta hai use save karta hai
- `netlify/functions/gallery-list.js` — saari uploaded photos ki list deta hai (public gallery + admin panel dono isi se load karte hain)
- `netlify/functions/gallery-image.js` — actual photo bytes serve karta hai
- `netlify/functions/gallery-delete.js` — admin photo remove kare to use hota hai

Storage ke liye **Netlify Blobs** use ho raha hai — ye Netlify ka built-in storage hai,
alag se koi database ya paid service setup nahi karni padegi.

## Deploy karne se pehle — 1 zaroori step

Netlify dashboard mein jaake ek environment variable set karo:

1. Netlify site dashboard → **Site configuration → Environment variables**
2. Add variable: `ADMIN_TOKEN` = `sjs@1234`
   (ye wahi value honi chahiye jo `index.html` ke andar `ADMIN_TOKEN` variable mein hai —
   admin login wale IIFE ke shuru mein milegi)
3. Save karke site ko re-deploy karo

Ye step isliye zaroori hai taaki koi bahar ka banda seedha API URL hit karke random
photos upload/delete na kar sake.

## Deploy kaise karein

Agar aap Git (GitHub/GitLab) se Netlify connect kar rahe ho:
- Ye poora folder (`index.html`, `netlify.toml`, `package.json`, `netlify/functions/`,
  aur aapka `images/` folder) apne repo mein daal do aur push kar do. Netlify khud
  `npm install` karke functions build kar dega.

Agar Netlify CLI se deploy kar rahe ho:
```
npm install
netlify deploy --prod
```

## Limits

- Ek photo max **4MB** (client side check) / **5MB** (server side hard limit)
- Bahut zyada photos (jaise sainkdo) upload karne pe list load thoda slow ho sakta hai —
  abhi ke liye school gallery ke liye ye kaafi hai

## Note

- Purani 8 "Mother's Day" wali images (`images/mothersday-*.jpg`) waise hi static files
  hain — wo admin panel se delete nahi hoti, sirf naye upload kiye gaye photos manage
  hote hain.
- Notices (announcements) section abhi bhi localStorage hi use kar raha hai — sirf
  photo upload wala part fix kiya gaya hai jaisा aapne poocha tha. Agar notices ko bhi
  isi tarah server pe save karwana ho to bata dena, wo bhi same tarike se ho sakta hai.
