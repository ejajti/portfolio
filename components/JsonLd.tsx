/** Strukturirani podaci. "<" se kodira da tekst nikad ne zatvori script oznaku. */
export default function JsonLd({ podaci }: { podaci: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(podaci).replace(/</g, "\\u003c") }}
    />
  );
}
