import { createLazyFileRoute } from "@tanstack/react-router";

export const Route = createLazyFileRoute("/about")({
    component: AboutRoute,
});

// About Route: Displays the acknowledgements and credits page.
function AboutRoute() {
    return (
        <div className="about-page">
            <h1>Acknowledgements</h1>
            <div className="about-content">
                <h2>Team Members</h2>
                <ul>
                    <li>
                        <strong>Bishesh Shahi</strong> - Full Stack Developer
                        <p>Responsible for the entire project lifecycle, including:</p>
                        <ul>
                            <li>Database Design & Implementation (SQLite)</li>
                            <li>Backend API Development (Node.js/Fastify)</li>
                            <li>Frontend UI/UX Design (React)</li>
                            <li>Integration & Testing</li>
                            <li>Documentation</li>
                        </ul>
                    </li>
                </ul>

                <h2>Credits & Resources</h2>
                <p>
                    This project was built using the following technologies and resources:
                </p>
                <ul>
                    <li>React.js - Frontend Library</li>
                    <li>TanStack Router - Routing</li>
                    <li>TanStack Query - Data Fetching</li>
                    <li>Fastify - Backend Framework</li>
                    <li>SQLite - Database</li>
                    <li>Google Fonts (Pacifico) - Typography</li>
                </ul>
            </div>
        </div>
    );
}
