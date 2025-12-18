import { Outlet } from "react-router-dom";
import Header from "./Header";

const AppLayout = () => {
  return (
    <div>
      <div className="py-4 border-b">
        <Header />
      </div>
      <div className="max-w-[1300px] mx-auto px-8">
        <div className="font-bold">SIDEBAR</div>
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
};
export default AppLayout;
