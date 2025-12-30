import { fetchPaste } from "../../../lib/paste.service";

export default async function PastePage({
  params,
}: {
  params: { id: string };
}) {
  const result = await fetchPaste(params.id);

  if (!result) {
    return <h1>404 – Paste not found</h1>;
  }

  return (
    <pre style={{ padding: "2rem", whiteSpace: "pre-wrap" }}>
      {result.paste.content}
    </pre>
  );
}
