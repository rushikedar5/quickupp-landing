export const metadata = {
  title: "Lead dashboard",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
  return <div className="min-h-screen bg-mist">{children}</div>;
}
