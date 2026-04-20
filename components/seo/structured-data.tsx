type JsonLdValue =
  | Record<string, unknown>
  | Array<Record<string, unknown>>;

type StructuredDataProps = {
  data: JsonLdValue;
};

export function StructuredData({ data }: StructuredDataProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
