interface ProjectPageProps {
  params: {
    slug: string;
  };
}

export default function ProjectPage({ params }: ProjectPageProps) {
  return (
    <div className="min-h-screen">
      <section className="container mx-auto px-4 py-16">
        <h1 className="text-4xl font-bold mb-4">Project: {params.slug}</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Project details for {params.slug}.
        </p>
      </section>
    </div>
  );
}

