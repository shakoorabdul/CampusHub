import Head from "next/head";
import CourseSchedule from "../components/CourseSchedule";
import AcademicProgress from "../components/AcademicProgress";

export default function AcademicDetails() {
    return (
        <>
            <Head>
                <title>Academic Details - CampusHub</title>
                <meta 
                name="description" 
                content="View your academic details, including course schedule and progress."
                />
            </Head>
            <main>
                <h1>Academic Details</h1>
                <p>View your academic details, including course schedule and progress.</p>
                <CourseSchedule />
                <AcademicProgress />
            </main>
        </>
    );
}