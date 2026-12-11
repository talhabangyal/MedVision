import { Suspense } from "react";
import { PublicationDetailContent } from "@/components/publications";

async function PublicationDetailPageContent({ params }) {
  const { slug } = await params;
  return <PublicationDetailContent slug={slug} />;
}

export default function PublicationDetailPage({ params }) {
  return (
    <Suspense fallback={null}>
      <PublicationDetailPageContent params={params} />
    </Suspense>
  );
}
