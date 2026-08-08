function Section({ title, items = [] }) {

    return (

        <div className="mb-4">

            <h5>{title}</h5>

            {items.length > 0 ? (

                <ul className="mb-0">

                    {items.map((item, index) => (
                        <li key={index}>
                            {item}
                        </li>
                    ))}

                </ul>

            ) : (

                <p className="text-muted mb-0">
                    No information available.
                </p>

            )}

        </div>

    );

}

function ResumeSections({ analysis }) {

    return (

        <div className="card shadow-sm mb-4">

            <div className="card-body">

                <Section
                    title="Strengths"
                    items={analysis?.strengths || []}
                />

                <Section
                    title="Weaknesses"
                    items={analysis?.weaknesses || []}
                />

                <Section
                    title="Experience Feedback"
                    items={
                        analysis?.experience_feedback
                            ? [analysis.experience_feedback]
                            : []
                    }
                />

                <Section
                    title="Education Feedback"
                    items={
                        analysis?.education_feedback
                            ? [analysis.education_feedback]
                            : []
                    }
                />

                <Section
                    title="Projects Feedback"
                    items={
                        analysis?.projects_feedback
                            ? [analysis.projects_feedback]
                            : []
                    }
                />

                <Section
                    title="Formatting Feedback"
                    items={
                        analysis?.formatting_feedback
                            ? [analysis.formatting_feedback]
                            : []
                    }
                />

            </div>

        </div>

    );

}

export default ResumeSections;