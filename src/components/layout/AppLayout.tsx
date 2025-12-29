import { Outlet } from "react-router-dom";
import Header from "./Header";

const AppLayout = () => {
  return (
    <div>
      <div className="border-b">
        <div className="max-w-[1300px] mx-auto px-8 py-2">
          <Header />
        </div>
      </div>

      <main className="max-w-[1300px] mx-auto px-8">
        <Outlet />
      </main>
    </div>
  );
};
export default AppLayout;
