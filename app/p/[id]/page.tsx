import { notFound } from "next/navigation";
import clientPromise from "@/lib/mongodb";

export default async function PastePage({ params }: { params: { id: string } }) {
  const client = await clientPromise;
  const db = client.db(); // ✅ FIXED

  const paste = await db.collection("pastes").findOne({ id: params.id });

  if (!paste) notFound();

  if (paste.expires_at && Date.now() > paste.expires_at) notFound();

  if (paste.max_views && paste.views >= paste.max_views) notFound();

  await db.collection("pastes").updateOne(
    { id: params.id },
    { $inc: { views: 1 } }
  );

  return (
    <pre style={{ padding: "20px", whiteSpace: "pre-wrap" }}>
      {paste.content}
    </pre>
  );
}
