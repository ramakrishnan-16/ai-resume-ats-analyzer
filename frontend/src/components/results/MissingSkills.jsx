function MissingSkills({ skills }) {

    if (!skills || skills.length === 0) {
        return (

            <div className="card shadow-sm mb-4">

                <div className="card-body">

                    <h4>Missing Skills</h4>

                    <p className="text-success mb-0">
                        No missing skills found.
                    </p>

                </div>

            </div>

        );
    }

    return (

        <div className="card shadow-sm mb-4">

            <div className="card-body">

                <h4>Missing Skills</h4>

                <ul className="mb-0">

                    {skills.map((skill, index) => (

                        <li key={index}>
                            {skill}
                        </li>

                    ))}

                </ul>

            </div>

        </div>

    );

}

export default MissingSkills;