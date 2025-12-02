import SideBar from "./SideBar";
import ContentDashboard from "./ContentDashboard";

export default function Content() {
    return (
        <section className="flex flex-1">
            <SideBar />
            <ContentDashboard />
        </section>
    );
}