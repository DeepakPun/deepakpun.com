import {
    Document,
    Page,
    Text,
    View,
    Link,
    StyleSheet,
} from "@react-pdf/renderer";
import { resumeData, type SkillCategory } from "@/constants/resumeData";

const styles = StyleSheet.create({
    page: {
        paddingTop: 26,
        paddingBottom: 26,
        paddingHorizontal: 34,
        fontSize: 10.3,
        fontFamily: "Helvetica",
        color: "#111827",
        lineHeight: 1.34,
    },
    header: {
        borderBottomWidth: 1.5,
        borderBottomColor: "#111827",
        borderBottomStyle: "solid",
        paddingBottom: 6,
        marginBottom: 9,
    },
    name: {
        fontSize: 23,
        fontWeight: "bold",
        letterSpacing: 0.5,
        lineHeight: 1.05,
        marginBottom: 3,
    },
    role: {
        fontSize: 11.5,
        color: "#374151",
        marginBottom: 3,
    },
    contact: {
        fontSize: 9.4,
        color: "#4B5563",
    },
    contactLink: {
        color: "#4B5563",
        textDecoration: "none",
    },
    section: {
        marginTop: 9,
    },
    sectionTitle: {
        fontSize: 11,
        fontWeight: "bold",
        textTransform: "uppercase",
        borderBottomWidth: 0.75,
        borderBottomColor: "#D1D5DB",
        borderBottomStyle: "solid",
        paddingBottom: 2,
        marginBottom: 4.5,
        letterSpacing: 0.6,
    },
    skillRow: {
        flexDirection: "row",
        marginBottom: 2.5,
    },
    skillLabel: {
        fontWeight: "bold",
        width: 102,
    },
    skillList: {
        flex: 1,
    },
    projectBlock: {
        marginBottom: 5.5,
    },
    projectHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 1.5,
    },
    projectTitle: {
        fontWeight: "bold",
        fontSize: 10.7,
    },
    projectUrl: {
        fontSize: 9.4,
        color: "#2563EB",
        textDecoration: "none",
    },
    jobBlock: {
        marginBottom: 5.5,
    },
    jobTitle: {
        fontWeight: "bold",
        fontSize: 10.7,
        marginBottom: 1.5,
    },
    jobCompany: {
        fontWeight: "normal",
        color: "#4B5563",
    },
    bulletRow: {
        flexDirection: "row",
        marginLeft: 5,
        marginBottom: 1.8,
    },
    bulletDot: {
        width: 10,
    },
    bulletText: {
        flex: 1,
    },
});

const skillLabels: Record<SkillCategory, string> = {
    frontend: "Frontend:",
    backendAndDatabases: "Backend & DB:",
    opsAndCloud: "Ops & Cloud:",
    observabilityAndTesting: "Observability:",
};

const skillOrder: SkillCategory[] = [
    "frontend",
    "backendAndDatabases",
    "opsAndCloud",
    "observabilityAndTesting",
];

// Shortened for the PDF only, so the ops row fits on two lines.
// Amplify and CloudWatch still appear in the project and labs bullets.
const SKILL_DISPLAY_OVERRIDES: Record<string, string> = {
    "AWS (EC2, S3, Lambda, API Gateway, CloudFront, Route 53, IAM, Amplify, CloudWatch)":
        "AWS (EC2, S3, Lambda, API Gateway, CloudFront, Route 53, IAM)",
};

const formatSkills = (items: string[]) =>
    items.map((skill) => SKILL_DISPLAY_OVERRIDES[skill] ?? skill).join(", ");

const formatHref = (url: string) =>
    url.startsWith("http") ? url : `https://${url}`;

const displayUrl = (url: string) =>
    url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

// Long docs URLs display as just the host, the link still goes to the full path
const displayProjectUrl = (url: string) => {
    const clean = displayUrl(url);
    return clean.length > 34 ? clean.split("/")[0] : clean;
};

function SectionTitle({ children, minPresenceAhead = 36 }: { children: string, minPresenceAhead?: number }) {
    return (
        <Text style={styles.sectionTitle} minPresenceAhead={minPresenceAhead}>
            {children}
        </Text>
    );
}

function Bullet({ children }: { children: string }) {
    return (
        <View style={styles.bulletRow} wrap={false}>
            <Text style={styles.bulletDot}>•</Text>
            <Text style={styles.bulletText}>{children}</Text>
        </View>
    );
}

function JobBlock({
    job,
}: {
    job: (typeof resumeData.experience)[number];
}) {
    return (
        <View style={styles.jobBlock} wrap={false}>
            <Text style={styles.jobTitle}>
                {job.role}{" "}
                <Text style={styles.jobCompany}>{`| ${job.company}`}</Text>
            </Text>
            {job.highlights.map((bullet, bIdx) => (
                <Bullet key={bIdx}>{bullet}</Bullet>
            ))}
        </View>
    );
}

export function ResumePDF() {
    const { contact, skills } = resumeData;

    return (
        <Document
            title="Deepak Pun Resume"
            author="Deepak Pun"
            subject={resumeData.title}
        >
            <Page size="LETTER" style={styles.page}>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.name}>{resumeData.name}</Text>
                    <Text style={styles.role}>{resumeData.title}</Text>
                    <Text style={styles.contact}>
                        {contact.location}
                        {" • "}
                        <Link src={`mailto:${contact.email}`} style={styles.contactLink}>
                            {contact.email}
                        </Link>
                        {" • "}
                        <Link
                            src={formatHref(contact.website)}
                            style={styles.contactLink}
                        >
                            {displayUrl(contact.website)}
                        </Link>
                        {" • "}
                        <Link src={formatHref(contact.github)} style={styles.contactLink}>
                            {displayUrl(contact.github)}
                        </Link>
                        {" • "}
                        <Link
                            src={formatHref(contact.linkedin)}
                            style={styles.contactLink}
                        >
                            {displayUrl(contact.linkedin)}
                        </Link>
                    </Text>
                </View>

                {/* Summary */}
                <View style={styles.section}>
                    <SectionTitle>Summary</SectionTitle>
                    <Text>{resumeData.summary}</Text>
                </View>

                {/* Technical Skills */}
                <View style={styles.section}>
                    <SectionTitle>Technical Skills</SectionTitle>
                    {skillOrder.map((key) => (
                        <View key={key} style={styles.skillRow} wrap={false}>
                            <Text style={styles.skillLabel}>{skillLabels[key]}</Text>
                            <Text style={styles.skillList}>{formatSkills(skills[key])}</Text>
                        </View>
                    ))}
                </View>

                {/* Projects */}
                <View style={styles.section}>
                    <SectionTitle>Projects</SectionTitle>
                    {resumeData.projects.map((project) => (
                        <View key={project.name} style={styles.projectBlock} wrap={false}>
                            <View style={styles.projectHeader}>
                                <Text style={styles.projectTitle}>{project.name}</Text>
                                {project.url && (
                                    <Link
                                        src={formatHref(project.url)}
                                        style={styles.projectUrl}
                                    >
                                        {displayProjectUrl(project.url)}
                                    </Link>
                                )}
                            </View>
                            {project.highlights.map((bullet, bIdx) => (
                                <Bullet key={bIdx}>{bullet}</Bullet>
                            ))}
                        </View>
                    ))}
                </View>

                {/* Certifications & Cloud Labs */}
                <View style={styles.section}>
                    <SectionTitle>Certifications & Cloud Labs</SectionTitle>
                    {resumeData.certificationsAndLabs.map((item, idx) => (
                        <Bullet key={idx}>{item}</Bullet>
                    ))}
                </View>

                {/* Work Experience */}
                {/* Work Experience */}
                <View style={styles.section}>
                    {resumeData.experience.length > 0 && (
                        <View wrap={false}>
                            <SectionTitle>Work Experience</SectionTitle>
                            <JobBlock job={resumeData.experience[0]} />
                        </View>
                    )}
                    {resumeData.experience.slice(1).map((job) => (
                        <JobBlock key={`${job.company}-${job.role}`} job={job} />
                    ))}
                </View>
            </Page>
        </Document>
    );
}