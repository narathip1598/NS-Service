type FastAPIResponse = {
  Hello: string;
};

export default function HomePage() {
  return (
    <section>
      <h1 className="text-3xl font-bold mb-4">Welcome to My Next.js Site</h1>
      <p>This site is built with best practices using Next.js and TypeScript.</p>
    </section>
  );
}