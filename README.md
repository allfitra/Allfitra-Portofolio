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

These rules protect the data and must be installed by hand:

1. Firebase Console > Firestore > Rules: publish `firestore.rules`. Messages are public to read by choice (`/230701` has no login); editing and deleting is only possible from the console.
2. Supabase > Authentication: create one user and turn off public sign-ups.
3. Put that user's UID in `supabase/policies.sql`, then run it in the SQL Editor. Any other app using `money_management` must sign in too.
