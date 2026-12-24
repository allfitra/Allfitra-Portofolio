# My Portofolio || Alfitra Fadjri

<img src="./public/display-home.png" alt="Home-Display" height="200"/>

## About

Welcome to my personal portfolio repository, this is a repository for a portfolio website that showcases my resume and the activities I have accomplished.

## Getting Started

1. Clone the repository:

```
$ git clone https://github.com/allfitra/Allfitra-Portofolio.git
```

2. Install dependencies:

```
$ npm install
```

3. Run the development server:

```
$ npm run dev
```

4. Explore, contribute, and enjoy!

## Support and Contact

For any issues or queries, feel free to reach out to us on [My social media](https://www.linkedin.com/in/alfitra-fadjri/).

# Thank You

## Environment variables

Copy `.env.example` to `.env`. Every variable starting with `VITE_` ends up in the public browser bundle, so never put a secret in one.

## Security setup

Login screens only hide the interface. The data is protected by these rules, which must be installed by hand:

1. Firebase Console > Authentication: enable Email/Password and create one admin user.
2. Put that user's UID in `firestore.rules`, then publish it in Firestore > Rules.
3. Open `/world-cup-admin`, sign in, and run "Bersihkan Data Peserta" once.
4. Supabase > Authentication: create one user and turn off public sign-ups.
5. Put that user's UID in `supabase/policies.sql`, then run it in the SQL Editor. Any other app using `money_management` must sign in too.
