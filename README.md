This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Lab Answers

### Why do we `await params` in Next.js 16?
In Next.js 16, `params` does not give us the value right away because it is a Promise. We use `await` first so we can get the `slug` from the address.

### When does `loading.tsx` show, and when does `error.tsx` show?
`loading.tsx` shows while the page is still getting ready, like during the 2-second delay. `error.tsx` shows when something goes wrong and the page throws an error, like when we visit `/projects/broken`.

### Why must `error.tsx` start with `"use client"`?
An error screen has to be a Client Component to catch errors. It also has a Try again button that needs to work when clicked in the browser.

## Lab 3 Answers

### Which of your files are Client Components, and why?
`app/projects/project-search.tsx` and `app/projects/[slug]/favorite-button.tsx` are Client Components because they use `useState` to remember typed text and clicks. `app/projects/error.tsx` is one too, because error screens have to be.

### Why is your /projects page not a Client Component?
It only reads the project data and shows the list, with no state or clicks, so it can stay on the server. The interactive search part is in its own small file.

### How does the list get from the server page to the search box?
The server page imports the projects and passes them to `ProjectSearch` as a prop (`projects={projects}`). The search box then filters that list as you type.