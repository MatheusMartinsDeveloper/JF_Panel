import Header from "../components/dashboard/Header";
import SideBar from "../components/dashboard/SideBar";

export default function DashboardLayout({ children }: any) {
    return (
        <div className="flex flex-col h-screen overflow-hidden">
            <Header />
            <div className="flex flex-1 overflow-hidden">
                <SideBar />
                <main className="flex flex-1 overflow-y-auto">
                    {children}
                </main>
            </div>
        </div>
    );
}