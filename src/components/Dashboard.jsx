import Sidebar from './Sidebar';
import Feed from './Feed';
import Composer from './Composer';

export default function Dashboard() {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <main className="flex-1 flex flex-col bg-ink-950">
        <Feed />
        <Composer />
      </main>
    </div>
  );
}
