import { Suspense } from "react";
import {
  QueryClient,
  HydrationBoundary,
  dehydrate,
} from "@tanstack/react-query";
import { fetchNotes } from "@/lib/api";
import { NotesClient } from "@/app/notes/filter/[...slug]/Notes.client";
import { Metadata } from "next";
//
interface NotesPageProps {
  params: Promise<{ slug: string[] }>;
}
//
export async function generateMetadata({
  params,
}: NotesPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = slug[0] === "all" ? undefined : slug[0];
  return {
    title: `${category}`,
    description: `Now you are on page by chosen category: ${category}`,
    openGraph: {
      title: `NoteHub filted by category: ${category}`,
      description: `Now you are on page by chosen category: ${category}`,
      images: [
        {
          url: "https://ac.goit.global/fullstack/react/notehub-og-meta.jpg",
          width: 1200,
          height: 630,
          alt: "NoteHub app picture",
        },
      ],
      url: `/notes/filter/${category}`,
    },
  };
}
// 1. Внутрішній серверний компонент, який чекає params і префетчить дані
async function NotesFetcher({ params }: NotesPageProps) {
  const queryClient = new QueryClient();
  const { slug } = await params;
  const category = slug[0] === "all" ? undefined : slug[0];

  await queryClient.prefetchQuery({
    queryKey: ["notes", 1, "", category],
    queryFn: () => fetchNotes("", 1, category),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient tag={category} />
    </HydrationBoundary>
  );
}

// 2. Сама сторінка тепер синхронна і миттєво рендерить Suspense
export default function NotesPage({ params }: NotesPageProps) {
  return (
    <Suspense fallback={<p>Loading notes...</p>}>
      <NotesFetcher params={params} />
    </Suspense>
  );
}
