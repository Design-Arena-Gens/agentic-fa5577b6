import { NewsDashboard } from "../components/news-dashboard";
import { fetchBiosimilarUpdates } from "../lib/fetch-news";

export default async function Home() {
  const { updates, errors } = await fetchBiosimilarUpdates();

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-50 via-white to-zinc-100 font-sans">
      <NewsDashboard updates={updates} errors={errors} />
    </div>
  );
}
