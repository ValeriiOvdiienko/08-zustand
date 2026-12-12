import {
  QueryClient,
  HydrationBoundary,
  dehydrate,
} from "@tanstack/react-query";
//
import { fetchNoteById } from "@/lib/api/serverApi";
import NotePreviewClient from "@/app/(private routes)/@modal/(.)notes/[id]/NotePreview.client";
import { Metadata } from "next";
export const instant = false;
type Props = {
  params: Promise<{ id: string }>;
};
//
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const note = await fetchNoteById(id);
  return {
    title: `Note: ${note.title}`,
    description: `${note.content.slice(0, 30)}`,
    openGraph: {
      title: `Note: ${note.title}`,
      description: `Now you are on page by selected note: ${note.title}
      about: ${note.content.slice(0, 30)}`,
      images: [
        {
          url: "https://ac.goit.global/fullstack/react/notehub-og-meta.jpg",
          width: 1200,
          height: 630,
          alt: "NoteHub app picture",
        },
      ],
      url: `/notes/filter/${id}`,
    },
  };
}
//
const NotePreview = async ({ params }: Props) => {
  //
  const { id } = await params;
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotePreviewClient />
    </HydrationBoundary>
  );
};

export default NotePreview;
