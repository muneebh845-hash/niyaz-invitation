# Niyaz-e-Imam Jafar Sadiq (A.S) Invitation Card

## Files
- server.js            Backend
- public/index.html    Card ka text
- public/style.css     Design aur animation
- public/script.js     Lifafa, phool ki barsaat, countdown
- package.json

## Apne computer par chalana
1. https://nodejs.org se Node.js (LTS) install karein.
2. ZIP extract karein, us folder mein terminal/CMD kholein.
3. `node server.js`   (npm install ki zaroorat nahi)
4. Browser mein http://localhost:3000 kholein. Band karne ke liye Ctrl+C.

## Free hosting (GitHub + Render Static Site)
1. https://github.com par account > New repository (naam: niyaz-invitation).
2. "uploading an existing file" se yeh files aur public folder drag karein > Commit.
   Purani repo hai to nayi files upload karein (purani replace ho jayengi).
3. https://render.com > GitHub se sign in > New > Static Site > repository chunein.
4. Build Command: khali chhor dein. Publish Directory: public
5. Deploy. Jo .onrender.com link mile wahi share karein.

Backend ke saath chalana ho to: New > Web Service, Build Command `npm install`,
Start Command `node server.js`, Instance Type Free. (Yeh 15 minute baad so jata hai.)

## Text badalna
public/index.html mein likha hua badlein. Date/time badlein to public/script.js mein countdown bhi badlein.
