import { PublicationDetailContent } from "@/components/publications";

export default async function PublicationDetailPage({ params }) {
  const { slug } = await params;
  return <PublicationDetailContent slug={slug} />;
}
