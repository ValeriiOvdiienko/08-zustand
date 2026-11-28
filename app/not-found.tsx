import css from "@/app/Home.module.css";
import type { Metadata } from "next";
//
export const metadata: Metadata = {
  title: "404 - Page not found | NoteHub",
  description: "This page does not exist :(",
  openGraph: {
    title: "NoteHub",
    description:
      "A simple note app to catch all your important notes and plans in one place",
    images: [
      {
        url: "https://ac.goit.global/fullstack/react/notehub-og-meta.jpg",
        width: 1200,
        height: 630,
        alt: "NoteHub app picture",
      },
    ],
    url: "https://notehub.com/",
  },
};
const NotFound = () => {
  return (
    <>
      <h1 className={css.title}>404 - Page not found</h1>
      <p className={css.description}>
        Sorry, the page you are looking for does not exist.
      </p>
    </>
  );
};

export default NotFound;
