#!/bin/bash
mkdir -p /app/applet/app/\(admin\)/admin/{posts,categories,authors,media,pages,comments,newsletter,subscribers,analytics,ai,users,settings,appearance,plugins,tools,reports,activity}

for section in posts categories authors media pages comments newsletter subscribers analytics ai users settings appearance plugins tools reports activity; do
  mkdir -p "/app/applet/app/(admin)/admin/$section"
  cat << PAGE_EOF > "/app/applet/app/(admin)/admin/$section/page.tsx"
export default function ${section^}AdminPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold font-serif capitalize">${section}</h1>
      <div className="rounded-xl border border-border bg-card text-card-foreground shadow-sm p-6">
        <p className="text-muted-foreground">The ${section} module is currently under construction.</p>
      </div>
    </div>
  );
}
PAGE_EOF
done

mkdir -p /app/applet/app/\(website\)/{journal,culture,design,technology,about}

for section in journal culture design technology about; do
  mkdir -p "/app/applet/app/(website)/$section"
  cat << PAGE_EOF > "/app/applet/app/(website)/$section/page.tsx"
export default function ${section^}Page() {
  return (
    <div className="container mx-auto max-w-7xl px-4 md:px-8 py-24 min-h-[60vh] flex flex-col items-center justify-center text-center">
      <h1 className="text-5xl md:text-7xl font-bold font-serif mb-6 capitalize">${section}</h1>
      <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
        Explore our curated collection of articles and insights on ${section}. Content for this section is coming soon.
      </p>
    </div>
  );
}
PAGE_EOF
done
