export const metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

// Restores the sidebar's collapsed/expanded choice before the first paint, so it never jumps.
const sidebarScript = `try{if(localStorage.getItem("qu-admin-sidebar")==="collapsed")document.documentElement.dataset.sidebar="collapsed"}catch(e){}`;

export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen bg-ground text-carbon">
      <script dangerouslySetInnerHTML={{ __html: sidebarScript }} />
      {children}
    </div>
  );
}
