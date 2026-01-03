import { Outlet } from "react-router-dom";
import Header from "@/components/layout/Header";

const AppLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* HEADER */}
      <div className="border-b">
        <div className="max-w-[1300px] mx-auto px-8 py-2">
          <Header />
        </div>
      </div>

      {/* MAIN */}
      <main className="flex-1 flex">
        <div className="max-w-[1300px] mx-auto px-8 flex flex-col flex-1">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
export default AppLayout;

